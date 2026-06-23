import { Request, Response } from 'express';
import Groq from 'groq-sdk';
import { DoctorModel } from '../models/DoctorModel';
import { SpecialtyModel } from '../models/SpecialtyModel';
import { AppointmentModel } from '../models/AppointmentModel';
import { MedicalResultModel } from '../models/MedicalResultModel';
import { UserModel } from '../models/UserModel';
import MedicalQA from '../models/MedicalQAModel';
import { ChatHistoryDoc, ChatSessionDoc } from '../schemas/ChatHistorySchema';

// ── RAG: Tìm kiếm kiến thức y tế từ dataset 8571 Q&A ────────────────────────
const MEDICAL_KEYWORDS = ['đau', 'sốt', 'ho', 'khó thở', 'buồn nôn', 'tiêu chảy', 'chóng mặt',
  'mệt', 'ngứa', 'sưng', 'viêm', 'nhiễm', 'bệnh', 'triệu chứng', 'thuốc', 'điều trị',
  // Không dấu
  'dau', 'sot', 'nhuc', 'met', 'sung', 'viem', 'nhiem', 'benh', 'trieu chung', 'thuoc'];

function isMedicalSymptom(text: string): boolean {
  const lower = text.toLowerCase();
  return MEDICAL_KEYWORDS.some(kw => lower.includes(kw));
}

async function ragSearch(query: string, topK = 3): Promise<string> {
  try {
    const words = query.split(/\s+/).filter(w => w.length >= 3).slice(0, 5);
    if (words.length === 0) return '';

    // Tìm các Q&A tương tự từ dataset
    let results: any[] = [];

    // Thử AND search trước
    for (let count = words.length; count >= 2; count--) {
      const subset = words.slice(0, count);
      const andCond = subset.map(w => ({ question: { $regex: w, $options: 'i' } }));
      results = await MedicalQA.find({ $and: andCond }).limit(topK).lean();
      if (results.length >= 2) break;
    }

    // Fallback: text search
    if (results.length === 0) {
      results = await MedicalQA.find(
        { $text: { $search: query } },
        { score: { $meta: 'textScore' }, question: 1, answer: 1 }
      ).sort({ score: { $meta: 'textScore' } }).limit(topK).lean();
    }

    if (results.length === 0) return '';

    return '## Kiến thức y tế tham khảo (từ cơ sở dữ liệu y tế tiếng Việt):\n' +
      results.map((r, i) =>
        `[${i+1}] Hỏi: ${r.question.slice(0, 100)}\nTrả lời: ${r.answer.slice(0, 200)}...`
      ).join('\n\n');
  } catch {
    return '';
  }
}

// ── BioGPT integration ───────────────────────────────────────────────────────
const BIOGPT_URL = 'http://localhost:5600/predict';
let biogptAvailable: boolean | null = null; // null = chưa check

async function checkBioGPT(): Promise<boolean> {
  if (biogptAvailable !== null) return biogptAvailable;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2000);
    const res = await fetch('http://localhost:5600/health', { signal: controller.signal });
    clearTimeout(timeout);
    biogptAvailable = res.ok;
  } catch {
    biogptAvailable = false;
  }
  setTimeout(() => { biogptAvailable = null; }, 30000);
  return biogptAvailable;
}

async function biogptPredict(symptomsEn: string): Promise<string | null> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    const res = await fetch(BIOGPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ symptoms: symptomsEn }),
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!res.ok) return null;
    const data = await res.json() as { prediction: string };
    return data.prediction || null;
  } catch {
    return null;
  }
}

// Lazy init Groq client
let _groq: Groq | null = null;
function getGroq() {
  if (!_groq) _groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
  return _groq;
}

const MODEL = 'llama-3.1-8b-instant'; // tiết kiệm token — đổi sang 70b nếu cần chất lượng cao hơn

interface Message { role: 'user' | 'assistant' | 'system'; content: string; }

// ── Bước 1: Router — phân tích                                         , quyết định cần data gì ────────────────
const ROUTER_PROMPT = `Phân tích tin nhắn và trả về JSON. Chỉ JSON, không giải thích.

Các intent:
- GENERAL: câu hỏi y tế, sức khỏe, kiến thức, sáng tác — KHÔNG cần data từ DB
- NEED_DOCTORS: hỏi về bác sĩ cụ thể, muốn biết bác sĩ nào, gợi ý bác sĩ
- NEED_SPECIALTIES: hỏi về chuyên khoa, dịch vụ bệnh viện
- BOOK_APPOINTMENT: muốn đặt lịch khám thông thường
- BOOK_APPOINTMENT_URGENT: đặt lịch KHẨN CẤP — triệu chứng nguy hiểm, cần khám ngay
- LOOKUP_RESULTS: tra cứu kết quả xét nghiệm

Dấu hiệu KHẨN CẤP: đau ngực dữ dội, khó thở nặng, ngất xỉu, tai biến, đột quỵ, chấn thương nặng, sốt cao co giật, xuất huyết, cấp cứu, khẩn cấp, ngay bây giờ, gấp.

QUAN TRỌNG về bookingInfo — date/time:
- date format: YYYY-MM-DD, time format: HH:MM
- PHẢI quy đổi ngày tương đối sang YYYY-MM-DD dựa theo [Ngày hôm nay] được cung cấp:
  - "hôm nay" → ngày hôm nay
  - "ngày mai" → ngày hôm nay + 1 ngày
  - "ngày kia", "ngày mốt" → ngày hôm nay + 2 ngày
  - "thứ 2/3/4/5/6/7/CN tuần này" → ngày thứ X trong tuần hiện tại
  - "thứ 2/3/4/5/6/7/CN tuần sau" → ngày thứ X tuần tới
  - "tuần sau" (không nói thứ) → cộng 7 ngày từ hôm nay
- PHẢI quy đổi giờ tương đối: "sáng" → 08:00, "trưa" → 12:00, "chiều" → 14:00, "tối" → 18:00
- Chỉ để date=null nếu user KHÔNG đề cập gì về ngày
- Chỉ để time=null nếu user KHÔNG đề cập gì về giờ

Ví dụ (giả sử hôm nay là 2026-06-19):
- "đau đầu làm sao" → GENERAL
- "bác sĩ tim mạch nào giỏi" → NEED_DOCTORS, specialtyId: "tim-mach"
- "đặt lịch khám" → BOOK_APPOINTMENT, bookingInfo tất cả null
- "đặt lịch hôm nay lúc 9h" → BOOK_APPOINTMENT, date: "2026-06-19", time: "09:00"
- "đặt lịch ngày mai lúc 14h" → BOOK_APPOINTMENT, date: "2026-06-20", time: "14:00"
- "tôi đau ngực dữ dội, tên Nguyễn Văn A, 0901234567" → BOOK_APPOINTMENT_URGENT, bookingInfo: {"name":"Nguyễn Văn A","phone":"0901234567","date":null,"time":null,"reason":"đau ngực dữ dội"}
- "đặt lịch khám ngày 20/6 lúc 9h với BS Nguyễn, tên tôi là An, 0912345678" → BOOK_APPOINTMENT, bookingInfo: {"name":"An","phone":"0912345678","doctorName":"BS Nguyễn","date":"2026-06-20","time":"09:00","reason":null}

Mapping specialtyId: noi-khoa, ngoai-khoa, san-phu-khoa, nhi-khoa, tim-mach, rang-ham-mat

Format: {"intent":"...","specialtyId":null,"phone":null,"bookingInfo":{"name":null,"phone":null,"doctorName":null,"date":null,"time":null,"reason":null},"urgent":false}`;

// ── Bước 2: Fetch data theo intent ───────────────────────────────────────────
async function fetchContextData(intent: string, params: any): Promise<string> {
  switch (intent) {
    case 'NEED_DOCTORS': {
      const docs = params.specialtyId
        ? await DoctorModel.findBySpecialty(params.specialtyId)
        : await DoctorModel.findAll();
      if (docs.length === 0) return 'Hiện chưa có bác sĩ phù hợp.';
      return 'Danh sách bác sĩ:\n' + docs.map((d: any) =>
        `- ${d.name} | ${d.specialtyName} | ${d.experience} | ⭐${d.rating} | ID chuyên khoa: ${d.specialtyId}`
      ).join('\n');
    }
    case 'NEED_SPECIALTIES': {
      const specs = await SpecialtyModel.findAll();
      return 'Chuyên khoa:\n' + specs.map((s: any) =>
        `- ${s.name} (id: ${s.id}): ${s.description}`
      ).join('\n');
    }
    case 'BOOK_APPOINTMENT':
    case 'BOOK_APPOINTMENT_URGENT': {
      // Cần biết bác sĩ nào có sẵn
      const docs = await DoctorModel.findAll();
      return 'Bác sĩ có thể đặt lịch:\n' + docs.map((d: any) =>
        `- ${d.name} | ${d.specialtyName}`
      ).join('\n');
    }
    case 'LOOKUP_RESULTS': {
      if (!params.phone) return '';
      const results = await MedicalResultModel.findByPhone(params.phone);
      if (results.length === 0) return `Không tìm thấy kết quả XN cho SĐT ${params.phone}.`;
      return 'Kết quả xét nghiệm:\n' + results.map((r: any) =>
        `- ${r.testName} | ${r.date} | ${r.status} | ${r.summary}`
      ).join('\n');
    }
    default:
      return ''; // GENERAL — không cần data
  }
}

// ── Bước 3: Thực thi action đặt lịch ─────────────────────────────────────────
async function executeBooking(params: any, urgent = false, userId = 'guest'): Promise<string> {
  const { name, phone, reason } = params || {};
  let { doctorName } = params || {};
  let { date, time } = params || {};

  // Normalize doctorName against DB to ensure exact match with doctor portal filter
  if (doctorName) {
    try {
      const allDocs = await DoctorModel.findAll();
      const inputLower = doctorName.toLowerCase().replace(/^(bs\.?\s*|bác\s*sĩ\s*|dr\.?\s*)/i, '').trim();
      const match = allDocs.find((d: any) => {
        const dName = d.name.toLowerCase();
        return dName.includes(inputLower) || inputLower.includes(dName);
      });
      if (match) doctorName = (match as any).name;
    } catch { /* keep original */ }
  }

  // Khẩn cấp: dùng thời gian hiện tại thực sự
  if (urgent) {
    const now = new Date();
    const pad = (n: number) => n.toString().padStart(2, '0');
    date = date || `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`;
    time = `${pad(now.getHours())}:${pad(now.getMinutes())}`; // luôn dùng giờ hiện tại cho khẩn cấp
  }

  // Với lịch thường: KHÔNG tự điền ngày/giờ mặc định — phải hỏi user
  const missing = [];
  if (!name) missing.push('họ tên');
  if (!phone) missing.push('số điện thoại');
  if (!doctorName) missing.push('bác sĩ');
  if (!date) missing.push('ngày khám (định dạng YYYY-MM-DD, ví dụ 2025-06-20)');
  if (!time) missing.push('giờ khám (định dạng HH:MM, ví dụ 09:00)');
  if (missing.length > 0) return `Còn thiếu thông tin: ${missing.join(', ')}`;

  try {
    // Với khẩn cấp: reason đã được chuẩn bị sẵn từ caller
    // Với thường: build reason từ tên + SĐT
    const reasonText = reason || (urgent
      ? `🚨 KHẨN CẤP - ${name || 'Bệnh nhân'} - ${phone || ''}`
      : `Đặt lịch qua chatbot - ${name || 'Bệnh nhân'} - ${phone || ''}`);

    // ── Tính số thứ tự ────────────────────────────────────────────────────────
    const isUrgentFlag = urgent || /KHẨN CẤP|khẩn cấp|🚨/i.test(reasonText);
    const { AppointmentDoc } = await import('../schemas/AppointmentSchema');

    let queueNumber: number;
    if (isUrgentFlag) {
      const urgentCount = await AppointmentDoc.countDocuments({ date, isUrgent: true });
      queueNumber = urgentCount + 1;
      // Đẩy STT các lịch thường lên 1
      await AppointmentDoc.updateMany(
        { date, isUrgent: false, queueNumber: { $gte: 1 } },
        { $inc: { queueNumber: 1 } }
      );
    } else {
      const totalCount = await AppointmentDoc.countDocuments({ date });
      queueNumber = totalCount + 1;
    }

    const appt = await AppointmentModel.create({
      userId,
      doctorId: '',
      doctorName,
      patientName: name || '',
      phone: phone || '',
      date,
      time,
      reason: reasonText,
      status: urgent ? 'confirmed' : 'pending',
      queueNumber,
      isUrgent: isUrgentFlag,
    } as any);


    return urgent
      ? `🚨 ĐÃ ĐẶT LỊCH KHẨN CẤP THÀNH CÔNG!\nSố thứ tự: #${queueNumber}\nMã lịch: ${appt.id}\n👤 ${name} | 📞 ${phone}\n👨‍⚕️ ${doctorName}\n📅 ${date} ⏰ ${time}\n\nLịch đã được XÁC NHẬN ngay. Vui lòng đến bệnh viện đúng giờ!`
      : `✅ Đặt lịch thành công!\nSố thứ tự hôm nay: #${queueNumber}\nMã: ${appt.id}\n👤 ${name} | 📞 ${phone}\n👨‍⚕️ ${doctorName}\n📅 ${date} ⏰ ${time}`;
  } catch(e: any) {
    console.error('executeBooking error:', e?.message);
    return '❌ Đặt lịch thất bại. Vui lòng thử lại.';
  }
}

// ── System prompt gọn — không chứa data DB ───────────────────────────────────
const BASE_SYSTEM_PROMPT = `Bạn là trợ lý AI của Bệnh viện Đại học Y Hà Nội. Trả lời bằng tiếng Việt, thân thiện, chuyên nghiệp.

Nguyên tắc:
- Trả lời ĐÚNG câu hỏi user hỏi, không tự ý chuyển hướng
- Với triệu chứng: trả lời cách xử lý trước, sau đó mới gợi ý khám nếu cần
- Với câu hỏi thông thường (thơ, kiến thức...): trả lời tự nhiên
- Triệu chứng nguy hiểm → khuyên gọi 115 ngay VÀ đề nghị đặt lịch khẩn cấp

ĐẶT LỊCH THƯỜNG:
- PHẢI thu thập đủ: tên, SĐT, bác sĩ, NGÀY, GIỜ
- KHÔNG tự điền ngày/giờ mặc định — phải hỏi user nếu thiếu
- Hỏi xác nhận: "Xác nhận đặt lịch với BS [tên], ngày [ngày], lúc [giờ]?"
- Chỉ gọi BOOK_APPOINTMENT khi đã có ĐẦY ĐỦ thông tin

ĐẶT LỊCH KHẨN CẤP:
- Khi user có triệu chứng nguy hiểm → đặt lịch NGAY với thời gian hiện tại
- Không hỏi ngày/giờ — hệ thống tự dùng thời gian thực
- Trạng thái "Đã xác nhận" ngay lập tức`;


function cleanResponse(text: string): string {
  return text
    .replace(/```json[\s\S]*?```/gi, '')
    .replace(/\{[^{}]*"action"\s*:[^{}]*\}/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// ── Main endpoint ─────────────────────────────────────────────────────────────
export const groqChat = async (req: Request, res: Response) => {
  try {
    const { messages, context } = req.body as {
      messages: Message[];
      context?: { name?: string; phone?: string; userId?: string; sessionId?: string };
    };

    if (!messages?.length) return res.status(400).json({ error: 'Thiếu messages' });

    // Lấy thông tin user từ DB nếu có userId
    let userInfo = { name: context?.name, phone: context?.phone, userId: context?.userId || 'guest' };
    if (context?.userId && context.userId !== 'guest') {
      const user = await UserModel.findById(context.userId).catch(() => null);
      if (user) {
        userInfo = {
          userId: user.id,
          name: (user as any).name || context.name,
          phone: (user as any).phone || context.phone,
        };
      }
    }

    const lastUserMsg = [...messages].reverse().find(m => m.role === 'user')?.content || '';

    // ── Bước 1: Router — phân tích intent (~150-200 tokens) ──────────────────
    const userHint = (userInfo.name || userInfo.phone)
      ? `\n[User đã đăng nhập: ${userInfo.name ? `tên "${userInfo.name}"` : ''}${userInfo.phone ? ` SĐT "${userInfo.phone}"` : ''} — không cần hỏi lại]`
      : '';

    // Inject current date/time so LLM can resolve relative dates (hôm nay, ngày mai, ...)
    const _now = new Date();
    const _pad = (n: number) => n.toString().padStart(2, '0');
    const currentDateStr = `${_now.getFullYear()}-${_pad(_now.getMonth()+1)}-${_pad(_now.getDate())}`;
    const currentTimeStr = `${_pad(_now.getHours())}:${_pad(_now.getMinutes())}`;
    const dateHint = `\n[Ngày hôm nay: ${currentDateStr}, Giờ hiện tại: ${currentTimeStr}]`;

    const routerResult = await getGroq().chat.completions.create({
      model: MODEL,
      messages: [
        { role: 'system', content: ROUTER_PROMPT },
        { role: 'user', content: `Lịch sử: ${messages.slice(-3).map(m => `${m.role}: ${m.content}`).join(' | ')}\nTin nhắn cuối: ${lastUserMsg}${userHint}${dateHint}` }
      ],
      temperature: 0,
      max_tokens: 200,
    });

    let intent = 'GENERAL';
    let routerParams: any = {};
    try {
      const routerText = routerResult.choices[0]?.message?.content || '{}';
      const parsed = JSON.parse(routerText.replace(/```json|```/g, '').trim());
      intent = parsed.intent || 'GENERAL';
      routerParams = {
        specialtyId: parsed.specialtyId,
        phone: parsed.phone || context?.phone,
        bookingInfo: parsed.bookingInfo,
      };
    } catch { /* dùng GENERAL nếu parse lỗi */ }

    // Auto-fill tên/SĐT từ hồ sơ người dùng cho MỌI intent đặt lịch
    if ((intent === 'BOOK_APPOINTMENT' || intent === 'BOOK_APPOINTMENT_URGENT') && routerParams.bookingInfo) {
      if (!routerParams.bookingInfo.name && userInfo.name) {
        routerParams.bookingInfo.name = userInfo.name;
      }
      if (!routerParams.bookingInfo.phone && userInfo.phone) {
        routerParams.bookingInfo.phone = userInfo.phone;
      }
    }

    const usage1 = routerResult.usage;
    console.log(`[Groq Router] intent=${intent} tokens=${usage1?.total_tokens}`);

    // ── Bước 2: Fetch data nếu cần ───────────────────────────────────────────
    const contextData = await fetchContextData(intent, routerParams);

    // RAG: nếu là câu hỏi y tế thông thường, tìm kiến thức từ dataset
    let ragContext = '';
    let symptomsEnForBioGPT = '';

    if (intent === 'GENERAL' && isMedicalSymptom(lastUserMsg)) {
      // Dịch sang tiếng Anh trước — dùng cho BioGPT
      try {
        const translateResult = await getGroq().chat.completions.create({
          model: MODEL,
          messages: [
            { role: 'system', content: 'Translate Vietnamese medical text to English. Return ONLY the translation.' },
            { role: 'user', content: lastUserMsg }
          ],
          temperature: 0, max_tokens: 80,
        });
        symptomsEnForBioGPT = translateResult.choices[0]?.message?.content?.trim() || '';
        console.log(`[Translate] "${lastUserMsg}" → "${symptomsEnForBioGPT}"`);
      } catch { /* skip */ }

      // RAG search bằng bản dịch tiếng Anh (chính xác hơn text không dấu)
      ragContext = await ragSearch(symptomsEnForBioGPT || lastUserMsg);
    }

    // BioGPT: dùng bản dịch tiếng Anh đã có
    let biogptContext = '';
    if (symptomsEnForBioGPT && await checkBioGPT()) {
      try {
        const prediction = await biogptPredict(symptomsEnForBioGPT);
        if (prediction) {
          biogptContext = `\n\n## Phân tích từ BioGPT (Microsoft):\nTriệu chứng: ${symptomsEnForBioGPT}\nDự đoán: ${prediction}\n(Gợi ý từ AI y tế, không thay thế chẩn đoán bác sĩ)`;
          console.log(`[BioGPT] Prediction: ${prediction}`);
        }
      } catch (e) {
        console.log('[BioGPT] Skipped:', e);
      }
    }

    // Nếu là đặt lịch và đủ thông tin → thực thi luôn
    const isUrgent = intent === 'BOOK_APPOINTMENT_URGENT';
    if ((intent === 'BOOK_APPOINTMENT' || isUrgent) && routerParams.bookingInfo) {
      let bookingParams = { ...routerParams.bookingInfo };

      if (isUrgent) {
        // Luôn lookup DB để lấy tên/SĐT chính xác nhất
        if (userInfo.userId && userInfo.userId !== 'guest') {
          try {
            const dbUser = await UserModel.findById(userInfo.userId);
            if (dbUser) {
              if (!bookingParams.name) bookingParams.name = dbUser.name;
              if (!bookingParams.phone) bookingParams.phone = (dbUser as any).phone || '';
            }
          } catch (_) {}
        }
        // Fallback sang context nếu DB không có
        if (!bookingParams.name) bookingParams.name = userInfo.name || '';
        if (!bookingParams.phone) bookingParams.phone = userInfo.phone || '';

        // Chọn bác sĩ phù hợp với chuyên khoa của triệu chứng
        if (!bookingParams.doctorName) {
          let docs: any[] = [];
          if (routerParams.specialtyId) {
            docs = await DoctorModel.findBySpecialty(routerParams.specialtyId);
          }
          if (docs.length === 0) {
            docs = await DoctorModel.findAll();
          }
          if (docs.length > 0) {
            const best = docs.sort((a: any, b: any) => (b.rating || 0) - (a.rating || 0))[0];
            bookingParams.doctorName = (best as any).name;
          }
        }

        // Format reason chuẩn: "triệu chứng - Tên - SĐT"
        const symptomText = bookingParams.reason || 'Triệu chứng khẩn cấp';
        const patientName = bookingParams.name || 'Bệnh nhân';
        const patientPhone = bookingParams.phone || '';
        bookingParams.reason = `🚨 KHẨN CẤP - ${patientName} - ${patientPhone} - ${symptomText}`;
      }
      const bookResult = await executeBooking(bookingParams, isUrgent, userInfo.userId);
      if (bookResult.startsWith('✅') || bookResult.startsWith('🚨')) {
        // Tạo audio cho booking result
        let bookAudio: string | null = null;
        try {
          const controller = new AbortController();
          setTimeout(() => controller.abort(), 8000);
          const ttsRes = await fetch('http://localhost:5700/tts', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: bookResult }),
          });
          if (ttsRes.ok) bookAudio = Buffer.from(await ttsRes.arrayBuffer()).toString('base64');
        } catch { /* skip */ }
        return res.json({ reply: bookResult, intent, urgent: isUrgent, audioBase64: bookAudio });
      }
    }

    // ── Bước 3: Groq trả lời với context tối thiểu ───────────────────────────
    let systemContent = BASE_SYSTEM_PROMPT;
    if (contextData) systemContent += `\n\n## DỮ LIỆU LIÊN QUAN\n${contextData}`;
    if (ragContext) systemContent += `\n\n${ragContext}\n\nSử dụng kiến thức trên để trả lời chính xác hơn, nhưng diễn đạt lại bằng ngôn ngữ tự nhiên.`;
    if (biogptContext) systemContent += biogptContext;
    // Lưu context user vào system prompt
    if (userInfo.name) systemContent += `\n\nUser tên: ${userInfo.name}, SĐT: ${userInfo.phone || 'chưa có'}`;

    const completion = await getGroq().chat.completions.create({
      model: MODEL,
      messages: [
        { role: 'system', content: systemContent },
        ...messages.slice(-8),
      ],
      temperature: 0.7,
      max_tokens: 600,
    });

    const usage2 = completion.usage;
    console.log(`[Groq Answer] tokens=${usage2?.total_tokens} rag=${ragContext ? 'yes' : 'no'} biogpt=${biogptContext ? 'yes' : 'no'} | total=${(usage1?.total_tokens||0)+(usage2?.total_tokens||0)}`);

    const rawText = completion.choices[0]?.message?.content || '';
    const reply = cleanResponse(rawText);

    // Lưu lịch sử chat và tạo audio song song
    const [, audioResult] = await Promise.all([
      // Lưu vào session nếu có sessionId, hoặc legacy history
      (async () => {
        if (userInfo.userId && userInfo.userId !== 'guest') {
          const lastUser = messages[messages.length - 1];
          const newMsgs = [
            { role: 'user', content: lastUser?.content || lastUserMsg },
            { role: 'assistant', content: reply },
          ];
          if (context?.sessionId) {
            // Lưu vào session cụ thể + cập nhật title nếu là tin đầu
            await ChatSessionDoc.findByIdAndUpdate(
              context.sessionId,
              {
                $push: { messages: { $each: newMsgs } },
                $set: { updatedAt: new Date() },
                ...(messages.length <= 1 ? { $set: { title: lastUserMsg.slice(0, 40), updatedAt: new Date() } } : {}),
              }
            ).catch(e => console.error('Save session error:', e));
          } else {
            // Legacy: lưu vào ChatHistory
            ChatHistoryDoc.findOneAndUpdate(
              { userId: userInfo.userId },
              { $push: { messages: { $each: newMsgs } } },
              { upsert: true, new: true }
            ).catch(e => console.error('Save history error:', e));
          }
        }
      })(),
      // Tạo audio tiếng Việt từ gTTS
      (async (): Promise<string | null> => {
        try {
          const controller = new AbortController();
          const timeout = setTimeout(() => controller.abort(), 8000);
          const ttsRes = await fetch('http://localhost:5700/tts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: reply }),
            signal: controller.signal,
          });
          clearTimeout(timeout);
          if (!ttsRes.ok) return null;
          const buf = await ttsRes.arrayBuffer();
          return Buffer.from(buf).toString('base64');
        } catch {
          return null;
        }
      })(),
    ]);

    return res.json({ reply, intent, audioBase64: audioResult || null });

  } catch (err: any) {
    console.error('Groq error:', err?.message);
    const isRateLimit = err?.message?.includes('429') || err?.status === 429;
    res.status(isRateLimit ? 429 : 500).json({
      error: isRateLimit ? 'rate_limit' : 'server_error',
      reply: isRateLimit
        ? 'Chatbot đang bận, vui lòng thử lại sau vài phút.'
        : 'Xin lỗi, có lỗi xảy ra. Vui lòng thử lại.'
    });
  }
};

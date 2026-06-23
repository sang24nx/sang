import { Request, Response } from 'express';
import { AppointmentModel } from '../models/AppointmentModel';
import { AppointmentDoc } from '../schemas/AppointmentSchema';
import { MedicalResultModel } from '../models/MedicalResultModel';
import { UserModel } from '../models/UserModel';

/**
 * Bảng mapping: bệnh/triệu chứng → danh sách xét nghiệm cần thiết
 * Dựa trên phác đồ y tế thực tế.
 * Mỗi entry: keywords khớp với reason → tests[] là các XN cần làm.
 */
const DISEASE_TEST_MAP: { keywords: string[]; tests: string[] }[] = [
  // ── Tim mạch ──────────────────────────────────────────────────────────────
  {
    keywords: ['tim mạch', 'tim mach', 'tim', 'đau ngực', 'dau nguc', 'huyết áp', 'huyet ap',
               'tăng huyết áp', 'tang huyet ap', 'nhịp tim', 'nhip tim', 'suy tim', 'mạch vành', 'mach vanh'],
    tests: ['Xét nghiệm máu tổng quát', 'Điện tâm đồ (ECG)', 'Xét nghiệm mỡ máu (Lipid)'],
  },
  // ── Tiểu đường / Nội tiết ─────────────────────────────────────────────────
  {
    keywords: ['tiểu đường', 'tieu duong', 'đái tháo đường', 'dai thao duong', 'đường huyết', 'duong huyet',
               'insulin', 'tuyến giáp', 'tuyen giap', 'nội tiết', 'noi tiet', 'béo phì', 'beo phi'],
    tests: ['Xét nghiệm đường huyết (Glucose)', 'Xét nghiệm HbA1c', 'Xét nghiệm máu tổng quát'],
  },
  // ── Gan / Mật ─────────────────────────────────────────────────────────────
  {
    keywords: ['gan', 'mật', 'mat', 'viêm gan', 'viem gan', 'xơ gan', 'xo gan', 'vàng da', 'vang da',
               'đau hạ sườn', 'dau ha suon', 'men gan', 'men gan'],
    tests: ['Xét nghiệm chức năng gan (AST/ALT)', 'Xét nghiệm máu tổng quát', 'Siêu âm ổ bụng'],
  },
  // ── Thận / Tiết niệu ──────────────────────────────────────────────────────
  {
    keywords: ['thận', 'than', 'tiết niệu', 'tiet nieu', 'sỏi thận', 'soi than', 'viêm thận', 'viem than',
               'đau lưng', 'dau lung', 'tiểu buốt', 'tieu buot', 'tiểu ra máu', 'tieu ra mau',
               'suy thận', 'suy than', 'creatinine'],
    tests: ['Xét nghiệm nước tiểu tổng quát', 'Xét nghiệm chức năng thận (Creatinine/Ure)', 'Siêu âm thận - tiết niệu'],
  },
  // ── Hô hấp / Phổi ─────────────────────────────────────────────────────────
  {
    keywords: ['phổi', 'phoi', 'hô hấp', 'ho hap', 'viêm phổi', 'viem phoi', 'lao phổi', 'lao phoi',
               'hen suyễn', 'hen suyen', 'khó thở', 'kho tho', 'ho ra máu', 'ho ra mau',
               'viêm phế quản', 'viem phe quan', 'covid', 'cúm', 'cum'],
    tests: ['Chụp X-quang ngực', 'Xét nghiệm máu tổng quát', 'Xét nghiệm đờm (vi sinh)'],
  },
  // ── Dạ dày / Tiêu hóa ────────────────────────────────────────────────────
  {
    keywords: ['dạ dày', 'da day', 'tiêu hóa', 'tieu hoa', 'đau bụng', 'dau bung', 'viêm dạ dày', 'viem da day',
               'loét dạ dày', 'loet da day', 'trào ngược', 'trao nguoc', 'đại tràng', 'dai trang',
               'táo bón', 'tao bon', 'tiêu chảy', 'tieu chay', 'xuất huyết tiêu hóa'],
    tests: ['Xét nghiệm máu tổng quát', 'Xét nghiệm phân (ký sinh trùng)', 'Nội soi dạ dày'],
  },
  // ── Xương khớp ────────────────────────────────────────────────────────────
  {
    keywords: ['xương khớp', 'xuong khop', 'khớp', 'khop', 'viêm khớp', 'viem khop', 'gout', 'gút',
               'loãng xương', 'loang xuong', 'đau khớp', 'dau khop', 'thoái hóa', 'thoai hoa',
               'cột sống', 'cot song', 'thoát vị', 'thoat vi'],
    tests: ['Xét nghiệm acid uric (Gout)', 'Xét nghiệm máu tổng quát', 'Chụp X-quang xương khớp'],
  },
  // ── Thần kinh ─────────────────────────────────────────────────────────────
  {
    keywords: ['thần kinh', 'than kinh', 'đau đầu', 'dau dau', 'đột quỵ', 'dot quy', 'tai biến', 'tai bien',
               'động kinh', 'dong kinh', 'mất ngủ', 'mat ngu', 'chóng mặt', 'chong mat',
               'tê liệt', 'te liet', 'parkinson', 'alzheimer'],
    tests: ['Xét nghiệm máu tổng quát', 'Chụp CT Scan não', 'Điện não đồ (EEG)'],
  },
  // ── Da liễu ───────────────────────────────────────────────────────────────
  {
    keywords: ['da liễu', 'da lieu', 'da', 'viêm da', 'viem da', 'dị ứng', 'di ung', 'nổi mề đay', 'noi me day',
               'vảy nến', 'vay nen', 'mụn', 'mun', 'nấm da', 'nam da', 'ghẻ', 'ghe'],
    tests: ['Xét nghiệm máu tổng quát', 'Xét nghiệm dị ứng (IgE)', 'Xét nghiệm vi nấm / vi khuẩn da'],
  },
  // ── Mắt ───────────────────────────────────────────────────────────────────
  {
    keywords: ['mắt', 'mat', 'đau mắt', 'dau mat', 'mờ mắt', 'mo mat', 'đục thủy tinh thể', 'duc thuy tinh the',
               'tăng nhãn áp', 'tang nhan ap', 'viêm kết mạc', 'viem ket mac'],
    tests: ['Đo thị lực', 'Đo nhãn áp'],
  },
  // ── Tai mũi họng ──────────────────────────────────────────────────────────
  {
    keywords: ['tai mũi họng', 'tai mui hong', 'viêm họng', 'viem hong', 'viêm amidan', 'viem amidan',
               'viêm xoang', 'viem xoang', 'ù tai', 'u tai', 'điếc', 'diec', 'chảy máu mũi', 'chay mau mui'],
    tests: ['Xét nghiệm máu tổng quát', 'Xét nghiệm vi sinh họng'],
  },
  // ── Phụ khoa / Sản khoa ───────────────────────────────────────────────────
  {
    keywords: ['phụ khoa', 'phu khoa', 'sản khoa', 'san khoa', 'thai', 'mang thai', 'kinh nguyệt', 'kinh nguyet',
               'u xơ tử cung', 'u xo tu cung', 'buồng trứng', 'buong trung', 'ung thư cổ tử cung'],
    tests: ['Xét nghiệm máu tổng quát', 'Siêu âm phụ khoa', 'Xét nghiệm Pap smear'],
  },
  // ── Nhi khoa ──────────────────────────────────────────────────────────────
  {
    keywords: ['trẻ em', 'tre em', 'nhi', 'sốt', 'sot', 'sốt cao', 'sot cao', 'sốt xuất huyết', 'sot xuat huyet',
               'tay chân miệng', 'tay chan mieng', 'sởi', 'soi', 'thủy đậu', 'thuy dau'],
    tests: ['Xét nghiệm máu tổng quát', 'Xét nghiệm NS1 (Sốt xuất huyết)', 'Xét nghiệm nước tiểu'],
  },
  // ── Ung thư / Tầm soát ────────────────────────────────────────────────────
  {
    keywords: ['ung thư', 'ung thu', 'tầm soát', 'tam soat', 'khám tổng quát', 'kham tong quat',
               'u', 'khối u', 'khoi u', 'bướu', 'buou'],
    tests: ['Xét nghiệm máu tổng quát', 'Xét nghiệm chỉ điểm ung thư (CEA/AFP)', 'Siêu âm ổ bụng', 'Chụp X-quang ngực'],
  },
  // ── Nhiễm trùng / Sốt không rõ nguyên nhân ───────────────────────────────
  {
    keywords: ['nhiễm trùng', 'nhiem trung', 'nhiễm khuẩn', 'nhiem khuan', 'sốt không rõ', 'sot khong ro',
               'viêm', 'viem', 'áp xe', 'ap xe', 'mủ', 'mu'],
    tests: ['Xét nghiệm máu tổng quát', 'Xét nghiệm CRP (viêm)', 'Cấy máu / vi sinh'],
  },
  // ── Yêu cầu XN trực tiếp ─────────────────────────────────────────────────
  {
    keywords: ['xét nghiệm', 'xet nghiem', 'xét nghiệm máu', 'xet nghiem mau'],
    tests: ['Xét nghiệm máu tổng quát'],
  },
  {
    keywords: ['siêu âm', 'sieu am'],
    tests: ['Siêu âm ổ bụng'],
  },
  {
    keywords: ['x-quang', 'xquang', 'chụp x', 'chup x'],
    tests: ['Chụp X-quang ngực'],
  },
  {
    keywords: ['nội soi', 'noi soi'],
    tests: ['Nội soi dạ dày'],
  },
  {
    keywords: ['điện tim', 'dien tim', 'ecg', 'ekg'],
    tests: ['Điện tâm đồ (ECG)'],
  },
  {
    keywords: ['ct scan', 'chụp ct', 'chup ct'],
    tests: ['Chụp CT Scan'],
  },
  {
    keywords: ['mri', 'chụp mri', 'chup mri'],
    tests: ['Chụp MRI'],
  },
];

/**
 * Phân tích reason → trả về danh sách xét nghiệm cần làm.
 * Trả về [] nếu không cần xét nghiệm.
 */
function detectRequiredTests(reason: string): string[] {
  const lower = reason.toLowerCase();
  const testsSet = new Set<string>();

  for (const entry of DISEASE_TEST_MAP) {
    if (entry.keywords.some(kw => lower.includes(kw))) {
      entry.tests.forEach(t => testsSet.add(t));
    }
  }

  return Array.from(testsSet);
}

export const AppointmentController = {
  getAll: async (_req: Request, res: Response) => {
    try {
      res.json(await AppointmentModel.findAll());
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },

  getByUser: async (req: Request, res: Response) => {
    try {
      res.json(await AppointmentModel.findByUser(req.params.userId));
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },

  getByDoctor: async (req: Request, res: Response) => {
    try {
      res.json(await AppointmentModel.findByDoctor(req.params.doctorId));
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },

  getById: async (req: Request, res: Response) => {
    try {
      const appt = await AppointmentModel.findById(req.params.id);
      if (!appt) return res.status(404).json({ message: 'Không tìm thấy lịch hẹn' });
      res.json(appt);
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },

  create: async (req: Request, res: Response) => {
    try {
      const { userId, doctorId, doctorName, date, time, reason, patientName, phone } = req.body;
      if (!userId || !doctorName || !date || !time || !reason) {
        return res.status(400).json({ message: 'Thiếu thông tin bắt buộc' });
      }

      // Phát hiện khẩn cấp từ reason
      const isUrgent = /KHẨN CẤP|khẩn cấp|khan cap|🚨|cấp cứu|cap cuu|emergency/i.test(reason);

      if (isUrgent) {
        // Khẩn cấp: đếm số lịch khẩn cấp đã có trong ngày
        const urgentCount = await AppointmentDoc.countDocuments({ date, isUrgent: true });
        const queueNumber = urgentCount + 1;

        // Đẩy STT tất cả lịch thường lên 1 (nhường chỗ cho khẩn cấp)
        await AppointmentModel.shiftQueueNumbers(date, 1);

        const appt = await AppointmentModel.create({
          userId, doctorId, doctorName, date, time, reason, patientName, phone,
          status: 'confirmed', queueNumber, isUrgent: true,
        });
        return res.status(201).json(appt);
      } else {
        // Thường: lấy STT tiếp theo trong ngày
        const totalCount = await AppointmentDoc.countDocuments({ date });
        const queueNumber = totalCount + 1;

        const appt = await AppointmentModel.create({
          userId, doctorId, doctorName, date, time, reason, patientName, phone,
          status: 'confirmed', queueNumber, isUrgent: false,
        });
        return res.status(201).json(appt);
      }
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },


  updateStatus: async (req: Request, res: Response) => {
    try {
      const { status } = req.body;
      const validStatuses = ['pending', 'confirmed', 'cancelled', 'completed'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ message: 'Trạng thái không hợp lệ' });
      }
      const appt = await AppointmentModel.updateStatus(req.params.id, status);
      if (!appt) return res.status(404).json({ message: 'Không tìm thấy lịch hẹn' });

      // ── Tự động tạo kết quả XN khi hoàn thành ────────────────────────────
      if (status === 'completed') {
        const requiredTests = detectRequiredTests(appt.reason);
        if (requiredTests.length > 0) {
          // Lấy tên & SĐT từ reason (format: "lý do - Tên - SĐT")
          const parts = appt.reason.split(' - ');
          let patientName = parts.length >= 2 ? parts[1].trim() : '';
          let phone = parts.length >= 3 ? parts[2].trim() : '';

          // Fallback: lấy từ UserModel nếu không parse được
          if (!patientName || !phone) {
            try {
              const user = await UserModel.findById(appt.userId);
              if (user) {
                patientName = patientName || user.name;
                phone = phone || user.phone;
              }
            } catch (_) {}
          }

          if (patientName && phone) {
            // Lấy danh sách XN đã có để tránh duplicate
            const existing = await MedicalResultModel.findByPhone(phone);

            for (const testName of requiredTests) {
              const alreadyExists = existing.some(
                r => r.testName === testName && r.date === appt.date && r.patientName === patientName
              );
              if (!alreadyExists) {
                await MedicalResultModel.create({
                  patientName,
                  phone,
                  testName,
                  date: appt.date,
                  status: 'pending',
                  summary: `${testName} được chỉ định từ lịch khám ngày ${appt.date} với ${appt.doctorName}. Đang chờ xử lý.`,
                });
              }
            }
          }
        }
      }
      // ─────────────────────────────────────────────────────────────────────

      res.json(appt);
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },

  /**
   * Hoàn thành lịch khám: bác sĩ nhập kết quả khám + (tùy chọn) kết quả xét nghiệm.
   * - Lưu examResult vào lịch hẹn → bệnh nhân sẽ nhận thông báo.
   * - Mỗi kết quả xét nghiệm sẽ tạo MedicalResult (status 'ready') để bệnh nhân tra cứu.
   * Body: { examResult: string, testResults?: { testName, summary?, resultUrl? }[] }
   */
  completeExam: async (req: Request, res: Response) => {
    try {
      const { examResult, testResults, followUpDate, followUpNote } = req.body;
      if (!examResult || !examResult.trim()) {
        return res.status(400).json({ message: 'Vui lòng nhập kết quả khám' });
      }

      const cleanTests = Array.isArray(testResults)
        ? testResults
            .filter((t: any) => t && t.testName && t.testName.trim())
            .map((t: any) => ({
              testName: t.testName.trim(),
              summary: (t.summary || '').trim(),
              resultUrl: (t.resultUrl || '').trim(),
            }))
        : [];

      const appt = await AppointmentModel.completeExam(req.params.id, {
        examResult: examResult.trim(),
        testResults: cleanTests,
        followUpDate: (followUpDate || '').trim(),
        followUpNote: (followUpNote || '').trim(),
      });
      if (!appt) return res.status(404).json({ message: 'Không tìm thấy lịch hẹn' });


      // ── Xác định tên & SĐT bệnh nhân để liên kết kết quả XN ──────────────
      let patientName = appt.patientName || '';
      let phone = appt.phone || '';

      // Fallback 1: parse từ reason (format cũ: "lý do - Tên - SĐT")
      if (!patientName || !phone) {
        const parts = appt.reason.split(' - ');
        patientName = patientName || (parts.length >= 2 ? parts[1].trim() : '');
        phone = phone || (parts.length >= 3 ? parts[2].trim() : '');
      }

      // Fallback 2: lấy từ UserModel
      if (!patientName || !phone) {
        try {
          const user = await UserModel.findById(appt.userId);
          if (user) {
            patientName = patientName || user.name;
            phone = phone || user.phone;
          }
        } catch (_) {}
      }

      // ── Lưu kết quả xét nghiệm (nếu bác sĩ có nhập) ──────────────────────
      if (Array.isArray(testResults) && testResults.length > 0 && patientName && phone) {
        for (const t of testResults) {
          if (!t || !t.testName || !t.testName.trim()) continue;
          await MedicalResultModel.create({
            patientName,
            phone,
            testName: t.testName.trim(),
            date: appt.date,
            status: 'ready',          // có kết quả ngay → bệnh nhân nhận thông báo
            summary: t.summary?.trim() || '',
            resultUrl: t.resultUrl?.trim() || '',
            notifiedAt: null,         // chưa thông báo
          });
        }
      }

      res.json(appt);
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },

  /** Bệnh nhân poll: lịch đã có kết quả khám nhưng chưa được thông báo */
  getNewExamResults: async (req: Request, res: Response) => {
    try {
      res.json(await AppointmentModel.findNewExamResultsByUser(req.params.userId));
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },

  /** Đánh dấu bệnh nhân đã xem kết quả khám */
  markExamNotified: async (req: Request, res: Response) => {
    try {
      await AppointmentModel.markExamNotified(req.params.id);
      res.json({ message: 'Đã đánh dấu thông báo kết quả khám' });
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },

  getByDate: async (req: Request, res: Response) => {
    try {
      res.json(await AppointmentModel.findByDate(req.params.date));
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },

  cleanupInvalidDates: async (_req: Request, res: Response) => {
    try {
      const deleted = await AppointmentModel.cleanupInvalidDates();
      res.json({ deleted, message: `Đã xóa ${deleted} lịch hẹn có ngày không hợp lệ` });
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },

  delete: async (req: Request, res: Response) => {
    try {
      const success = await AppointmentModel.delete(req.params.id);
      if (!success) return res.status(404).json({ message: 'Không tìm thấy lịch hẹn' });
      res.json({ message: 'Đã xóa lịch hẹn' });
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },
};



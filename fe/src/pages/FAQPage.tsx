import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, MessageCircle, Phone } from 'lucide-react';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Làm thế nào để đặt lịch khám trực tuyến?',
      answer: 'Bạn có thể đặt lịch khám bằng cách nhấn vào nút "Đặt lịch khám" trên thanh menu hoặc trang chi tiết bác sĩ. Sau khi điền đầy đủ thông tin, hệ thống sẽ gửi yêu cầu đến bệnh viện. Nhân viên y tế sẽ gọi điện xác nhận lịch hẹn với bạn trong vòng 24h.'
    },
    {
      question: 'Bệnh viện có khám bảo hiểm y tế không?',
      answer: 'Bệnh viện Đại học Y Hà Nội có tiếp nhận khám chữa bệnh theo diện Bảo hiểm y tế (BHYT). Khi đi khám, bạn vui lòng mang theo thẻ BHYT còn hạn sử dụng, Căn cước công dân và giấy chuyển tuyến (nếu có) để được hưởng quyền lợi theo quy định.'
    },
    {
      question: 'Thời gian làm việc của bệnh viện như thế nào?',
      answer: 'Bệnh viện làm việc từ Thứ 2 đến Thứ 6 (7:00 - 17:00) và Thứ 7 (7:00 - 12:00). Khoa Cấp cứu và các đơn vị điều trị nội trú hoạt động 24/7.'
    },
    {
      question: 'Tôi có thể tra cứu kết quả xét nghiệm ở đâu?',
      answer: 'Bạn có thể tra cứu kết quả tại mục "Tra cứu kết quả" trên website. Bạn cần nhập Mã số kết quả (in trên phiếu hẹn) và Số điện thoại đã đăng ký để xem thông tin.'
    },
    {
      question: 'Quy trình khám bệnh tại bệnh viện diễn ra như thế nào?',
      answer: 'Quy trình cơ bản bao gồm: 1. Đăng ký thông tin tại quầy tiếp đón -> 2. Khám tại phòng khám chuyên khoa -> 3. Thực hiện các chỉ định cận lâm sàng (xét nghiệm, chẩn đoán hình ảnh) -> 4. Kết luận và nhận đơn thuốc hoặc chỉ định nhập viện.'
    }
  ];

  return (
    <div className="pt-24 min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-bold mb-4">
            <HelpCircle size={18} />
            Hỗ trợ khách hàng
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Câu hỏi thường gặp</h1>
          <p className="text-lg text-slate-600">Tìm câu trả lời nhanh cho các thắc mắc phổ biến nhất của bạn.</p>
        </div>

        <div className="space-y-4 mb-16">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
              >
                <span className="text-lg font-bold text-slate-900">{faq.question}</span>
                {openIndex === index ? <ChevronUp size={24} className="text-blue-600" /> : <ChevronDown size={24} className="text-slate-400" />}
              </button>
              {openIndex === index && (
                <div className="px-8 pb-6 text-slate-600 leading-relaxed animate-in slide-in-from-top-2 duration-300">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-blue-600 p-8 rounded-3xl text-white flex items-start gap-6">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Phone size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Tổng đài hỗ trợ</h3>
              <p className="text-blue-100 mb-4 text-sm">Gọi ngay cho chúng tôi nếu bạn cần hỗ trợ khẩn cấp hoặc tư vấn trực tiếp.</p>
              <p className="text-2xl font-bold">1900 6422</p>
            </div>
          </div>
          <div className="bg-slate-900 p-8 rounded-3xl text-white flex items-start gap-6">
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0">
              <MessageCircle size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Chat trực tuyến</h3>
              <p className="text-slate-400 mb-4 text-sm">Trò chuyện với nhân viên tư vấn của chúng tôi qua Facebook hoặc Zalo.</p>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all text-sm">
                Bắt đầu chat
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

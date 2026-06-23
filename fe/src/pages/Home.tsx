import React from 'react';
import Hero from '../components/Hero';
import QuickActions from '../components/QuickActions';
import Specialties from '../components/Specialties';
import DoctorList from '../components/DoctorList';
import NewsSection from '../components/NewsSection';

export default function Home({ onOpenBooking }: { onOpenBooking: (name?: string) => void }) {
  return (
    <>
      <Hero onOpenBooking={() => onOpenBooking()} />
      <QuickActions />
      <Specialties />
      
      {/* Banner Section */}
      <section className="py-20 bg-blue-600 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-white">
              <h2 className="text-3xl font-bold mb-4">Bạn cần tư vấn sức khỏe?</h2>
              <p className="text-blue-100 text-lg max-w-xl">
                Đội ngũ y bác sĩ của chúng tôi luôn sẵn sàng hỗ trợ bạn 24/7. Hãy liên hệ ngay để được tư vấn kịp thời.
              </p>
            </div>
            <div className="flex gap-4">
              <a href="tel:19006422" className="px-8 py-4 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-all shadow-lg flex items-center justify-center">
                Gọi ngay: 1900 6422
              </a>
              <button 
                onClick={() => alert('Chức năng Chat trực tuyến đang được bảo trì. Vui lòng gọi tổng đài để được hỗ trợ.')}
                className="px-8 py-4 bg-blue-700 text-white border border-blue-500 rounded-xl font-bold hover:bg-blue-800 transition-all"
              >
                Chat trực tuyến
              </button>
            </div>
          </div>
        </div>
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-900/20 rounded-full blur-3xl"></div>
      </section>

      <DoctorList onOpenBooking={onOpenBooking} />
      
      {/* Statistics Section */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            <div>
              <p className="text-5xl font-bold text-blue-500 mb-2">15+</p>
              <p className="text-slate-400 uppercase tracking-widest text-xs font-bold">Năm kinh nghiệm</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-blue-500 mb-2">500k+</p>
              <p className="text-slate-400 uppercase tracking-widest text-xs font-bold">Bệnh nhân tin tưởng</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-blue-500 mb-2">100+</p>
              <p className="text-slate-400 uppercase tracking-widest text-xs font-bold">Giải thưởng y tế</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-blue-500 mb-2">24/7</p>
              <p className="text-slate-400 uppercase tracking-widest text-xs font-bold">Dịch vụ cấp cứu</p>
            </div>
          </div>
        </div>
      </section>

      <NewsSection />

      {/* Testimonials Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Cảm nhận của bệnh nhân</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Sự hài lòng của người bệnh là động lực lớn nhất để chúng tôi không ngừng hoàn thiện.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Nguyễn Văn Nam', role: 'Bệnh nhân Khoa Nội', text: 'Dịch vụ rất chuyên nghiệp, bác sĩ tận tâm giải thích kỹ càng tình trạng bệnh. Tôi cảm thấy rất yên tâm khi điều trị tại đây.' },
              { name: 'Trần Thị Mai', role: 'Bệnh nhân Khoa Sản', text: 'Cơ sở vật chất hiện đại, phòng ốc sạch sẽ như khách sạn. Đội ngũ điều dưỡng chăm sóc rất chu đáo và nhẹ nhàng.' },
              { name: 'Lê Hoàng Long', role: 'Bệnh nhân Khoa Ngoại', text: 'Quy trình khám chữa bệnh nhanh chóng, không phải chờ đợi lâu. Các bác sĩ đầu ngành trực tiếp thăm khám và phẫu thuật.' }
            ].map((t, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex gap-1 text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
                </div>
                <p className="text-slate-600 italic mb-6">"{t.text}"</p>
                <div>
                  <p className="font-bold text-slate-900">{t.name}</p>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

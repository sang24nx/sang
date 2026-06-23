import React from 'react';
import { Calendar, Search, ClipboardList, PhoneCall } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function QuickActions() {
  const actions = [
    { icon: Calendar, title: 'Đặt lịch khám', desc: 'Đăng ký khám trực tuyến', color: 'blue', href: '/doctors' },
    { icon: Search, title: 'Tra cứu kết quả', desc: 'Xem kết quả xét nghiệm', color: 'emerald', href: '/results' },
    { icon: ClipboardList, title: 'Lịch hẹn của tôi', desc: 'Quản lý lịch khám đã đặt', color: 'purple', href: '/my-appointments' },
    { icon: PhoneCall, title: 'Hỗ trợ & FAQ', desc: 'Giải đáp thắc mắc', color: 'amber', href: '/faq' },
  ];

  return (
    <section className="relative -mt-16 z-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {actions.map((action, index) => (
            <Link 
              key={index}
              to={action.href}
              className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 flex flex-col items-center text-center group hover:-translate-y-2 transition-all duration-300"
            >
              <div className={`w-16 h-16 bg-${action.color}-50 text-${action.color}-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-${action.color}-600 group-hover:text-white transition-all duration-300`}>
                <action.icon size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{action.title}</h3>
              <p className="text-slate-500 text-sm">{action.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

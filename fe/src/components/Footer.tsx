import React from 'react';
import { Phone, Mail, MapPin, Facebook, Youtube, Twitter, Instagram, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const quickLinks = [
    { name: 'Về chúng tôi', href: '/about' },
    { name: 'Chuyên khoa', href: '/specialties' },
    { name: 'Đội ngũ bác sĩ', href: '/doctors' },
    { name: 'Tin tức y tế', href: '/news' },
    { name: 'Tuyển dụng', href: '#' },
    { name: 'Liên hệ', href: '/contact' },
  ];

  const services = [
    { name: 'Đặt lịch khám', href: '/doctors' },
    { name: 'Tra cứu kết quả', href: '/results' },
    { name: 'Lịch hẹn của tôi', href: '/my-appointments' },
    { name: 'Tư vấn trực tuyến', href: '/contact' },
    { name: 'Câu hỏi thường gặp', href: '/faq' },
    { name: 'Bảo hiểm y tế', href: '/faq' },
  ];

  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                H
              </div>
              <div>
                <h2 className="font-bold text-lg leading-tight">
                  BỆNH VIỆN ĐẠI HỌC Y HÀ NỘI
                </h2>
                <p className="text-[10px] text-blue-400">
                  HANOI MEDICAL UNIVERSITY HOSPITAL
                </p>
              </div>
            </Link>
            <p className="text-slate-400 text-sm mb-8 leading-relaxed">
              Bệnh viện Đại học Y Hà Nội là bệnh viện hạng I, tuyến Trung ương, trực thuộc Đại học Y Hà Nội. Chúng tôi cam kết mang lại dịch vụ y tế chất lượng cao nhất.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Youtube size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Liên kết nhanh</h3>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2 group">
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6">Dịch vụ</h3>
            <ul className="space-y-4">
              {services.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2 group">
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6">Thông tin liên hệ</h3>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-600/20 flex-shrink-0 flex items-center justify-center text-blue-400">
                  <MapPin size={20} />
                </div>
                <p className="text-slate-400 text-sm">
                  Số 1 Tôn Thất Tùng, Phường Trung Tự, Quận Đống Đa, Hà Nội
                </p>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-600/20 flex-shrink-0 flex items-center justify-center text-blue-400">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-white font-bold">1900 6422</p>
                  <p className="text-slate-400 text-xs">Tổng đài đặt lịch (7:00 - 17:00)</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-600/20 flex-shrink-0 flex items-center justify-center text-blue-400">
                  <Mail size={20} />
                </div>
                <p className="text-slate-400 text-sm">
                  benhviendaihocyhanoi@hmuh.vn
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs text-center">
          <p>© 2026 Bệnh viện Đại học Y Hà Nội. Tất cả quyền được bảo lưu.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Điều khoản sử dụng</a>
            <a href="#" className="hover:text-white">Chính sách bảo mật</a>
            <a href="#" className="hover:text-white">Sơ đồ trang web</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

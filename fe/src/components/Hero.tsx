import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/hospital/1920/1080" 
          alt="Hospital Background" 
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-sm font-medium mb-6 border border-blue-500/30">
              <CheckCircle2 size={16} />
              <span>Bệnh viện hạng I - Tuyến Trung ương</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
              Chăm sóc sức khỏe <br />
              <span className="text-blue-500">Tận tâm & Chuyên nghiệp</span>
            </h1>
            <p className="text-lg text-slate-300 mb-8 max-w-lg">
              Bệnh viện Đại học Y Hà Nội hội tụ đội ngũ giáo sư, bác sĩ đầu ngành cùng trang thiết bị hiện đại, cam kết mang lại dịch vụ y tế chất lượng cao nhất.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={onOpenBooking}
                className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all flex items-center gap-2 shadow-xl shadow-blue-600/30 group"
              >
                Đặt lịch khám ngay
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <Link 
                to="/about"
                className="px-8 py-4 bg-white/10 text-white border border-white/20 rounded-xl font-bold text-lg hover:bg-white/20 transition-all flex items-center gap-2 backdrop-blur-sm"
              >
                <Play size={20} fill="currentColor" />
                Xem giới thiệu
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-8 border-t border-white/10 pt-8">
              <div>
                <p className="text-3xl font-bold text-white">1000+</p>
                <p className="text-sm text-slate-400">Y bác sĩ</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">50+</p>
                <p className="text-sm text-slate-400">Chuyên khoa</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">24/7</p>
                <p className="text-sm text-slate-400">Hỗ trợ khẩn cấp</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
              <img 
                src="https://picsum.photos/seed/doctor-team/600/800" 
                alt="Medical Team" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-600 rounded-2xl -z-10 blur-2xl opacity-50"></div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-emerald-500 rounded-2xl -z-10 blur-2xl opacity-50"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { CheckCircle2, Award, Users, Target, Heart, ShieldCheck, Microscope, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative py-24 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img 
            src="https://picsum.photos/seed/hospital-hall/1920/1080" 
            alt="Hospital Hall" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            Về Bệnh viện Đại học Y Hà Nội
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-300 max-w-3xl mx-auto"
          >
            Nơi hội tụ tinh hoa y học, kết hợp giữa điều trị, đào tạo và nghiên cứu khoa học hàng đầu Việt Nam.
          </motion.p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Lịch sử hình thành & Phát triển</h2>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  Bệnh viện Đại học Y Hà Nội được thành lập theo Quyết định số 137/QĐ-BYT ngày 16/01/2007 của Bộ trưởng Bộ Y tế. Đây là mô hình bệnh viện thực hành trực thuộc Trường Đại học Y Hà Nội - ngôi trường có bề dày lịch sử hơn 120 năm.
                </p>
                <p>
                  Trải qua gần 20 năm hình thành và phát triển, bệnh viện đã khẳng định được vị thế là một bệnh viện đa khoa hạng I, tuyến Trung ương, là địa chỉ tin cậy của người dân Thủ đô và các tỉnh thành phía Bắc.
                </p>
                <p>
                  Với phương châm "Tận tâm - Chuyên nghiệp - Hiệu quả", chúng tôi không ngừng nỗ lực để mang lại những giá trị tốt nhất cho cộng đồng.
                </p>
              </div>
              <div className="mt-10 grid grid-cols-2 gap-6">
                <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100">
                  <p className="text-4xl font-bold text-blue-600 mb-2">1000+</p>
                  <p className="text-sm font-bold text-blue-900 uppercase tracking-wider">Cán bộ nhân viên</p>
                </div>
                <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                  <p className="text-4xl font-bold text-emerald-600 mb-2">500+</p>
                  <p className="text-sm font-bold text-emerald-900 uppercase tracking-wider">Giường bệnh</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://picsum.photos/seed/about-team/800/1000" 
                alt="Medical Team" 
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-2xl border border-slate-100 hidden md:block max-w-xs">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center">
                    <Award size={24} />
                  </div>
                  <p className="font-bold text-slate-900">Bệnh viện hạng I</p>
                </div>
                <p className="text-slate-500 text-sm">Được Bộ Y tế công nhận là đơn vị y tế tuyến đầu với chất lượng dịch vụ xuất sắc.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white p-12 rounded-3xl shadow-xl border border-slate-100"
            >
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-8">
                <Target size={32} />
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">Tầm nhìn</h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                Trở thành hệ thống y tế hàng đầu Việt Nam và khu vực, đạt chuẩn quốc tế về điều trị, đào tạo và nghiên cứu khoa học. Là trung tâm chuyển giao kỹ thuật y học hiện đại cho cả nước.
              </p>
            </motion.div>
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white p-12 rounded-3xl shadow-xl border border-slate-100"
            >
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-8">
                <Heart size={32} />
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">Sứ mệnh</h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                Cung cấp dịch vụ chăm sóc sức khỏe chất lượng cao, an toàn và nhân văn. Đào tạo đội ngũ y bác sĩ tài năng, đức độ và tiên phong trong nghiên cứu khoa học y sinh.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Giá trị cốt lõi</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Nền tảng vững chắc cho mọi hoạt động của chúng tôi.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: 'An toàn', color: 'blue', desc: 'Đặt sự an toàn của người bệnh lên hàng đầu trong mọi quy trình.' },
              { icon: Microscope, title: 'Khoa học', color: 'emerald', desc: 'Dựa trên bằng chứng khoa học và công nghệ tiên tiến nhất.' },
              { icon: GraduationCap, title: 'Đào tạo', color: 'purple', desc: 'Không ngừng học hỏi và truyền đạt kiến thức y khoa.' },
              { icon: Users, title: 'Đoàn kết', color: 'amber', desc: 'Sức mạnh tập thể vì mục tiêu chăm sóc sức khỏe cộng đồng.' }
            ].map((item, i) => (
              <div key={i} className="p-8 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all text-center group">
                <div className={`w-16 h-16 bg-${item.color}-50 text-${item.color}-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                  <item.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Ban lãnh đạo</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Những người dẫn dắt bệnh viện vươn tới những tầm cao mới.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { name: 'GS.TS. Nguyễn Văn A', title: 'Giám đốc Bệnh viện', image: 'https://picsum.photos/seed/leader1/400/500' },
              { name: 'PGS.TS. Lê Thị B', title: 'Phó Giám đốc', image: 'https://picsum.photos/seed/leader2/400/500' },
              { name: 'TS.BS. Trần Văn C', title: 'Phó Giám đốc', image: 'https://picsum.photos/seed/leader3/400/500' }
            ].map((leader, i) => (
              <div key={i} className="text-center group">
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-6">
                  <img src={leader.image} alt={leader.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
                </div>
                <h4 className="text-xl font-bold mb-1">{leader.name}</h4>
                <p className="text-blue-400 font-medium">{leader.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

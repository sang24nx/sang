import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { motion } from 'motion/react';
import { specialtyApi } from '../services/api';
import { Specialty } from '../types';

export default function Specialties() {
  const [specialties, setSpecialties] = useState<Specialty[]>([]);

  useEffect(() => {
    specialtyApi.getAll().then(setSpecialties).catch(console.error);
  }, []);
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Chuyên khoa nổi bật</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Chúng tôi cung cấp đa dạng các chuyên khoa với đội ngũ bác sĩ giàu kinh nghiệm và trang thiết bị hiện đại nhất.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {specialties.map((spec, index) => {
            const IconComponent = (Icons as any)[spec.icon] || Icons.Stethoscope;
            return (
              <motion.div
                key={spec.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <Link 
                  to={`/specialties/${spec.id}`}
                  className="block bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all text-center group"
                >
                  <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <IconComponent size={32} />
                  </div>
                  <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {spec.name}
                  </h3>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link to="/specialties" className="text-blue-600 font-semibold hover:underline flex items-center gap-2 mx-auto w-fit">
            Xem tất cả chuyên khoa
            <Icons.ChevronRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

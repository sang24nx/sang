import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { doctorApi } from '../services/api';
import { Doctor } from '../types';

export default function DoctorList({ onOpenBooking }: { onOpenBooking: (name: string) => void }) {
  const [doctors, setDoctors] = useState<Doctor[]>([]);

  useEffect(() => {
    doctorApi.getAll().then(setDoctors).catch(console.error);
  }, []);
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Đội ngũ bác sĩ chuyên gia</h2>
            <p className="text-slate-600 max-w-xl">
              Hội tụ các giáo sư, tiến sĩ, bác sĩ đầu ngành có uy tín và kinh nghiệm lâu năm trong công tác khám chữa bệnh.
            </p>
          </div>
          <Link to="/doctors" className="hidden md:flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all">
            Tất cả bác sĩ
            <ChevronRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.map((doctor, index) => (
            <motion.div
              key={doctor.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-4 shadow-lg">
                <Link to={`/doctors/${doctor.id}`}>
                  <img 
                    src={doctor.image} 
                    alt={doctor.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </Link>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                  <button 
                    onClick={() => onOpenBooking(doctor.name)}
                    className="w-full bg-white text-blue-600 py-3 rounded-xl font-bold text-sm hover:bg-blue-50 transition-colors"
                  >
                    Đặt lịch với bác sĩ
                  </button>
                </div>
              </div>
              <div className="text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-1 text-amber-500 mb-2">
                  <Star size={16} fill="currentColor" />
                  <span className="text-sm font-bold">{doctor.rating}</span>
                </div>
                <Link to={`/doctors/${doctor.id}`}>
                  <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
                    {doctor.name}
                  </h3>
                </Link>
                <p className="text-blue-600 font-medium text-sm mb-1">{doctor.title}</p>
                <p className="text-slate-500 text-sm">{doctor.specialtyName}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 md:hidden text-center">
          <Link to="/doctors" className="inline-block w-full py-4 border-2 border-blue-600 text-blue-600 rounded-xl font-bold">
            Xem tất cả bác sĩ
          </Link>
        </div>
      </div>
    </section>
  );
}

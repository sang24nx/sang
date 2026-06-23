import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { ChevronLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { specialtyApi, doctorApi } from '../services/api';
import { Specialty, Doctor } from '../types';

export default function SpecialtyDetailPage({ onOpenBooking }: { onOpenBooking: (name?: string) => void }) {
  const { id } = useParams();
  const [specialty, setSpecialty] = useState<Specialty | null>(null);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [specialties, setSpecialties] = useState<Specialty[]>([]);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) return;
    specialtyApi.getById(id).then(setSpecialty).catch(() => setNotFound(true));
    doctorApi.getAll(id).then(setDoctors).catch(console.error);
    specialtyApi.getAll().then(setSpecialties).catch(console.error);
  }, [id]);

  if (notFound || specialty === null && doctors !== null) {
    if (notFound) return (
      <div className="pt-32 pb-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Không tìm thấy chuyên khoa</h2>
        <Link to="/specialties" className="text-blue-600 font-bold hover:underline">Quay lại danh sách</Link>
      </div>
    );
    return <div className="pt-40 text-center text-slate-500">Đang tải...</div>;
  }

  if (!specialty) return <div className="pt-40 text-center text-slate-500">Đang tải...</div>;

  const IconComponent = (Icons as any)[specialty.icon] || Icons.Stethoscope;

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/specialties" className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors mb-8 font-medium">
          <ChevronLeft size={20} />
          Tất cả chuyên khoa
        </Link>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/20">
                  <IconComponent size={32} />
                </div>
                <h1 className="text-4xl font-bold text-slate-900">{specialty.name}</h1>
              </div>
              
              <div className="rounded-3xl overflow-hidden mb-8 shadow-xl">
                <img 
                  src={specialty.image || `https://picsum.photos/seed/${specialty.id}/1200/600`} 
                  alt={specialty.name} 
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="prose prose-lg max-w-none text-slate-600 leading-relaxed">
                <p className="text-xl font-medium text-slate-900 mb-6">
                  {specialty.description}
                </p>
                <p>
                  {specialty.detailedDescription}
                </p>
              </div>
            </motion.div>

            {/* Services Section */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-8">Dịch vụ chuyên sâu</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {specialty.services.map((service, index) => (
                  <div key={index} className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-4 mb-3">
                      <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 size={20} />
                      </div>
                      <span className="font-bold text-slate-900">{service.name}</span>
                    </div>
                    {service.description && (
                      <p className="text-slate-500 text-sm leading-relaxed ml-14">
                        {service.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Doctors in this specialty */}
            <section>
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-slate-900">Bác sĩ chuyên khoa</h2>
                <Link to="/doctors" className="text-blue-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
                  Xem tất cả
                  <ArrowRight size={20} />
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                {doctors.map(doctor => (
                  <Link key={doctor.id} to={`/doctors/${doctor.id}`} className="group bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all flex items-center gap-4">
                    <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{doctor.name}</h4>
                      <p className="text-sm text-blue-600 font-medium">{doctor.title}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-8">
              {/* Booking Card */}
              <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-2xl">
                <h3 className="text-2xl font-bold mb-4">Đặt lịch hẹn ngay</h3>
                <p className="text-slate-400 mb-8">
                  Tiết kiệm thời gian chờ đợi. Đặt lịch khám trực tuyến với các chuyên gia hàng đầu.
                </p>
                <button 
                  onClick={() => onOpenBooking()}
                  className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 mb-4"
                >
                  Đặt lịch khám
                </button>
                <p className="text-center text-sm text-slate-500">
                  Hỗ trợ 24/7: <span className="text-white font-bold">1900 6422</span>
                </p>
              </div>

              {/* Other Specialties */}
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Chuyên khoa khác</h3>
                <div className="space-y-4">
                  {specialties.filter(s => s.id !== id).slice(0, 4).map(s => {
                    const SIcon = (Icons as any)[s.icon] || Icons.Stethoscope;
                    return (
                      <Link key={s.id} to={`/specialties/${s.id}`} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors group">
                        <div className="w-10 h-10 bg-slate-100 text-slate-600 rounded-lg flex items-center justify-center group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                          <SIcon size={20} />
                        </div>
                        <span className="font-bold text-slate-700 group-hover:text-blue-600 transition-colors">{s.name}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { specialtyApi } from '../services/api';
import { Specialty } from '../types';

export default function SpecialtiesPage() {
  const [specialties, setSpecialties] = useState<Specialty[]>([]);

  useEffect(() => {
    specialtyApi.getAll().then(setSpecialties).catch(console.error);
  }, []);
  return (
    <div className="pt-24">
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Các chuyên khoa</h1>
          <p className="text-blue-100 max-w-2xl mx-auto">
            Bệnh viện Đại học Y Hà Nội cung cấp đầy đủ các dịch vụ khám chữa bệnh chuyên sâu với đội ngũ chuyên gia hàng đầu.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {specialties.map((spec) => {
              const IconComponent = (Icons as any)[spec.icon] || Icons.Stethoscope;
              return (
                <div key={spec.id} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
                  <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <IconComponent size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
                    {spec.name}
                  </h3>
                  <p className="text-slate-600 mb-6 leading-relaxed line-clamp-2">
                    {spec.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {spec.services.slice(0, 3).map((service, i) => (
                      <span key={i} className="px-3 py-1 bg-slate-50 text-slate-500 text-xs font-medium rounded-lg border border-slate-100">
                        {service.name}
                      </span>
                    ))}
                    {spec.services.length > 3 && (
                      <span className="px-3 py-1 bg-slate-50 text-slate-400 text-xs font-medium rounded-lg border border-slate-100 italic">
                        +{spec.services.length - 3} khác
                      </span>
                    )}
                  </div>
                  <Link 
                    to={`/specialties/${spec.id}`}
                    className="text-blue-600 font-bold flex items-center gap-2 hover:gap-3 transition-all"
                  >
                    Tìm hiểu thêm
                    <Icons.ArrowRight size={18} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

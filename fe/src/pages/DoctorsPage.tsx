import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Star, Search, Filter, X } from 'lucide-react';
import { motion } from 'motion/react';
import { doctorApi, specialtyApi } from '../services/api';
import { Doctor, Specialty } from '../types';

export default function DoctorsPage({ onOpenBooking }: { onOpenBooking: (name: string) => void }) {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [specialties, setSpecialties] = useState<Specialty[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    doctorApi.getAll().then(setDoctors).catch(console.error);
    specialtyApi.getAll().then(setSpecialties).catch(console.error);
  }, []);

  const filteredDoctors = useMemo(() => {
    return doctors.filter(doctor => {
      const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doctor.specialtyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doctor.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSpecialty = selectedSpecialty === 'all' || doctor.specialtyId === selectedSpecialty;
      return matchesSearch && matchesSpecialty;
    });
  }, [doctors, searchQuery, selectedSpecialty]);

  return (
    <div className="pt-24">
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <h1 className="text-4xl font-bold mb-4">Đội ngũ bác sĩ</h1>
              <p className="text-slate-400 max-w-xl">
                Tìm kiếm và đặt lịch với các chuyên gia hàng đầu tại Bệnh viện Đại học Y Hà Nội.
              </p>
            </div>
            <div className="w-full md:w-auto flex flex-col sm:flex-row gap-4">
              <div className="relative flex-grow">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="text"
                  placeholder="Tìm tên bác sĩ, chuyên khoa..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full sm:w-80 pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-all"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white">
                    <X size={16} />
                  </button>
                )}
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${showFilters ? 'bg-blue-600 text-white' : 'bg-white text-slate-900 hover:bg-slate-100'}`}
              >
                <Filter size={20} />
                Lọc
              </button>
            </div>
          </div>

          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-8 pt-8 border-t border-white/10 flex flex-wrap gap-3"
            >
              <button
                onClick={() => setSelectedSpecialty('all')}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${selectedSpecialty === 'all' ? 'bg-blue-600 text-white' : 'bg-white/10 text-slate-300 hover:bg-white/20'}`}
              >
                Tất cả chuyên khoa
              </button>
              {specialties.map(spec => (
                <button
                  key={spec.id}
                  onClick={() => setSelectedSpecialty(spec.id)}
                  className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${selectedSpecialty === spec.id ? 'bg-blue-600 text-white' : 'bg-white/10 text-slate-300 hover:bg-white/20'}`}
                >
                  {spec.name}
                </button>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredDoctors.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredDoctors.map((doctor) => (
                <div key={doctor.id} className="group">
                  <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-4 shadow-lg">
                    <Link to={`/doctors/${doctor.id}`}>
                      <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                    </Link>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                      <button onClick={() => onOpenBooking(doctor.name)} className="w-full bg-white text-blue-600 py-3 rounded-xl font-bold text-sm hover:bg-blue-50 transition-colors">
                        Đặt lịch khám
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-amber-500 mb-2">
                    <Star size={16} fill="currentColor" />
                    <span className="text-sm font-bold">{doctor.rating}</span>
                  </div>
                  <Link to={`/doctors/${doctor.id}`}>
                    <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">{doctor.name}</h3>
                  </Link>
                  <p className="text-blue-600 font-medium text-sm mb-1">{doctor.title}</p>
                  <p className="text-slate-500 text-sm">{doctor.specialtyName}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-slate-500 text-lg">Không tìm thấy bác sĩ phù hợp với yêu cầu của bạn.</p>
              <button onClick={() => { setSearchQuery(''); setSelectedSpecialty('all'); }} className="mt-4 text-blue-600 font-bold hover:underline">
                Xóa tất cả bộ lọc
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

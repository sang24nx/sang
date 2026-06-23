import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, Calendar, GraduationCap, Briefcase, Award, ChevronLeft, User, MessageSquare } from 'lucide-react';
import { doctorApi, ratingApi } from '../services/api';
import { Doctor } from '../types';
import { formatDate } from '../utils/date';

interface ReviewData { ratings: any[]; avg: number; count: number; }

function StarRow({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(s => (
        <Star key={s} size={size}
          className={value >= s ? 'text-amber-400' : 'text-slate-200'}
          fill={value >= s ? 'currentColor' : 'none'} />
      ))}
    </div>
  );
}

export default function DoctorDetailPage({ onOpenBooking }: { onOpenBooking: (name: string) => void }) {
  const { id } = useParams();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [reviews, setReviews] = useState<ReviewData | null>(null);

  useEffect(() => {
    if (!id) return;
    doctorApi.getById(id)
      .then(d => {
        setDoctor(d);
        return ratingApi.getByDoctor(d.name);
      })
      .then(setReviews)
      .catch(() => setNotFound(true));
  }, [id]);

  if (notFound) return (
    <div className="pt-32 pb-20 text-center">
      <h2 className="text-2xl font-bold mb-4">Không tìm thấy bác sĩ</h2>
      <Link to="/doctors" className="text-blue-600 font-bold hover:underline">Quay lại danh sách</Link>
    </div>
  );

  if (!doctor) return <div className="pt-40 text-center text-slate-500">Đang tải...</div>;

  const avg = reviews?.avg ?? doctor.rating;
  const count = reviews?.count ?? 0;

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/doctors" className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors mb-8 font-medium">
          <ChevronLeft size={20} />
          Quay lại danh sách
        </Link>

        <div className="grid lg:grid-cols-3 gap-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-1">
            <div className="sticky top-32">
              <div className="rounded-3xl overflow-hidden shadow-2xl mb-8">
                <img src={doctor.image} alt={doctor.name} className="w-full aspect-[4/5] object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
                <div className="flex items-center gap-2 mb-1">
                  <StarRow value={Math.round(avg)} size={20} />
                  <span className="text-lg font-bold text-slate-800">{avg > 0 ? avg.toFixed(1) : '—'}</span>
                </div>
                {count > 0 && <p className="text-xs text-slate-400 mb-4">{count} đánh giá từ bệnh nhân</p>}
                <h1 className="text-3xl font-bold text-slate-900 mb-2">{doctor.name}</h1>
                <p className="text-blue-600 font-bold text-lg mb-6">{doctor.title}</p>
                <button
                  onClick={() => onOpenBooking(doctor.name)}
                  className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center gap-2"
                >
                  <Calendar size={20} />
                  Đặt lịch khám ngay
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center"><User size={24} /></div>
                Giới thiệu
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">{doctor.bio}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center"><Briefcase size={24} /></div>
                Kinh nghiệm công tác
              </h2>
              <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
                <p className="text-xl font-bold text-slate-900 mb-2">{doctor.experience}</p>
                <p className="text-slate-600">Chuyên gia hàng đầu trong lĩnh vực {doctor.specialtyName}.</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center"><GraduationCap size={24} /></div>
                Đào tạo & Bằng cấp
              </h2>
              <ul className="space-y-4">
                {doctor.education?.map((edu, index) => (
                  <li key={index} className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                    <div className="mt-1 w-2 h-2 rounded-full bg-purple-600 flex-shrink-0" />
                    <span className="text-slate-700 font-medium">{edu}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center"><Award size={24} /></div>
                Thành tựu & Giải thưởng
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-6 bg-amber-50 rounded-2xl border border-amber-100">
                  <p className="font-bold text-amber-900 mb-1">Thầy thuốc ưu tú</p>
                  <p className="text-sm text-amber-700">Được trao tặng bởi Bộ Y tế</p>
                </div>
                <div className="p-6 bg-amber-50 rounded-2xl border border-amber-100">
                  <p className="font-bold text-amber-900 mb-1">Bàn tay vàng phẫu thuật</p>
                  <p className="text-sm text-amber-700">Giải thưởng cống hiến y học</p>
                </div>
              </div>
            </section>

            {/* Đánh giá từ bệnh nhân */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-rose-100 text-rose-600 rounded-xl flex items-center justify-center"><MessageSquare size={24} /></div>
                Đánh giá từ bệnh nhân
                {count > 0 && <span className="text-base font-normal text-slate-400 ml-1">({count})</span>}
              </h2>

              {/* Summary bar */}
              {count > 0 && (
                <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm mb-6 flex items-center gap-6">
                  <div className="text-center flex-shrink-0">
                    <p className="text-5xl font-bold text-slate-900">{avg.toFixed(1)}</p>
                    <StarRow value={Math.round(avg)} size={18} />
                    <p className="text-xs text-slate-400 mt-1">{count} đánh giá</p>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    {[5,4,3,2,1].map(s => {
                      const c = reviews!.ratings.filter((r: any) => r.rating === s).length;
                      return (
                        <div key={s} className="flex items-center gap-2 text-sm">
                          <span className="w-4 text-slate-500 text-right">{s}</span>
                          <Star size={12} className="text-amber-400" fill="currentColor" />
                          <div className="flex-1 bg-slate-100 rounded-full h-2 overflow-hidden">
                            <div className="h-full bg-amber-400 rounded-full transition-all"
                              style={{ width: count > 0 ? `${(c / count) * 100}%` : '0%' }} />
                          </div>
                          <span className="text-slate-400 w-4">{c}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Review list */}
              {reviews?.ratings.length === 0 ? (
                <div className="bg-slate-50 rounded-2xl p-12 text-center border border-slate-100">
                  <Star size={36} className="mx-auto mb-3 text-slate-300" />
                  <p className="text-slate-500">Chưa có đánh giá nào. Hãy là người đầu tiên!</p>
                  <p className="text-slate-400 text-sm mt-1">Bạn có thể đánh giá sau khi hoàn thành lịch khám.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {reviews?.ratings.map((r: any) => (
                    <div key={r.id || r._id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center font-bold text-blue-700 text-sm flex-shrink-0">
                            {(r.patientName || 'B').charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-800 text-sm">{r.patientName || 'Bệnh nhân ẩn danh'}</p>
                            <StarRow value={r.rating} size={13} />
                          </div>
                        </div>
                        <p className="text-xs text-slate-400 flex-shrink-0">
                          {r.createdAt ? formatDate(r.createdAt.slice(0, 10)) : ''}
                        </p>
                      </div>
                      {r.comment && <p className="text-slate-600 text-sm leading-relaxed mt-2 pl-12">{r.comment}</p>}
                    </div>
                  ))}
                </div>
              )}
            </section>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

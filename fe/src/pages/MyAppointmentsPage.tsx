import React, { useState, useEffect } from 'react';
import { Calendar, Clock, AlertCircle, Trash2, FlaskConical, FileText } from 'lucide-react';
import { appointmentApi } from '../services/api';
import { Appointment } from '../types';
import { formatDate } from '../utils/date';

function getCurrentUserId(): string {
  try {
    const u = JSON.parse(localStorage.getItem('user') || 'null');
    if (u?.id) return u.id;
  } catch { /* ignore */ }
  return 'guest';
}

export default function MyAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const userId = getCurrentUserId();

  useEffect(() => {
    appointmentApi.getByUser(userId)
      .then(data => setAppointments(data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleCancel = async (id: string) => {
    if (!window.confirm('Bạn có chắc chắn muốn hủy lịch khám này?')) return;
    try {
      await appointmentApi.updateStatus(id, 'cancelled');
      setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'cancelled' } : a));
    } catch {
      alert('Không thể hủy lịch hẹn. Vui lòng thử lại.');
    }
  };

  const getStatusBadge = (status: Appointment['status']) => {
    switch (status) {
      case 'pending': return <span className="px-3 py-1 bg-amber-100 text-amber-600 rounded-full text-xs font-bold uppercase">Chờ xác nhận</span>;
      case 'confirmed': return <span className="px-3 py-1 bg-emerald-100 text-emerald-600 rounded-full text-xs font-bold uppercase">Đã xác nhận</span>;
      case 'cancelled': return <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-xs font-bold uppercase">Đã hủy</span>;
      case 'completed': return <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-xs font-bold uppercase">Đã khám</span>;
      default: return null;
    }
  };

  if (loading) return <div className="pt-40 text-center text-slate-500">Đang tải...</div>;

  return (
    <div className="pt-24 min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Lịch hẹn của tôi</h1>
            <p className="text-slate-600">Quản lý các yêu cầu đặt lịch khám của bạn.</p>
          </div>
          <a
            href="/my-results"
            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl font-semibold text-sm hover:bg-emerald-700 transition-colors shadow-sm"
          >
            <FileText size={16} />
            Kết quả khám
          </a>
        </div>

        {appointments.length === 0 ? (
          <div className="bg-white p-20 rounded-3xl shadow-xl border border-slate-100 text-center">
            <div className="w-20 h-20 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <Calendar size={40} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Bạn chưa có lịch hẹn nào</h2>
            <p className="text-slate-600 mb-8">Hãy đặt lịch khám với các bác sĩ chuyên khoa hàng đầu của chúng tôi.</p>
            <a href="/doctors" className="inline-block px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all">
              Đặt lịch ngay
            </a>
          </div>
        ) : (
          <div className="grid gap-4">
            {appointments.map(apt => (
              <div key={apt.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${apt.isUrgent ? 'bg-red-100' : 'bg-blue-50'}`}>
                  <Calendar size={24} className={apt.isUrgent ? 'text-red-600' : 'text-blue-600'} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="font-bold text-slate-900">{apt.doctorName}</h3>
                    {apt.isUrgent && <span className="text-xs text-red-600 font-bold">🚨 Khẩn cấp</span>}
                    {getStatusBadge(apt.status)}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-500 flex-wrap">
                    <span className="flex items-center gap-1"><Calendar size={13} />{formatDate(apt.date)}</span>
                    <span className="flex items-center gap-1"><Clock size={13} />{apt.time}</span>
                    <span className="flex items-center gap-1"><AlertCircle size={13} />{apt.reason}</span>
                  </div>
                  {apt.status === 'completed' && (apt.examResult || (apt.testResults && apt.testResults.length > 0)) && (
                    <div className="mt-2">
                      <a href="/my-results" className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 hover:text-emerald-700">
                        <FlaskConical size={14} />Xem kết quả khám
                      </a>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <p className="text-xs font-mono text-slate-400 hidden sm:block">{apt.id.slice(0, 8)}…</p>
                  {apt.status === 'pending' && (
                    <button onClick={() => handleCancel(apt.id)} className="flex items-center gap-1.5 px-3 py-1.5 text-red-600 text-sm font-semibold hover:bg-red-50 rounded-xl transition-colors">
                      <Trash2 size={15} />Hủy
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

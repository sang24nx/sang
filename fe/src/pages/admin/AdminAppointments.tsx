import React, { useEffect, useState } from 'react';
import { Calendar, Clock, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';
import { adminApi } from '../../services/adminApi';
import { Appointment } from '../../types';
import { formatDate, todayISO } from '../../utils/date';

const STATUS_LABEL: Record<Appointment['status'], string> = {
  pending: 'Chờ xác nhận', confirmed: 'Đã xác nhận', completed: 'Đã khám', cancelled: 'Đã hủy'
};
const STATUS_COLOR: Record<Appointment['status'], string> = {
  pending: 'bg-amber-100 text-amber-700',
  confirmed: 'bg-emerald-100 text-emerald-700',
  completed: 'bg-blue-100 text-blue-700',
  cancelled: 'bg-red-100 text-red-700',
};
const STATUS_OPTIONS: Appointment['status'][] = ['pending', 'confirmed', 'completed', 'cancelled'];

function shiftDate(dateStr: string, days: number): string {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filter, setFilter] = useState<'all' | Appointment['status']>('all');
  const [selectedDate, setSelectedDate] = useState(todayISO());
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    adminApi.getAppointments()
      .then(data => setAppointments(data.sort((a, b) => {
        if (a.isUrgent !== b.isUrgent) return a.isUrgent ? -1 : 1;
        return (a.queueNumber || 0) - (b.queueNumber || 0);
      })))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const dayAppts = appointments.filter(a => a.date === selectedDate);
  const filtered = filter === 'all' ? dayAppts : dayAppts.filter(a => a.status === filter);

  return (
    <div className="space-y-4">
      {/* Date picker row */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex items-center gap-3 flex-wrap">
        <button
          onClick={() => setSelectedDate(shiftDate(selectedDate, -1))}
          className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors"
        >
          <ChevronLeft size={16} />
        </button>
        <input
          type="date"
          value={selectedDate}
          onChange={e => setSelectedDate(e.target.value)}
          className="px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
        />
        <button
          onClick={() => setSelectedDate(shiftDate(selectedDate, 1))}
          className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors"
        >
          <ChevronRight size={16} />
        </button>
        <span className="text-sm font-semibold text-slate-700">{formatDate(selectedDate)}</span>
        <button
          onClick={() => setSelectedDate(todayISO())}
          className="px-3 py-2 bg-blue-50 text-blue-600 rounded-xl text-sm font-semibold hover:bg-blue-100 transition-colors"
        >
          Hôm nay
        </button>
        <div className="ml-auto flex items-center gap-2 text-sm text-slate-500">
          <span>{dayAppts.length} lịch hẹn</span>
          <button onClick={load} className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 transition-all">
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {/* Status filter (read-only view tabs) */}
      <div className="flex flex-wrap items-center gap-2">
        {(['all', ...STATUS_OPTIONS] as const).map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter === s ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300'}`}>
            {s === 'all' ? `Tất cả (${dayAppts.length})` : `${STATUS_LABEL[s]} (${dayAppts.filter(a => a.status === s).length})`}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="text-left px-4 py-4 font-semibold text-slate-600 w-10">#</th>
              <th className="text-left px-4 py-4 font-semibold text-slate-600">Bệnh nhân</th>
              <th className="text-left px-4 py-4 font-semibold text-slate-600">Bác sĩ</th>
              <th className="text-left px-4 py-4 font-semibold text-slate-600">Giờ</th>
              <th className="text-left px-4 py-4 font-semibold text-slate-600">Lý do</th>
              <th className="text-left px-4 py-4 font-semibold text-slate-600">Trạng thái</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 && (
              <tr><td colSpan={6} className="px-6 py-12 text-center text-slate-400">Không có lịch hẹn nào ngày này.</td></tr>
            )}
            {filtered.map(a => (
              <tr key={a.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-4">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${a.isUrgent ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-600'}`}>
                    {a.isUrgent ? '🚨' : (a.queueNumber || '—')}
                  </span>
                </td>
                <td className="px-4 py-4 font-medium text-slate-900">
                  {a.patientName || '—'}
                  <div className="text-xs text-slate-400">{a.phone}</div>
                </td>
                <td className="px-4 py-4 text-slate-600">{a.doctorName}</td>
                <td className="px-4 py-4 text-slate-600">
                  <div className="flex items-center gap-1"><Clock size={14} />{a.time}</div>
                </td>
                <td className="px-4 py-4 text-slate-600 max-w-[180px] truncate">{a.reason}</td>
                <td className="px-4 py-4">
                  <span className={`px-3 py-1.5 rounded-lg text-xs font-bold ${STATUS_COLOR[a.status]}`}>
                    {STATUS_LABEL[a.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

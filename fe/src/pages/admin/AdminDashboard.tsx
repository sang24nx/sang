import React, { useEffect, useState } from 'react';
import { Users, Newspaper, FlaskConical, Clock, CheckCircle, XCircle, Trash2 } from 'lucide-react';
import { adminApi } from '../../services/adminApi';
import { Appointment } from '../../types';
import { formatDate, todayISO } from '../../utils/date';

function firstDayOfMonth(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`;
}

export default function AdminDashboard() {
  const [allAppts, setAllAppts] = useState<Appointment[]>([]);
  const [sysStats, setSysStats] = useState({ doctors: 0, news: 0, results: 0 });
  const [dateFrom, setDateFrom] = useState(firstDayOfMonth());
  const [dateTo, setDateTo] = useState(todayISO());
  const [cleaning, setCleaning] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadAll = () => {
    return Promise.all([
      adminApi.getAppointments(),
      adminApi.getDoctors(),
      adminApi.getNews(),
      adminApi.getMedicalResults(),
    ]).then(([appts, docs, news, results]) => {
      setAllAppts(appts);
      setSysStats({ doctors: docs.length, news: news.length, results: results.length });
    }).finally(() => setLoading(false));
  };

  useEffect(() => {
    adminApi.cleanupInvalidDates().catch(() => {}); // tự động dọn dữ liệu ngày không hợp lệ
    loadAll();
  }, []);

  const rangeAppts = allAppts.filter(a => a.date >= dateFrom && a.date <= dateTo);
  const rangeStats = {
    total: rangeAppts.length,
    pending: rangeAppts.filter(a => a.status === 'pending').length,
    confirmed: rangeAppts.filter(a => a.status === 'confirmed').length,
    completed: rangeAppts.filter(a => a.status === 'completed').length,
    cancelled: rangeAppts.filter(a => a.status === 'cancelled').length,
    urgent: rangeAppts.filter(a => a.isUrgent).length,
  };

  const handleCleanup = async () => {
    if (!window.confirm('Xóa tất cả lịch hẹn có ngày tháng không đúng định dạng YYYY-MM-DD?')) return;
    setCleaning(true);
    try {
      const data = await adminApi.cleanupInvalidDates();
      alert(data.message);
      const appts = await adminApi.getAppointments();
      setAllAppts(appts);
    } catch (err: any) {
      alert(err.message || 'Lỗi khi dọn dữ liệu');
    } finally {
      setCleaning(false);
    }
  };

  const statusIcon = (s: Appointment['status']) => {
    if (s === 'pending') return <Clock size={14} className="text-amber-500" />;
    if (s === 'confirmed') return <CheckCircle size={14} className="text-emerald-500" />;
    if (s === 'cancelled') return <XCircle size={14} className="text-red-500" />;
    return <CheckCircle size={14} className="text-blue-500" />;
  };

  const statusLabel: Record<Appointment['status'], string> = {
    pending: 'Chờ xác nhận', confirmed: 'Đã xác nhận', cancelled: 'Đã hủy', completed: 'Đã khám',
  };

  if (loading) return <div className="text-center py-20 text-slate-400">Đang tải...</div>;

  return (
    <div className="space-y-6">
      {/* Date range picker */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h2 className="font-bold text-slate-800">Thống kê lịch khám</h2>
            <p className="text-sm text-slate-500 mt-0.5">Chọn khoảng thời gian để xem thống kê</p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-500">Từ</span>
              <input
                type="date"
                value={dateFrom}
                onChange={e => setDateFrom(e.target.value)}
                className="px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-500">đến</span>
              <input
                type="date"
                value={dateTo}
                onChange={e => setDateTo(e.target.value)}
                className="px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
            <button
              onClick={() => { setDateFrom(firstDayOfMonth()); setDateTo(todayISO()); }}
              className="px-3 py-2 bg-blue-50 text-blue-600 rounded-xl text-sm font-semibold hover:bg-blue-100 transition-colors"
            >
              Tháng này
            </button>
            <button
              onClick={() => { setDateFrom(todayISO()); setDateTo(todayISO()); }}
              className="px-3 py-2 bg-slate-100 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-200 transition-colors"
            >
              Hôm nay
            </button>
          </div>
        </div>
      </div>

      {/* Thống kê theo khoảng ngày */}
      <div>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          {dateFrom === dateTo ? `Ngày ${formatDate(dateFrom)}` : `${formatDate(dateFrom)} — ${formatDate(dateTo)}`}
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: 'Tổng lịch hẹn', value: rangeStats.total, dot: 'bg-blue-500' },
            { label: 'Chờ xác nhận', value: rangeStats.pending, dot: 'bg-amber-500' },
            { label: 'Đã xác nhận', value: rangeStats.confirmed, dot: 'bg-emerald-500' },
            { label: 'Đã khám', value: rangeStats.completed, dot: 'bg-slate-600' },
            { label: 'Đã hủy', value: rangeStats.cancelled, dot: 'bg-red-400' },
            { label: 'Khẩn cấp', value: rangeStats.urgent, dot: 'bg-red-600' },
          ].map(c => (
            <div key={c.label} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
              <div className={`w-3 h-3 rounded-full ${c.dot} mb-3`} />
              <p className="text-3xl font-bold text-slate-900">{c.value}</p>
              <p className="text-slate-500 text-xs mt-1">{c.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tổng quan hệ thống */}
      <div>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          Tổng quan hệ thống
        </p>
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Bác sĩ', value: sysStats.doctors, icon: Users, color: 'bg-emerald-500' },
            { label: 'Tin tức', value: sysStats.news, icon: Newspaper, color: 'bg-purple-500' },
            { label: 'Kết quả XN', value: sysStats.results, icon: FlaskConical, color: 'bg-amber-500' },
          ].map(c => (
            <div key={c.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
              <div className={`w-10 h-10 ${c.color} rounded-xl flex items-center justify-center mb-3`}>
                <c.icon size={20} className="text-white" />
              </div>
              <p className="text-3xl font-bold text-slate-900">{c.value}</p>
              <p className="text-slate-500 text-sm mt-1">{c.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Dọn dữ liệu */}
      <div className="flex justify-end">
        <button
          onClick={handleCleanup}
          disabled={cleaning}
          className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl text-sm font-semibold hover:bg-red-100 transition-colors disabled:opacity-50"
        >
          <Trash2 size={14} />
          {cleaning ? 'Đang xóa...' : 'Xóa dữ liệu ngày không hợp lệ'}
        </button>
      </div>
    </div>
  );
}

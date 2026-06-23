import React, { useEffect, useState } from 'react';
import {
  Calendar, Clock, User, Phone, CheckCircle, XCircle, RefreshCw, Search, X,
  Save, Plus, Trash2, FileText, FlaskConical, CalendarClock, Bell, ChevronRight,
  Users, ListOrdered, BarChart2, ChevronLeft, Volume2, Star, MessageSquare,
} from 'lucide-react';
import { adminApi } from '../../services/adminApi';
import { ratingApi } from '../../services/api';
import { Appointment, Doctor } from '../../types';
import { formatDate, todayISO } from '../../utils/date';

function toViWords(n: number): string {
  if (isNaN(n) || n < 0 || n > 99) return String(n);
  const u = ['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín'];
  if (n < 10) return u[n];
  if (n === 10) return 'mười';
  if (n < 20) return `mười ${u[n - 10]}`;
  const t = Math.floor(n / 10), o = n % 10;
  return `${u[t]} mươi${o === 0 ? '' : o === 1 ? ' mốt' : o === 5 ? ' lăm' : ' ' + u[o]}`;
}

const STATUS_CONFIG = {
  pending:   { label: 'Chờ xác nhận', color: 'bg-amber-100 text-amber-700',   icon: Clock },
  confirmed: { label: 'Đã xác nhận',  color: 'bg-blue-100 text-blue-700',     icon: CheckCircle },
  completed: { label: 'Hoàn thành',   color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle },
  cancelled: { label: 'Đã hủy',       color: 'bg-red-100 text-red-700',       icon: XCircle },
};

interface TestResultInput {
  testName: string;
  summary: string;
  resultUrl: string;
}

export default function DoctorAppointments({ doctor }: { doctor: Doctor }) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [updating, setUpdating] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'queue' | 'stats' | 'reviews'>('list');
  const [reviews, setReviews] = useState<{ ratings: any[]; avg: number; count: number } | null>(null);
  const [reviewsLoading, setReviewsLoading] = useState(false);

  // Ngày được chọn cho danh sách (mặc định hôm nay)
  const [selectedDate, setSelectedDate] = useState(todayISO());

  // Khoảng thời gian cho thống kê
  const [statsFrom, setStatsFrom] = useState(todayISO());
  const [statsTo, setStatsTo] = useState(todayISO());

  // ── Trạng thái gọi bệnh nhân theo STT ──────────────────────────────────────
  const [calledIds, setCalledIds] = useState<Set<string>>(new Set());
  const [isAnnouncing, setIsAnnouncing] = useState(false);

  // ── Modal hoàn thành lịch khám ──────────────────────────────────────────────
  const [completing, setCompleting] = useState<Appointment | null>(null);
  const [examResult, setExamResult] = useState('');
  const [testResults, setTestResults] = useState<TestResultInput[]>([]);
  const [followUpDate, setFollowUpDate] = useState('');
  const [followUpNote, setFollowUpNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  const load = () => {
    setLoading(true);
    adminApi.getAppointments()
      .then(all => setAppointments(all.filter(a =>
        a.doctorName?.toLowerCase().includes(doctor.name.toLowerCase())
      )))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    const timer = setInterval(load, 30000);
    return () => clearInterval(timer);
  }, [doctor.id]);

  const updateStatus = async (id: string, status: Appointment['status']) => {
    setUpdating(id);
    try {
      await adminApi.updateAppointmentStatus(id, status);
      setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    } finally {
      setUpdating(null);
    }
  };

  const openComplete = (appt: Appointment) => {
    setCompleting(appt);
    setExamResult('');
    setTestResults([]);
    setFollowUpDate('');
    setFollowUpNote('');
    setFormError('');
  };

  const closeComplete = () => {
    setCompleting(null);
    setExamResult('');
    setTestResults([]);
    setFollowUpDate('');
    setFollowUpNote('');
    setFormError('');
  };

  const addTestRow = () => setTestResults(prev => [...prev, { testName: '', summary: '', resultUrl: '' }]);
  const removeTestRow = (idx: number) => setTestResults(prev => prev.filter((_, i) => i !== idx));
  const updateTestRow = (idx: number, field: keyof TestResultInput, value: string) =>
    setTestResults(prev => prev.map((t, i) => i === idx ? { ...t, [field]: value } : t));

  const submitComplete = async () => {
    if (!completing) return;
    if (!examResult.trim()) { setFormError('Vui lòng nhập kết quả khám.'); return; }
    const validTests = testResults.filter(t => t.testName.trim());
    setSaving(true);
    setFormError('');
    try {
      await adminApi.completeAppointment(completing.id, {
        examResult: examResult.trim(),
        testResults: validTests.map(t => ({
          testName: t.testName.trim(),
          summary: t.summary.trim() || undefined,
          resultUrl: t.resultUrl.trim() || undefined,
        })),
        followUpDate: followUpDate || undefined,
        followUpNote: followUpNote.trim() || undefined,
      });
      setAppointments(prev => prev.map(a =>
        a.id === completing.id ? { ...a, status: 'completed', examResult: examResult.trim() } : a
      ));
      closeComplete();
    } catch (err: any) {
      setFormError(err.message || 'Không thể lưu kết quả. Vui lòng thử lại.');
    } finally {
      setSaving(false);
    }
  };

  // ── Danh sách lịch hẹn theo ngày được chọn ─────────────────────────────────
  const dayAppts = appointments.filter(a => a.date === selectedDate);

  const filtered = dayAppts.filter(a => {
    const matchStatus = filter === 'all' || a.status === filter;
    const matchSearch = a.reason?.toLowerCase().includes(search.toLowerCase()) ||
      a.patientName?.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  // Khẩn cấp luôn lên đầu, không hiện STT; còn lại sắp xếp theo queueNumber tăng dần
  const sortedList = [...filtered].sort((a, b) => {
    if (a.isUrgent !== b.isUrgent) return a.isUrgent ? -1 : 1;
    return (a.queueNumber || 0) - (b.queueNumber || 0);
  });

  const counts = {
    all: dayAppts.length,
    pending: dayAppts.filter(a => a.status === 'pending').length,
    confirmed: dayAppts.filter(a => a.status === 'confirmed').length,
    completed: dayAppts.filter(a => a.status === 'completed').length,
  };

  // ── Thống kê theo khoảng ngày ───────────────────────────────────────────────
  const rangeAppts = appointments.filter(a => a.date >= statsFrom && a.date <= statsTo);
  const rangeStats = {
    total: rangeAppts.length,
    pending: rangeAppts.filter(a => a.status === 'pending').length,
    confirmed: rangeAppts.filter(a => a.status === 'confirmed').length,
    completed: rangeAppts.filter(a => a.status === 'completed').length,
    cancelled: rangeAppts.filter(a => a.status === 'cancelled').length,
    urgent: rangeAppts.filter(a => a.isUrgent).length,
  };

  // ── Queue view (gọi bệnh nhân) ─────────────────────────────────────────────
  const today = todayISO();
  const todayQueue = appointments
    .filter(a => a.date === today && a.status !== 'cancelled')
    .sort((a, b) => {
      if (a.isUrgent !== b.isUrgent) return a.isUrgent ? -1 : 1;
      return (a.queueNumber || 0) - (b.queueNumber || 0);
    });

  const waiting = todayQueue.filter(a => !calledIds.has(a.id) && a.status !== 'completed');
  const currentPatient = waiting[0] ?? null;
  const isQueueDone = todayQueue.length > 0 && waiting.length === 0;

  const announcePatient = async (patient: Appointment) => {
    const qn = patient.queueNumber;
    const numText = patient.isUrgent
      ? 'khẩn cấp'
      : `số ${typeof qn === 'number' ? toViWords(qn) : (qn ?? '')}`;
    const name = patient.patientName || 'bệnh nhân';
    const text = `Mời bệnh nhân ${numText}, ${name}, vào phòng khám`;
    const BASE = (import.meta as any).env?.VITE_API_URL || 'https://localhost:5443/api';

    setIsAnnouncing(true);
    try {
      const res = await fetch(`${BASE}/tts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      if (!res.ok) throw new Error('TTS error');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.onended = () => { setIsAnnouncing(false); URL.revokeObjectURL(url); };
      audio.onerror = () => { setIsAnnouncing(false); URL.revokeObjectURL(url); };
      audio.play().catch(() => setIsAnnouncing(false));
    } catch {
      setIsAnnouncing(false);
    }
  };

  // Fetch đánh giá khi chuyển sang tab reviews
  useEffect(() => {
    if (viewMode !== 'reviews') return;
    setReviewsLoading(true);
    ratingApi.getByDoctor(doctor.name)
      .then(setReviews)
      .catch(() => setReviews({ ratings: [], avg: 0, count: 0 }))
      .finally(() => setReviewsLoading(false));
  }, [viewMode, doctor.name]);

  const callNext = () => {
    if (!currentPatient) return;
    const nextPatient = waiting[1];
    setCalledIds(prev => new Set([...prev, currentPatient.id]));
    if (nextPatient) setTimeout(() => announcePatient(nextPatient), 200);
  };

  // Điều hướng ngày
  const prevDay = () => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() - 1);
    setSelectedDate(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
    setFilter('all');
  };
  const nextDay = () => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + 1);
    setSelectedDate(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
    setFilter('all');
  };

  return (
    <div className="space-y-5">
      {/* Mode toggle */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setViewMode('list')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
            viewMode === 'list' ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Users size={15} />Lịch hẹn theo ngày
        </button>
        <button
          onClick={() => setViewMode('queue')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
            viewMode === 'queue' ? 'bg-emerald-600 text-white shadow-md' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <ListOrdered size={15} />
          Gọi bệnh nhân hôm nay
          {waiting.length > 0 && (
            <span className={`px-1.5 py-0.5 rounded-full text-xs font-bold ${viewMode === 'queue' ? 'bg-white/20' : 'bg-emerald-100 text-emerald-700'}`}>
              {waiting.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setViewMode('stats')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
            viewMode === 'stats' ? 'bg-violet-600 text-white shadow-md' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <BarChart2 size={15} />Thống kê tổng quan
        </button>
        <button
          onClick={() => setViewMode('reviews')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
            viewMode === 'reviews' ? 'bg-amber-500 text-white shadow-md' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Star size={15} />Đánh giá của tôi
          {reviews && reviews.count > 0 && (
            <span className={`px-1.5 py-0.5 rounded-full text-xs font-bold ${viewMode === 'reviews' ? 'bg-white/20' : 'bg-amber-100 text-amber-700'}`}>
              {reviews.avg.toFixed(1)}★
            </span>
          )}
        </button>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* QUEUE VIEW */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {viewMode === 'queue' && (
        <div className="space-y-5">
          {todayQueue.length === 0 ? (
            <div className="bg-white rounded-2xl p-16 text-center shadow-sm border border-slate-100">
              <Calendar size={40} className="mx-auto mb-4 text-slate-300" />
              <p className="font-semibold text-slate-600">Hôm nay chưa có bệnh nhân nào</p>
              <p className="text-sm text-slate-400 mt-1">{formatDate(today)}</p>
            </div>
          ) : (
            <>
              {isQueueDone ? (
                <div className="bg-emerald-600 rounded-2xl p-8 text-center text-white">
                  <CheckCircle size={48} className="mx-auto mb-4 opacity-80" />
                  <p className="text-xl font-bold">Đã khám xong tất cả bệnh nhân hôm nay!</p>
                  <p className="text-emerald-100 text-sm mt-2">Tổng {todayQueue.length} bệnh nhân · {formatDate(today)}</p>
                </div>
              ) : currentPatient ? (
                <div className={`rounded-2xl p-6 text-white shadow-lg ${currentPatient.isUrgent ? 'bg-red-600' : 'bg-blue-600'}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider opacity-80 mb-2">
                        {currentPatient.isUrgent ? '🚨 Đang gọi — Khẩn cấp' : 'Đang gọi vào khám'}
                      </p>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-xl font-bold">
                          {currentPatient.isUrgent ? '!' : (currentPatient.queueNumber || '?')}
                        </span>
                        <div>
                          <p className="text-xl font-bold">{currentPatient.patientName || 'Bệnh nhân'}</p>
                          {currentPatient.phone && (
                            <p className="text-sm opacity-80 flex items-center gap-1 mt-0.5">
                              <Phone size={12} />{currentPatient.phone}
                            </p>
                          )}
                        </div>
                      </div>
                      <p className="text-sm opacity-90 bg-white/10 rounded-lg px-3 py-2">
                        Lý do: {currentPatient.reason}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2 flex-shrink-0">
                      <button
                        onClick={() => announcePatient(currentPatient)}
                        disabled={isAnnouncing}
                        className="flex items-center gap-1.5 px-4 py-2.5 bg-white text-emerald-700 rounded-xl text-sm font-bold hover:bg-emerald-50 disabled:opacity-60 transition-colors"
                      >
                        <Volume2 size={15} className={isAnnouncing ? 'animate-pulse' : ''} />
                        {isAnnouncing ? 'Đang gọi...' : 'Gọi'}
                      </button>
                      {currentPatient.status === 'confirmed' && (
                        <button
                          onClick={() => openComplete(currentPatient)}
                          className="flex items-center gap-1.5 px-4 py-2.5 bg-white/20 hover:bg-white/30 rounded-xl text-sm font-semibold transition-colors"
                        >
                          <CheckCircle size={15} />Hoàn thành khám
                        </button>
                      )}
                      <button
                        onClick={callNext}
                        className="flex items-center gap-1.5 px-4 py-2.5 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-semibold transition-colors"
                      >
                        Gọi tiếp <ChevronRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ) : null}

              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-4 border-b border-slate-100">
                  <p className="font-semibold text-slate-800 flex items-center gap-2">
                    <Bell size={15} className="text-slate-400" />
                    Hàng chờ hôm nay
                    <span className="text-sm font-normal text-slate-400">({todayQueue.length} bệnh nhân)</span>
                  </p>
                </div>
                <div className="divide-y divide-slate-100">
                  {todayQueue.map(a => {
                    const isCurrent = a.id === currentPatient?.id;
                    const isDone = calledIds.has(a.id) || a.status === 'completed';
                    return (
                      <div key={a.id} className={`px-5 py-4 flex items-center gap-4 transition-colors ${isCurrent ? 'bg-blue-50' : ''}`}>
                        <span className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                          a.status === 'completed' ? 'bg-emerald-100 text-emerald-600' :
                          isDone ? 'bg-slate-100 text-slate-400' :
                          isCurrent ? 'bg-blue-600 text-white' :
                          a.isUrgent ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {a.isUrgent ? '!' : (a.queueNumber || '?')}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className={`font-medium text-sm ${isDone ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                            {a.patientName || '—'}
                            {a.isUrgent && <span className="ml-1">🚨</span>}
                          </p>
                          <p className="text-xs text-slate-400">{a.time} · {a.reason}</p>
                        </div>
                        <span className={`text-xs font-semibold flex-shrink-0 ${
                          a.status === 'completed' ? 'text-emerald-600' :
                          isCurrent ? 'text-blue-600' :
                          isDone ? 'text-slate-400' : 'text-slate-500'
                        }`}>
                          {a.status === 'completed' ? '✓ Hoàn thành' : isCurrent ? '▶ Đang gọi' : isDone ? '✓ Đã gọi' : '○ Đợi'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* STATS VIEW */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {viewMode === 'stats' && (
        <div className="space-y-5">
          {/* Bộ lọc khoảng thời gian */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <p className="text-sm font-semibold text-slate-700 mb-3">Chọn khoảng thời gian</p>
            <div className="flex flex-col sm:flex-row gap-3 items-end">
              <div className="flex-1">
                <label className="text-xs text-slate-500 mb-1 block">Từ ngày</label>
                <input
                  type="date"
                  value={statsFrom}
                  onChange={e => setStatsFrom(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-violet-500"
                />
              </div>
              <div className="flex-1">
                <label className="text-xs text-slate-500 mb-1 block">Đến ngày</label>
                <input
                  type="date"
                  value={statsTo}
                  onChange={e => setStatsTo(e.target.value)}
                  min={statsFrom}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-violet-500"
                />
              </div>
              <button
                onClick={() => { setStatsFrom(todayISO()); setStatsTo(todayISO()); }}
                className="px-4 py-2 bg-slate-100 rounded-xl text-sm text-slate-600 hover:bg-slate-200 transition-colors whitespace-nowrap"
              >
                Hôm nay
              </button>
            </div>
          </div>

          {/* Thẻ thống kê */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { label: 'Tổng lịch hẹn', value: rangeStats.total, color: 'from-violet-500 to-violet-600', text: 'text-violet-100' },
              { label: 'Chờ xác nhận', value: rangeStats.pending, color: 'from-amber-400 to-amber-500', text: 'text-amber-100' },
              { label: 'Đã xác nhận', value: rangeStats.confirmed, color: 'from-blue-500 to-blue-600', text: 'text-blue-100' },
              { label: 'Hoàn thành', value: rangeStats.completed, color: 'from-emerald-500 to-emerald-600', text: 'text-emerald-100' },
              { label: 'Đã hủy', value: rangeStats.cancelled, color: 'from-red-400 to-red-500', text: 'text-red-100' },
              { label: 'Khẩn cấp', value: rangeStats.urgent, color: 'from-rose-500 to-rose-600', text: 'text-rose-100' },
            ].map(s => (
              <div key={s.label} className={`bg-gradient-to-br ${s.color} rounded-2xl p-5 text-white`}>
                <p className="text-3xl font-bold">{s.value}</p>
                <p className={`text-xs mt-1 ${s.text}`}>{s.label}</p>
              </div>
            ))}
          </div>

          {/* Tỉ lệ hoàn thành */}
          {rangeStats.total > 0 && (
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
              <p className="text-sm font-semibold text-slate-700 mb-3">Tỉ lệ hoàn thành</p>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all duration-700"
                  style={{ width: `${Math.round((rangeStats.completed / rangeStats.total) * 100)}%` }}
                />
              </div>
              <p className="text-sm text-slate-500 mt-2">
                {rangeStats.completed}/{rangeStats.total} lịch hẹn đã hoàn thành
                ({Math.round((rangeStats.completed / rangeStats.total) * 100)}%)
              </p>
            </div>
          )}

          {rangeStats.total === 0 && (
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-100 shadow-sm">
              <BarChart2 size={40} className="mx-auto mb-3 text-slate-300" />
              <p className="text-slate-500">Không có lịch hẹn nào trong khoảng thời gian này</p>
            </div>
          )}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* REVIEWS VIEW */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {viewMode === 'reviews' && (
        <div className="space-y-5">
          {reviewsLoading ? (
            <div className="text-center py-16 text-slate-400">Đang tải đánh giá...</div>
          ) : !reviews || reviews.count === 0 ? (
            <div className="bg-white rounded-2xl p-16 text-center border border-slate-100 shadow-sm">
              <Star size={40} className="mx-auto mb-3 text-slate-300" />
              <p className="text-slate-600 font-semibold">Chưa có đánh giá nào</p>
              <p className="text-slate-400 text-sm mt-1">Bệnh nhân có thể đánh giá sau khi hoàn thành lịch khám.</p>
            </div>
          ) : (
            <>
              {/* Tổng quan */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex items-center gap-8">
                <div className="text-center flex-shrink-0">
                  <p className="text-5xl font-bold text-slate-900">{reviews.avg.toFixed(1)}</p>
                  <div className="flex gap-0.5 justify-center mt-1">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} size={18}
                        className={Math.round(reviews.avg) >= s ? 'text-amber-400' : 'text-slate-200'}
                        fill={Math.round(reviews.avg) >= s ? 'currentColor' : 'none'} />
                    ))}
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{reviews.count} đánh giá</p>
                </div>
                <div className="flex-1 space-y-1.5">
                  {[5,4,3,2,1].map(s => {
                    const c = reviews.ratings.filter((r: any) => r.rating === s).length;
                    return (
                      <div key={s} className="flex items-center gap-2 text-sm">
                        <span className="w-3 text-slate-500 text-right">{s}</span>
                        <Star size={12} className="text-amber-400" fill="currentColor" />
                        <div className="flex-1 bg-slate-100 rounded-full h-2 overflow-hidden">
                          <div className="h-full bg-amber-400 rounded-full"
                            style={{ width: `${(c / reviews.count) * 100}%` }} />
                        </div>
                        <span className="text-slate-400 w-4 text-xs">{c}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Danh sách đánh giá */}
              <div className="space-y-3">
                {reviews.ratings.map((r: any) => (
                  <div key={r.id || r._id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-amber-100 rounded-full flex items-center justify-center font-bold text-amber-700 text-sm flex-shrink-0">
                          {(r.patientName || 'B').charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800 text-sm">{r.patientName || 'Bệnh nhân ẩn danh'}</p>
                          <div className="flex gap-0.5 mt-0.5">
                            {[1,2,3,4,5].map(s => (
                              <Star key={s} size={13}
                                className={r.rating >= s ? 'text-amber-400' : 'text-slate-200'}
                                fill={r.rating >= s ? 'currentColor' : 'none'} />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-slate-400 flex-shrink-0">
                        {r.createdAt ? formatDate(r.createdAt.slice(0, 10)) : ''}
                      </p>
                    </div>
                    {r.comment && (
                      <p className="text-slate-600 text-sm leading-relaxed mt-3 pl-12">{r.comment}</p>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* LIST VIEW */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {viewMode === 'list' && (
        <>
          {/* Chọn ngày */}
          <div className="bg-white rounded-2xl px-4 py-3 shadow-sm border border-slate-100 flex items-center gap-3">
            <button onClick={prevDay} className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
              <ChevronLeft size={18} className="text-slate-500" />
            </button>
            <div className="flex-1 flex items-center gap-3">
              <input
                type="date"
                value={selectedDate}
                onChange={e => { setSelectedDate(e.target.value); setFilter('all'); }}
                className="flex-1 px-3 py-1.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={() => { setSelectedDate(todayISO()); setFilter('all'); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  selectedDate === todayISO() ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Hôm nay
              </button>
            </div>
            <button onClick={nextDay} className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
              <ChevronRight size={18} className="text-slate-500" />
            </button>
          </div>

          {/* Stats của ngày được chọn */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { key: 'all', label: 'Tất cả', color: 'bg-slate-600' },
              { key: 'pending', label: 'Chờ xác nhận', color: 'bg-amber-500' },
              { key: 'confirmed', label: 'Đã xác nhận', color: 'bg-blue-600' },
              { key: 'completed', label: 'Hoàn thành', color: 'bg-emerald-600' },
            ].map(s => (
              <button key={s.key} onClick={() => setFilter(s.key)}
                className={`bg-white rounded-2xl p-4 text-left border-2 transition-all ${filter === s.key ? 'border-blue-500 shadow-md' : 'border-transparent'}`}>
                <p className="text-2xl font-bold text-slate-800">{counts[s.key as keyof typeof counts]}</p>
                <p className="text-xs text-slate-500 mt-1">{s.label}</p>
              </button>
            ))}
          </div>

          {/* Toolbar */}
          <div className="bg-white rounded-2xl p-4 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Tìm theo tên, lý do..."
                className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
            </div>
            <button onClick={load} className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-xl text-sm hover:bg-slate-200 transition-colors">
              <RefreshCw size={14} />Làm mới
            </button>
          </div>

          {/* List */}
          {loading ? (
            <div className="text-center py-16 text-slate-400">Đang tải lịch hẹn...</div>
          ) : sortedList.length === 0 ? (
            <div className="text-center py-16 text-slate-400">
              <Calendar size={40} className="mx-auto mb-3 opacity-30" />
              <p>Không có lịch hẹn nào vào ngày {formatDate(selectedDate)}</p>
            </div>
          ) : (
            <div className="space-y-3">
              {sortedList.map(appt => {
                const cfg = STATUS_CONFIG[appt.status] || STATUS_CONFIG.pending;
                const StatusIcon = cfg.icon;
                return (
                  <div key={appt.id} className={`bg-white rounded-2xl p-5 shadow-sm border ${appt.isUrgent ? 'border-red-200 bg-red-50/30' : 'border-slate-100'}`}>
                    <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          {/* Chỉ hiện STT cho lịch KHÔNG khẩn cấp */}
                          {!appt.isUrgent && (appt.queueNumber || 0) > 0 && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-600">
                              STT {appt.queueNumber}
                            </span>
                          )}
                          {appt.isUrgent && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">
                              🚨 Khẩn cấp
                            </span>
                          )}
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${cfg.color}`}>
                            <StatusIcon size={12} />{cfg.label}
                          </span>
                          <span className="text-xs text-slate-400">#{appt.id?.slice(-6)}</span>
                        </div>
                        {(appt.patientName || appt.phone) && (
                          <div className="flex items-center gap-4 text-sm text-slate-600 flex-wrap">
                            {appt.patientName && <span className="flex items-center gap-1"><User size={14} />{appt.patientName}</span>}
                            {appt.phone && <span className="flex items-center gap-1"><Phone size={14} />{appt.phone}</span>}
                          </div>
                        )}
                        <div className="flex items-center gap-4 text-sm text-slate-600 flex-wrap">
                          <span className="flex items-center gap-1"><Calendar size={14} />{formatDate(appt.date)}</span>
                          <span className="flex items-center gap-1"><Clock size={14} />{appt.time}</span>
                        </div>
                        <p className="text-sm text-slate-700">
                          <span className="font-medium">Lý do:</span> {appt.reason || '—'}
                        </p>
                        {appt.status === 'completed' && appt.examResult && (
                          <div className="mt-2 p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                            <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1 mb-1">
                              <FileText size={12} />Kết quả khám
                            </p>
                            <p className="text-sm text-slate-700 whitespace-pre-wrap">{appt.examResult}</p>
                          </div>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2 flex-wrap">
                        {appt.status === 'pending' && (
                          <>
                            <button onClick={() => updateStatus(appt.id, 'confirmed')}
                              disabled={updating === appt.id}
                              className="px-3 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors">
                              Xác nhận
                            </button>
                            <button onClick={() => updateStatus(appt.id, 'cancelled')}
                              disabled={updating === appt.id}
                              className="px-3 py-1.5 bg-red-50 text-red-600 text-xs font-semibold rounded-lg hover:bg-red-100 disabled:opacity-50 transition-colors">
                              Hủy
                            </button>
                          </>
                        )}
                        {appt.status === 'confirmed' && (
                          <button onClick={() => openComplete(appt)}
                            className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 text-white text-xs font-semibold rounded-lg hover:bg-emerald-700 transition-colors">
                            <CheckCircle size={14} />Hoàn thành lịch khám
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* Modal hoàn thành lịch khám */}
      {completing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <div>
                <h2 className="font-bold text-slate-800">Hoàn thành lịch khám</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {completing.patientName || 'Bệnh nhân'} · {formatDate(completing.date)} · {completing.time}
                </p>
              </div>
              <button onClick={closeComplete} className="p-2 hover:bg-slate-100 rounded-lg"><X size={18} /></button>
            </div>

            <div className="p-6 space-y-5 overflow-y-auto">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-xs font-semibold text-slate-500 mb-1">Lý do khám</p>
                <p className="text-sm text-slate-700">{completing.reason || '—'}</p>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
                  <FileText size={15} className="text-emerald-600" />Kết quả khám / Chẩn đoán *
                </label>
                <textarea value={examResult} onChange={e => setExamResult(e.target.value)}
                  rows={4} placeholder="Nhập chẩn đoán, kết luận, hướng điều trị, đơn thuốc..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500 resize-none" />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
                    <FlaskConical size={15} className="text-emerald-600" />Kết quả xét nghiệm (nếu có)
                  </label>
                  <button onClick={addTestRow}
                    className="flex items-center gap-1 px-2.5 py-1 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-lg hover:bg-emerald-100 transition-colors">
                    <Plus size={13} />Thêm xét nghiệm
                  </button>
                </div>
                {testResults.length === 0 ? (
                  <p className="text-xs text-slate-400 italic py-2">Chưa có kết quả xét nghiệm.</p>
                ) : (
                  <div className="space-y-3">
                    {testResults.map((t, idx) => (
                      <div key={idx} className="p-3 border border-slate-200 rounded-xl space-y-2 relative bg-slate-50/50">
                        <button onClick={() => removeTestRow(idx)}
                          className="absolute top-2 right-2 p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 size={14} />
                        </button>
                        <div>
                          <label className="text-xs font-semibold text-slate-600 mb-1 block">Tên xét nghiệm *</label>
                          <input value={t.testName} onChange={e => updateTestRow(idx, 'testName', e.target.value)}
                            placeholder="VD: Xét nghiệm máu tổng quát"
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500" />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-slate-600 mb-1 block">Kết quả / Tóm tắt</label>
                          <textarea value={t.summary} onChange={e => updateTestRow(idx, 'summary', e.target.value)}
                            rows={2} placeholder="Chỉ số, kết luận xét nghiệm..."
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 resize-none" />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-slate-600 mb-1 block">Link kết quả (URL, tùy chọn)</label>
                          <input value={t.resultUrl} onChange={e => updateTestRow(idx, 'resultUrl', e.target.value)}
                            placeholder="https://..."
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
                  <CalendarClock size={15} className="text-emerald-600" />Lịch tái khám (nếu cần)
                </label>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-600 mb-1 block">Ngày tái khám</label>
                    <input type="date" value={followUpDate} onChange={e => setFollowUpDate(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600 mb-1 block">Ghi chú tái khám</label>
                    <input value={followUpNote} onChange={e => setFollowUpNote(e.target.value)}
                      placeholder="VD: Tái khám sau 2 tuần..."
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500" />
                  </div>
                </div>
                {followUpNote.trim() && !followUpDate && (
                  <p className="text-xs text-amber-600 mt-1.5">Bạn đã nhập ghi chú nhưng chưa chọn ngày tái khám.</p>
                )}
              </div>

              {formError && <p className="text-sm text-red-600 font-medium">{formError}</p>}
            </div>

            <div className="flex gap-3 p-6 border-t border-slate-100">
              <button onClick={closeComplete}
                className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors">
                Hủy
              </button>
              <button onClick={submitComplete} disabled={saving || !examResult.trim()}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-semibold hover:bg-emerald-700 disabled:opacity-50 transition-colors">
                <Save size={16} />{saving ? 'Đang lưu...' : 'Hoàn thành & gửi kết quả'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { FileText, Calendar, Clock, FlaskConical, CalendarClock, ChevronDown, ChevronUp, RefreshCw, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { adminApi } from '../../services/adminApi';
import { Appointment } from '../../types';
import { formatDate } from '../../utils/date';

function shiftDate(dateStr: string, days: number): string {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export default function AdminResults() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState('');  // empty = all dates

  const load = () => {
    setLoading(true);
    adminApi.getAppointments()
      .then(all => {
        const withResults = all.filter(a =>
          a.status === 'completed' && (a.examResult || (a.testResults && a.testResults.length > 0))
        ).sort((a, b) => b.date.localeCompare(a.date));
        setAppointments(withResults);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const dateFiltered = selectedDate
    ? appointments.filter(a => a.date === selectedDate)
    : appointments;

  const filtered = dateFiltered.filter(a =>
    !search ||
    a.patientName?.toLowerCase().includes(search.toLowerCase()) ||
    a.doctorName?.toLowerCase().includes(search.toLowerCase()) ||
    a.phone?.includes(search)
  );

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-3 items-center">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Tìm theo tên bệnh nhân, bác sĩ, SĐT..."
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {selectedDate && (
            <button
              onClick={() => setSelectedDate(shiftDate(selectedDate, -1))}
              className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
            >
              <ChevronLeft size={15} />
            </button>
          )}
          <input
            type="date"
            value={selectedDate}
            onChange={e => setSelectedDate(e.target.value)}
            className="px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
          />
          {selectedDate && (
            <button
              onClick={() => setSelectedDate(shiftDate(selectedDate, 1))}
              className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
            >
              <ChevronRight size={15} />
            </button>
          )}
          {selectedDate && (
            <button
              onClick={() => setSelectedDate('')}
              className="px-3 py-2 text-sm text-slate-500 hover:text-slate-800 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
            >
              Tất cả
            </button>
          )}
          <button onClick={load} className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
            <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      <p className="text-xs text-slate-400 px-1">
        {filtered.length} kết quả khám
        {selectedDate ? ` ngày ${formatDate(selectedDate)}` : ' (tất cả các ngày)'}
      </p>

      {loading ? (
        <div className="text-center py-16 text-slate-400">Đang tải...</div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-16 text-center border border-slate-100 shadow-sm">
          <FileText size={40} className="mx-auto mb-3 text-slate-300" />
          <p className="text-slate-500">Chưa có kết quả khám nào.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(apt => {
            const open = expanded === apt.id;
            return (
              <div key={apt.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div
                  className="p-5 flex items-center gap-4 cursor-pointer hover:bg-slate-50 transition-colors"
                  onClick={() => setExpanded(open ? null : apt.id)}
                >
                  <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FileText size={20} className="text-emerald-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-bold text-slate-900">{apt.patientName || '—'}</p>
                      {apt.phone && <span className="text-xs text-slate-400">{apt.phone}</span>}
                    </div>
                    <div className="flex items-center gap-3 mt-1 text-sm text-slate-500 flex-wrap">
                      <span className="flex items-center gap-1"><Calendar size={13} />{formatDate(apt.date)}</span>
                      {apt.time && <span className="flex items-center gap-1"><Clock size={13} />{apt.time}</span>}
                      <span className="text-slate-600 font-medium">BS. {apt.doctorName}</span>
                      {apt.testResults && apt.testResults.length > 0 && (
                        <span className="flex items-center gap-1 text-sky-600"><FlaskConical size={13} />{apt.testResults.length} XN</span>
                      )}
                      {apt.followUpDate && (
                        <span className="flex items-center gap-1 text-amber-600"><CalendarClock size={13} />Tái khám {formatDate(apt.followUpDate)}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="px-2.5 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full">Đã khám</span>
                    {open ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
                  </div>
                </div>

                {open && (
                  <div className="px-5 pb-5 space-y-3 border-t border-slate-100 pt-4">
                    {apt.examResult && (
                      <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                        <p className="text-xs font-bold text-emerald-700 uppercase mb-2">Kết quả khám / Chẩn đoán</p>
                        <p className="text-slate-700 whitespace-pre-wrap text-sm">{apt.examResult}</p>
                      </div>
                    )}
                    {apt.testResults && apt.testResults.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-sky-700 uppercase">Xét nghiệm ({apt.testResults.length})</p>
                        {apt.testResults.map((t, i) => (
                          <div key={i} className="p-3 bg-sky-50 rounded-xl border border-sky-100 text-sm">
                            <p className="font-semibold text-slate-800">{t.testName}</p>
                            {t.summary && <p className="text-slate-600 mt-1 whitespace-pre-wrap">{t.summary}</p>}
                            {t.resultUrl && (
                              <a href={t.resultUrl} target="_blank" rel="noopener noreferrer"
                                className="inline-block mt-1 text-sky-600 hover:underline text-xs">{t.resultUrl}</a>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                    {apt.followUpDate && (
                      <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
                        <p className="text-xs font-bold text-amber-700 uppercase mb-1">Lịch tái khám</p>
                        <p className="font-semibold text-slate-800 text-sm">{formatDate(apt.followUpDate)}</p>
                        {apt.followUpNote && <p className="text-sm text-slate-600 mt-1">{apt.followUpNote}</p>}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

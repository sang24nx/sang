import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calendar, Menu, LogOut, ChevronRight, Stethoscope, Bell, X, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { adminApi } from '../../services/adminApi';
import { Appointment } from '../../types';
import { formatDate, todayISO } from '../../utils/date';

const navItems = [
  { path: '/doctor/appointments', label: 'Lịch hẹn của tôi', icon: Calendar },
];

interface Props {
  children: React.ReactNode;
  doctorName: string;
  onLogout: () => void;
}

interface Toast {
  id: number;
  title: string;
  msg: string;
  type: 'blue' | 'amber';
}

function getTomorrowISO(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export default function DoctorLayout({ children, doctorName, onLogout }: Props) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // ── Notification bell state ────────────────────────────────────────────────
  const [notifOpen, setNotifOpen] = useState(false);
  const [newAppts, setNewAppts] = useState<Appointment[]>([]);
  const [tomorrowAppts, setTomorrowAppts] = useState<Appointment[]>([]);
  const notifRef = useRef<HTMLDivElement>(null);
  const LAST_SEEN_KEY = `doctorLastSeen_${doctorName}`;

  // ── Toast state ─────────────────────────────────────────────────────────────
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastCounter = useRef(0);

  // Refs to avoid duplicate toasts
  const shownToastIds = useRef(new Set<string>());
  const shownTomorrowToast = useRef(false);
  const shownSameDayIds = useRef(new Set<string>());

  const pushToast = (title: string, msg: string, type: Toast['type']) => {
    const id = ++toastCounter.current;
    setToasts(p => [...p, { id, title, msg, type }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 6000);
  };

  const dismissToast = (id: number) => setToasts(p => p.filter(t => t.id !== id));

  const checkNotifs = async () => {
    try {
      const all = await adminApi.getAppointments();
      const mine = all.filter(a =>
        a.doctorName?.toLowerCase().includes(doctorName.toLowerCase())
      );

      const lastSeen = localStorage.getItem(LAST_SEEN_KEY) || new Date(0).toISOString();
      const todayStr = todayISO();
      // Chỉ thông báo lịch hẹn TƯƠNG LAI (không phải hôm nay)
      const fresh = mine.filter(a =>
        a.createdAt > lastSeen &&
        a.status !== 'cancelled' &&
        a.date >= todayStr
      );

      // Toast cho từng appointment mới chưa được show toast
      const newOnes = fresh.filter((a: Appointment) => !shownToastIds.current.has(a.id));
      if (newOnes.length === 1) {
        const a = newOnes[0];
        shownToastIds.current.add(a.id);
        pushToast(
          'Lịch hẹn mới',
          `${a.patientName || 'Bệnh nhân'} · ${formatDate(a.date)}${a.time ? ` lúc ${a.time}` : ''}${a.isUrgent ? ' 🚨' : ''}`,
          'blue'
        );
      } else if (newOnes.length > 1) {
        newOnes.forEach((a: Appointment) => shownToastIds.current.add(a.id));
        pushToast('Lịch hẹn mới', `Có ${newOnes.length} lịch hẹn mới chưa xem`, 'blue');
      }

      // Tomorrow's appointments
      const tomorrow = getTomorrowISO();
      const tmrw = mine.filter((a: Appointment) =>
        a.date === tomorrow && a.status !== 'cancelled' && a.status !== 'completed'
      );

      // Tomorrow reminder toast — once per session
      if (!shownTomorrowToast.current && tmrw.length > 0) {
        shownTomorrowToast.current = true;
        pushToast(
          'Nhắc nhở ngày mai',
          `Bạn có ${tmrw.length} lịch hẹn vào ${formatDate(tomorrow)}`,
          'amber'
        );
      }

      // Same-day "upcoming soon" reminders (within 60 minutes)
      const now = new Date();
      for (const appt of mine.filter((a: Appointment) =>
        a.date === todayStr && a.status !== 'cancelled' && a.status !== 'completed' && a.time
      )) {
        if (shownSameDayIds.current.has(appt.id)) continue;
        const [h, m] = (appt.time as string).split(':').map(Number);
        const apptTime = new Date();
        apptTime.setHours(h, m, 0, 0);
        const diffMin = (apptTime.getTime() - now.getTime()) / 60000;
        if (diffMin > 0 && diffMin <= 60) {
          shownSameDayIds.current.add(appt.id);
          pushToast(
            'Sắp đến lịch khám',
            `${appt.patientName || 'Bệnh nhân'} · ${appt.time} (còn ${Math.round(diffMin)} phút)`,
            'amber'
          );
        }
      }

      setNewAppts(fresh);
      setTomorrowAppts(tmrw);
    } catch { /* ignore */ }
  };

  useEffect(() => {
    checkNotifs();
    const timer = setInterval(checkNotifs, 30000);
    return () => clearInterval(timer);
  }, [doctorName]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const markAllRead = () => {
    localStorage.setItem(LAST_SEEN_KEY, new Date().toISOString());
    setNewAppts([]);
  };

  const notifCount = newAppts.length + (tomorrowAppts.length > 0 ? 1 : 0);

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:flex`}>
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
              <Stethoscope size={20} className="text-white" />
            </div>
            <div>
              <p className="font-bold text-sm">Cổng bác sĩ</p>
              <p className="text-xs text-slate-400 truncate max-w-[130px]">{doctorName}</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(item => {
            const Icon = item.icon;
            const active = location.pathname.startsWith(item.path);
            return (
              <Link key={item.path} to={item.path} onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${active ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:bg-white/10 hover:text-white'}`}>
                <Icon size={18} />
                {item.label}
                {active && <ChevronRight size={16} className="ml-auto" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-red-500/20 hover:text-red-400 transition-all text-sm">
            <LogOut size={18} />Đăng xuất
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center gap-4 sticky top-0 z-30">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-slate-100">
            <Menu size={20} />
          </button>
          <h1 className="font-bold text-slate-900">
            {navItems.find(n => location.pathname.startsWith(n.path))?.label || 'Cổng bác sĩ'}
          </h1>
          <div className="ml-auto flex items-center gap-3">
            {/* Notification bell */}
            <div ref={notifRef} className="relative">
              <button
                onClick={() => setNotifOpen(v => !v)}
                className="relative p-2 rounded-lg hover:bg-slate-100 transition-colors"
                title="Thông báo"
              >
                <Bell size={20} className={notifCount > 0 ? 'text-emerald-600' : 'text-slate-500'} />
                {notifCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                    {notifCount > 9 ? '9+' : notifCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 z-50 overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                    <p className="font-bold text-sm text-slate-800">Thông báo</p>
                    <button onClick={() => setNotifOpen(false)} className="p-1 hover:bg-slate-100 rounded-lg">
                      <X size={14} className="text-slate-500" />
                    </button>
                  </div>

                  {newAppts.length === 0 && tomorrowAppts.length === 0 ? (
                    <div className="px-4 py-10 text-center text-slate-400 text-sm">
                      Không có thông báo mới
                    </div>
                  ) : (
                    <div className="max-h-80 overflow-y-auto">
                      {newAppts.length > 0 && (
                        <div>
                          <div className="px-4 pt-3 pb-1.5 flex items-center justify-between">
                            <p className="text-xs font-bold text-blue-600 uppercase tracking-wide">
                              Lịch hẹn mới ({newAppts.length})
                            </p>
                            <button onClick={markAllRead} className="text-xs text-slate-400 hover:text-slate-600 transition-colors">
                              Đánh dấu đã đọc
                            </button>
                          </div>
                          {newAppts.slice(0, 5).map((a: Appointment) => (
                            <div key={a.id} className="px-4 py-3 hover:bg-slate-50 border-b border-slate-50 last:border-0">
                              <div className="flex items-start gap-3">
                                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                  <Calendar size={14} className="text-blue-600" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-semibold text-slate-800 truncate">
                                    {a.patientName || 'Bệnh nhân'}
                                    {a.isUrgent && <span className="ml-1 text-red-600">🚨</span>}
                                  </p>
                                  <p className="text-xs text-slate-500 mt-0.5">{formatDate(a.date)} · {a.time}</p>
                                  <p className="text-xs text-slate-400 truncate">{a.reason}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                          {newAppts.length > 5 && (
                            <p className="px-4 py-2 text-xs text-slate-400 text-center">+{newAppts.length - 5} lịch hẹn nữa</p>
                          )}
                        </div>
                      )}

                      {tomorrowAppts.length > 0 && (
                        <div>
                          <div className="px-4 pt-3 pb-1.5">
                            <p className="text-xs font-bold text-amber-600 uppercase tracking-wide">Nhắc nhở · Ngày mai</p>
                          </div>
                          <div className="px-4 py-3 bg-amber-50 mx-3 mb-3 rounded-xl border border-amber-100">
                            <div className="flex items-center gap-2">
                              <Clock size={16} className="text-amber-600 flex-shrink-0" />
                              <p className="text-sm font-semibold text-amber-800">
                                {tomorrowAppts.length} lịch hẹn vào {formatDate(getTomorrowISO())}
                              </p>
                            </div>
                            <p className="text-xs text-amber-600 mt-1 ml-6">Hãy chuẩn bị trước cho ngày mai.</p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-500">
              <div className="w-7 h-7 bg-emerald-100 rounded-full flex items-center justify-center">
                <Stethoscope size={14} className="text-emerald-600" />
              </div>
              <span className="hidden sm:block">{doctorName}</span>
            </div>
          </div>
        </header>
        <main className="flex-1 p-6 overflow-auto">{children}</main>
      </div>

      {/* ── Toast stack (top-right) ─────────────────────────────────────────── */}
      <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none" style={{ maxWidth: '320px' }}>
        <AnimatePresence>
          {toasts.map(t => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 60, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 60, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className={`pointer-events-auto flex items-start gap-3 px-4 py-3 rounded-2xl shadow-xl border text-sm ${
                t.type === 'blue'
                  ? 'bg-blue-600 text-white border-blue-500'
                  : 'bg-amber-500 text-white border-amber-400'
              }`}
            >
              <div className="flex-1 min-w-0">
                <p className="font-bold text-xs uppercase tracking-wide opacity-80 mb-0.5">{t.title}</p>
                <p className="text-sm leading-snug">{t.msg}</p>
              </div>
              <button onClick={() => dismissToast(t.id)} className="opacity-70 hover:opacity-100 transition-opacity flex-shrink-0 mt-0.5">
                <X size={16} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Calendar, Users, Stethoscope,
  Newspaper, FlaskConical, Menu, X, LogOut, ChevronRight,
  ShieldCheck, Eye, EyeOff
} from 'lucide-react';

const BASE = (import.meta as any).env?.VITE_API_URL || 'https://localhost:5443/api';

const navItems = [
  { path: '/admin', label: 'Tổng quan', icon: LayoutDashboard, exact: true },
  { path: '/admin/appointments', label: 'Lịch khám', icon: Calendar },
  { path: '/admin/doctors', label: 'Bác sĩ', icon: Users },
  { path: '/admin/specialties', label: 'Chuyên khoa', icon: Stethoscope },
  { path: '/admin/news', label: 'Tin tức', icon: Newspaper },
  { path: '/admin/results', label: 'Kết quả khám', icon: FlaskConical },
];

const ADMIN_REMEMBER_KEY = 'rememberedAdminLogin';

function AdminLoginGate({ onLogin }: { onLogin: () => void }) {
  const remembered = (() => {
    try { return JSON.parse(localStorage.getItem(ADMIN_REMEMBER_KEY) || 'null'); } catch { return null; }
  })();
  const [email, setEmail] = useState(remembered?.email || '');
  const [password, setPassword] = useState(remembered?.password || '');
  const [remember, setRemember] = useState<boolean>(!!remembered);
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const res = await fetch(`${BASE}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Sai thông tin đăng nhập');
      localStorage.setItem('adminAuth', '1');
      // Lưu / xóa tài khoản admin đã đăng nhập theo lựa chọn "Ghi nhớ"
      if (remember) {
        localStorage.setItem(ADMIN_REMEMBER_KEY, JSON.stringify({ email, password }));
      } else {
        localStorage.removeItem(ADMIN_REMEMBER_KEY);
      }
      onLogin();

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <ShieldCheck size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Quản trị viên</h1>
          <p className="text-slate-400 mt-1">Bệnh viện Đại học Y Hà Nội</p>
        </div>
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-600 mb-1 block">Email admin</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                placeholder="admin@hospital.com"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 mb-1 block">Mật khẩu</label>
              <div className="relative">
                <input type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required
                  placeholder="••••••••"
                  className="w-full px-4 py-3 pr-12 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
                <button type="button" onClick={() => setShowPw(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer select-none">
              <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
              Ghi nhớ đăng nhập
            </label>
            {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">{error}</div>}
            <button type="submit" disabled={loading}
              className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 disabled:opacity-60 transition-colors">
              {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
            </button>
          </form>
          <p className="text-center text-xs text-slate-400 mt-4">
            Tài khoản mặc định: admin@hospital.com / admin123
          </p>
        </div>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [authed, setAuthed] = useState(() =>
    localStorage.getItem('adminAuth') === '1' || sessionStorage.getItem('adminAuth') === '1'
  );

  const location = useLocation();

  if (!authed) return <AdminLoginGate onLogin={() => setAuthed(true)} />;

  const isActive = (item: typeof navItems[0]) =>
    item.exact ? location.pathname === item.path : location.pathname.startsWith(item.path);

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:flex`}>
        <div className="p-6 border-b border-white/10">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-sm">BV</div>
            <div>
              <p className="font-bold text-sm">Quản trị hệ thống</p>
              <p className="text-xs text-slate-400">Hospital Admin</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map(item => {
            const Icon = item.icon;
            const active = isActive(item);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${active ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-white/10 hover:text-white'}`}
              >
                <Icon size={18} />
                {item.label}
                {active && <ChevronRight size={16} className="ml-auto" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <Link to="/doctor" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-emerald-500/20 hover:text-emerald-400 transition-all text-sm font-medium">
            <Stethoscope size={18} />
            Cổng bác sĩ
          </Link>
          <button onClick={() => {
              localStorage.removeItem('adminAuth');
              sessionStorage.removeItem('adminAuth');
              setAuthed(false);
              window.location.href = '/'; // về thẳng trang chủ
            }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-red-500/20 hover:text-red-400 transition-all text-sm font-medium">
            <LogOut size={18} />
            Đăng xuất
          </button>

        </div>
      </aside>

      {/* Overlay mobile */}
      {sidebarOpen && <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center gap-4 sticky top-0 z-30">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-slate-100">
            <Menu size={20} />
          </button>
          <h1 className="font-bold text-slate-900">
            {navItems.find(n => isActive(n))?.label || 'Admin'}
          </h1>
        </header>
        <main className="flex-1 p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
}

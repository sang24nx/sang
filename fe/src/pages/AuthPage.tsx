import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Hospital, ArrowLeft } from 'lucide-react';
import { userApi } from '../services/api';

type Mode = 'login' | 'register';

interface Props { mode?: Mode; }

const REMEMBER_KEY = 'rememberedPatientLogin';

export default function AuthPage({ mode: initialMode = 'login' }: Props) {
  const [mode, setMode] = useState<Mode>(initialMode);
  // Khôi phục tài khoản đã lưu (nếu có)
  const remembered = (() => {
    try { return JSON.parse(localStorage.getItem(REMEMBER_KEY) || 'null'); } catch { return null; }
  })();
  const [form, setForm] = useState({
    name: '',
    email: remembered?.email || '',
    phone: '',
    password: remembered?.password || '',
  });
  const [remember, setRemember] = useState<boolean>(!!remembered);
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        const res = await userApi.login(form.email, form.password);
        localStorage.setItem('user', JSON.stringify(res.user));
        // Lưu / xóa tài khoản đã đăng nhập theo lựa chọn "Ghi nhớ"
        if (remember) {
          localStorage.setItem(REMEMBER_KEY, JSON.stringify({ email: form.email, password: form.password }));
        } else {
          localStorage.removeItem(REMEMBER_KEY);
        }
        navigate('/');
        window.location.reload();
      } else {
        await userApi.register(form);
        setMode('login');
        setError('');
        alert('Đăng ký thành công! Vui lòng đăng nhập.');
      }
    } catch (err: any) {
      setError(err.message || 'Có lỗi xảy ra');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back */}
        <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 mb-6 text-sm transition-colors">
          <ArrowLeft size={16} />Về trang chủ
        </Link>

        <div className="bg-white rounded-3xl shadow-xl p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <Hospital size={28} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">
              {mode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản'}
            </h1>
            <p className="text-slate-500 text-sm mt-1">Bệnh viện Đại học Y Hà Nội</p>
          </div>

          {/* Tab switch */}
          <div className="flex bg-slate-100 rounded-2xl p-1 mb-6">
            {(['login', 'register'] as Mode[]).map(m => (
              <button key={m} onClick={() => { setMode(m); setError(''); }}
                className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all ${mode === m ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}>
                {m === 'login' ? 'Đăng nhập' : 'Đăng ký'}
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="space-y-4">
            {mode === 'register' && (
              <>
                <div>
                  <label className="text-xs font-semibold text-slate-600 mb-1 block">Họ và tên *</label>
                  <input value={form.name} onChange={set('name')} required
                    placeholder="Nguyễn Văn A"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition-colors" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 mb-1 block">Số điện thoại *</label>
                  <input value={form.phone} onChange={set('phone')} required
                    placeholder="0901234567"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition-colors" />
                </div>
              </>
            )}
            <div>
              <label className="text-xs font-semibold text-slate-600 mb-1 block">Email *</label>
              <input type="email" value={form.email} onChange={set('email')} required
                placeholder="example@email.com"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition-colors" />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 mb-1 block">Mật khẩu *</label>
              <div className="relative">
                <input type={showPw ? 'text' : 'password'} value={form.password} onChange={set('password')} required
                  placeholder="••••••••"
                  className="w-full px-4 py-3 pr-12 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition-colors" />
                <button type="button" onClick={() => setShowPw(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {mode === 'login' && (
              <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer select-none">
                <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                Ghi nhớ đăng nhập
              </label>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
                {error}
              </div>
            )}

            <button type="submit" disabled={loading}
              className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 disabled:opacity-60 transition-colors">
              {loading ? 'Đang xử lý...' : mode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản'}
            </button>
          </form>

          {/* Doctor login link */}
          <div className="mt-6 pt-6 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400">
              Bạn là bác sĩ?{' '}
              <Link to="/doctor" className="text-emerald-600 font-semibold hover:underline">
                Đăng nhập cổng bác sĩ
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

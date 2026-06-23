import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Search, Calendar, LogIn, ShieldCheck, Stethoscope, ChevronDown, User, LogOut, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { appointmentApi } from '../services/api';
import type { Appointment } from '../types';

export default function Header({ onOpenBooking }: { onOpenBooking: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [loginMenuOpen, setLoginMenuOpen] = useState(false);
  const loginRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  // Lấy user từ localStorage
  const [currentUser, setCurrentUser] = useState<{ id: string; name: string; email: string; phone?: string } | null>(() => {
    try { return JSON.parse(localStorage.getItem('user') || 'null'); } catch { return null; }
  });

  // Notification state
  const [notifCount, setNotifCount] = useState(0);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifList, setNotifList] = useState<Pick<Appointment, 'id' | 'doctorName' | 'date'>[]>([]);
  const [followUpList, setFollowUpList] = useState<Pick<Appointment, 'id' | 'doctorName' | 'followUpDate'>[]>([]);
  const notifRef = useRef<HTMLDivElement>(null);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setCurrentUser(null);
    setLoginMenuOpen(false);
    setNotifCount(0);
    setNotifList([]);
    setNotifOpen(false);
    navigate('/');
  };

  useEffect(() => {
    setIsSearchOpen(false);
    setLoginMenuOpen(false);
    setNotifOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (loginRef.current && !loginRef.current.contains(e.target as Node)) {
        setLoginMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const getSeenKey = (uid: string) => `seenResults_${uid}`;
  const getSeenIds = (uid: string): string[] => {
    try { return JSON.parse(localStorage.getItem(getSeenKey(uid)) || '[]'); } catch { return []; }
  };

  const markAllRead = () => {
    if (!currentUser) return;
    const allIds = [
      ...notifList.map(a => a.id),
      ...followUpList.map(a => `fu_${a.id}`),
    ];
    const prev = getSeenIds(currentUser.id);
    localStorage.setItem(getSeenKey(currentUser.id), JSON.stringify([...new Set([...prev, ...allIds])]));
    setNotifList([]);
    setFollowUpList([]);
    setNotifCount(0);
    setNotifOpen(false);
  };

  // Poll kết quả khám mới + nhắc tái khám mỗi 30 giây khi người dùng đã đăng nhập
  useEffect(() => {
    if (!currentUser?.id) { setNotifCount(0); setNotifList([]); setFollowUpList([]); return; }
    const getTomorrow = () => {
      const d = new Date(); d.setDate(d.getDate() + 1);
      return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    };
    const check = async () => {
      try {
        const [newOnes, allAppts] = await Promise.all([
          appointmentApi.getNewResults(currentUser.id),
          appointmentApi.getByUser(currentUser.id),
        ]);
        const seenIds = getSeenIds(currentUser.id);
        const tomorrow = getTomorrow();
        const filtered = newOnes.filter((a: Appointment) => !seenIds.includes(a.id));
        const fuAppts = allAppts.filter((a: Appointment) =>
          a.followUpDate === tomorrow && !seenIds.includes(`fu_${a.id}`)
        );
        setNotifList(filtered.map((a: Appointment) => ({ id: a.id, doctorName: a.doctorName, date: a.date })));
        setFollowUpList(fuAppts.map((a: Appointment) => ({ id: a.id, doctorName: a.doctorName, followUpDate: a.followUpDate })));
        setNotifCount(filtered.length + fuAppts.length);
      } catch { /* ignore */ }
    };
    check();
    const timer = setInterval(check, 30000);
    return () => clearInterval(timer);
  }, [currentUser?.id]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Trang chủ', href: '/' },
    { name: 'Giới thiệu', href: '/about' },
    { name: 'Chuyên khoa', href: '/specialties' },
    { name: 'Bác sĩ', href: '/doctors' },
    { name: 'Tin tức', href: '/news' },
    { name: 'Kết quả', href: currentUser ? '/my-results' : '/results' },
    { name: 'Lịch hẹn', href: '/my-appointments' },
    { name: 'Liên hệ', href: '/contact' },
  ];

  const headerBg = isScrolled || !isHomePage ? 'bg-white shadow-md py-2' : 'bg-transparent py-4';
  const textColor = isScrolled || !isHomePage ? 'text-gray-700' : 'text-white';
  const logoTitleColor = isScrolled || !isHomePage ? 'text-blue-900' : 'text-white';
  const logoSubColor = isScrolled || !isHomePage ? 'text-blue-600' : 'text-blue-100';
  const iconColor = isScrolled || !isHomePage ? 'text-gray-600' : 'text-white';

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBg}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
              H
            </div>
            <div className="hidden md:block">
              <h1 className={`font-bold text-sm whitespace-nowrap leading-tight ${logoTitleColor}`}>
                BỆNH VIỆN ĐH Y HÀ NỘI
              </h1>
              <p className={`text-[10px] hidden xl:block ${logoSubColor}`}>
                HANOI MEDICAL UNIVERSITY HOSPITAL
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-5">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-xs xl:text-sm font-medium transition-colors hover:text-blue-500 relative whitespace-nowrap ${
                    isActive ? 'text-blue-600' : textColor
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div 
                      layoutId="activeNav"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSearchOpen(true)}
              className={`p-2 rounded-full transition-colors ${iconColor} hover:bg-gray-100`}
            >
              <Search size={20} />
            </button>

            {/* Notification Bell - chỉ hiện khi bệnh nhân đã đăng nhập */}
            {currentUser && (
              <div ref={notifRef} className="relative hidden sm:block">
                <button
                  onClick={() => setNotifOpen(v => !v)}
                  className={`relative p-2 rounded-full transition-colors ${iconColor} hover:bg-gray-100`}
                  title="Thông báo kết quả khám"
                >
                  <Bell size={20} />
                  {notifCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold px-0.5">
                      {notifCount > 9 ? '9+' : notifCount}
                    </span>
                  )}
                </button>

                <AnimatePresence>
                  {notifOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50"
                    >
                      <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-2">
                        <Bell size={16} className="text-blue-600" />
                        <p className="font-bold text-slate-800 text-sm">Thông báo</p>
                        {notifCount > 0 && (
                          <>
                            <span className="px-2 py-0.5 bg-red-100 text-red-600 text-xs font-bold rounded-full">
                              {notifCount} mới
                            </span>
                            <button
                              onClick={markAllRead}
                              className="ml-auto text-xs text-slate-400 hover:text-blue-600 transition-colors whitespace-nowrap"
                            >
                              Đánh dấu đã đọc
                            </button>
                          </>
                        )}
                      </div>
                      <div className="max-h-72 overflow-y-auto">
                        {notifList.length === 0 && followUpList.length === 0 ? (
                          <div className="p-8 text-center text-slate-400 text-sm">
                            Không có thông báo mới
                          </div>
                        ) : (
                          <>
                            {notifList.map(a => (
                              <button
                                key={a.id}
                                onClick={() => { navigate('/my-results'); setNotifOpen(false); }}
                                className="w-full p-4 hover:bg-blue-50 transition-colors text-left border-b border-slate-50 last:border-0"
                              >
                                <div className="flex items-start gap-3">
                                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <Bell size={14} className="text-blue-600" />
                                  </div>
                                  <div>
                                    <p className="text-sm font-semibold text-slate-800">Có kết quả khám mới!</p>
                                    <p className="text-xs text-slate-500 mt-0.5">BS. {a.doctorName} đã hoàn thành khám ngày {a.date}</p>
                                  </div>
                                </div>
                              </button>
                            ))}
                            {followUpList.map(a => (
                              <button
                                key={`fu-${a.id}`}
                                onClick={() => { navigate('/my-results'); setNotifOpen(false); }}
                                className="w-full p-4 hover:bg-amber-50 transition-colors text-left border-b border-slate-50 last:border-0"
                              >
                                <div className="flex items-start gap-3">
                                  <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <Bell size={14} className="text-amber-600" />
                                  </div>
                                  <div>
                                    <p className="text-sm font-semibold text-slate-800">Nhắc: Lịch tái khám ngày mai!</p>
                                    <p className="text-xs text-slate-500 mt-0.5">BS. {a.doctorName} — {a.followUpDate}</p>
                                  </div>
                                </div>
                              </button>
                            ))}
                          </>
                        )}
                      </div>
                      <div className="p-3 border-t border-slate-100">
                        <button
                          onClick={() => { navigate('/my-results'); setNotifOpen(false); }}
                          className="w-full py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors"
                        >
                          Xem kết quả khám
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* Login dropdown */}
            <div ref={loginRef} className="relative hidden sm:block">
              {currentUser ? (
                // Đã đăng nhập — hiện avatar + tên
                <button onClick={() => setLoginMenuOpen(v => !v)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium border transition-all ${
                    isScrolled || !isHomePage ? 'border-slate-200 text-slate-700 hover:bg-slate-50' : 'border-white/30 text-white hover:bg-white/10'
                  }`}>
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {currentUser.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="max-w-[100px] truncate">{currentUser.name}</span>
                  <ChevronDown size={14} className={`transition-transform ${loginMenuOpen ? 'rotate-180' : ''}`} />
                </button>
              ) : (
                // Chưa đăng nhập
                <button onClick={() => setLoginMenuOpen(v => !v)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium border transition-all ${
                    isScrolled || !isHomePage ? 'border-slate-200 text-slate-700 hover:bg-slate-50' : 'border-white/30 text-white hover:bg-white/10'
                  }`}>
                  <LogIn size={16} />
                  <span>Đăng nhập</span>
                  <ChevronDown size={14} className={`transition-transform ${loginMenuOpen ? 'rotate-180' : ''}`} />
                </button>
              )}

              <AnimatePresence>
                {loginMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50"
                  >
                    <div className="p-2">
                      {currentUser ? (
                        <>
                          <div className="px-4 py-3 border-b border-slate-100 mb-1">
                            <p className="text-sm font-semibold text-slate-800 truncate">{currentUser.name}</p>
                            <p className="text-xs text-slate-400 truncate">{currentUser.email}</p>
                          </div>
                          <button onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 transition-colors text-left group">
                            <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                              <LogOut size={16} className="text-red-500" />
                            </div>
                            <p className="text-sm font-semibold text-red-500">Đăng xuất</p>
                          </button>
                        </>
                      ) : (
                        <>
                          <button onClick={() => { setLoginMenuOpen(false); navigate('/login'); }}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-blue-50 transition-colors text-left group">
                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                              <User size={16} className="text-blue-600" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-slate-800">Bệnh nhân</p>
                              <p className="text-xs text-slate-400">Đăng nhập / Đăng ký</p>
                            </div>
                          </button>
                          <button onClick={() => { setLoginMenuOpen(false); navigate('/admin'); }}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-50 transition-colors text-left group">
                            <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                              <ShieldCheck size={16} className="text-slate-600" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-slate-800">Quản trị viên</p>
                              <p className="text-xs text-slate-400">Admin dashboard</p>
                            </div>
                          </button>
                          <button onClick={() => { setLoginMenuOpen(false); navigate('/doctor'); }}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-emerald-50 transition-colors text-left group">
                            <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                              <Stethoscope size={16} className="text-emerald-600" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-slate-800">Bác sĩ</p>
                              <p className="text-xs text-slate-400">Cổng bác sĩ</p>
                            </div>
                          </button>
                        </>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={onOpenBooking}
              className="hidden sm:flex items-center gap-1.5 bg-blue-600 text-white px-3 py-2 rounded-full text-xs xl:text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 whitespace-nowrap"
            >
              <Calendar size={16} />
              <span>Đặt lịch</span>
            </button>
            <button 
              className="lg:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} className={isScrolled || !isHomePage ? 'text-gray-900' : 'text-white'} /> : <Menu size={24} className={isScrolled || !isHomePage ? 'text-gray-900' : 'text-white'} />}
            </button>
          </div>
        </div>
      </div>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-slate-900/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button 
              onClick={() => setIsSearchOpen(false)}
              className="absolute top-8 right-8 text-white/60 hover:text-white transition-colors"
            >
              <X size={32} />
            </button>
            <div className="w-full max-w-2xl">
              <div className="relative">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={24} />
                <input 
                  autoFocus
                  type="text" 
                  placeholder="Tìm kiếm bác sĩ, chuyên khoa, tin tức..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && searchQuery.trim()) {
                      // Redirect to a search results page or just alert for now
                      alert(`Đang tìm kiếm: ${searchQuery}`);
                      setIsSearchOpen(false);
                    }
                  }}
                  className="w-full pl-16 pr-6 py-6 bg-white rounded-2xl text-xl text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/20 shadow-2xl"
                />
              </div>
              <p className="mt-4 text-slate-400 text-center">Nhấn Enter để tìm kiếm</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 px-3 space-y-2">
                <button 
                  onClick={() => { setIsMobileMenuOpen(false); navigate('/admin'); }}
                  className="w-full flex items-center gap-2 border border-slate-200 text-slate-700 px-4 py-3 rounded-xl font-semibold text-sm"
                >
                  <ShieldCheck size={18} className="text-blue-600" />Admin
                </button>
                <button 
                  onClick={() => { setIsMobileMenuOpen(false); navigate('/doctor'); }}
                  className="w-full flex items-center gap-2 border border-slate-200 text-slate-700 px-4 py-3 rounded-xl font-semibold text-sm"
                >
                  <Stethoscope size={18} className="text-emerald-600" />Cổng bác sĩ
                </button>
                {currentUser ? (
                  <button onClick={() => { setIsMobileMenuOpen(false); handleLogout(); }}
                    className="w-full flex items-center gap-2 border border-red-200 text-red-500 px-4 py-3 rounded-xl font-semibold text-sm">
                    <LogOut size={18} />Đăng xuất ({currentUser.name})
                  </button>
                ) : (
                  <button onClick={() => { setIsMobileMenuOpen(false); navigate('/login'); }}
                    className="w-full flex items-center gap-2 border border-blue-200 text-blue-600 px-4 py-3 rounded-xl font-semibold text-sm">
                    <LogIn size={18} />Đăng nhập / Đăng ký
                  </button>
                )}
                <button 
                  onClick={() => { setIsMobileMenuOpen(false); onOpenBooking(); }}
                  className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-xl font-semibold"
                >
                  <Calendar size={20} />
                  <span>Đặt lịch khám ngay</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

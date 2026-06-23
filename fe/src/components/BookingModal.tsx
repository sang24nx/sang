import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, CheckCircle2, User } from 'lucide-react';
import { appointmentApi } from '../services/api';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  doctorName?: string;
}

export default function BookingModal({ isOpen, onClose, doctorName }: BookingModalProps) {
  const [step, setStep] = React.useState(1);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [formData, setFormData] = React.useState({
    name: '', phone: '', date: '', time: '', reason: ''
  });
  const [isProfileFilled, setIsProfileFilled] = React.useState(false);

  // Khi modal mở, tự động điền thông tin từ hồ sơ nếu đã đăng nhập
  React.useEffect(() => {
    if (!isOpen) return;
    try {
      const u = JSON.parse(localStorage.getItem('user') || 'null');
      if (u?.name && u?.phone) {
        setFormData((prev: typeof formData) => ({ ...prev, name: u.name, phone: u.phone }));
        setIsProfileFilled(true);
      } else {
        setIsProfileFilled(false);
      }
    } catch {
      setIsProfileFilled(false);
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      // Lấy id người dùng đang đăng nhập (nếu có) để lịch & thông báo gắn đúng tài khoản
      let userId = 'guest';
      try {
        const u = JSON.parse(localStorage.getItem('user') || 'null');
        if (u?.id) userId = u.id;
      } catch { /* ignore */ }

      await appointmentApi.create({
        userId,
        doctorName: doctorName || 'Bác sĩ trực',
        date: formData.date,
        time: formData.time,

        reason: formData.reason,
        patientName: formData.name,
        phone: formData.phone,
      });

      setStep(2);
    } catch (err: any) {
      setError(err.message || 'Đặt lịch thất bại, vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setStep(1);
    setError('');
    setFormData({ name: '', phone: '', date: '', time: '', reason: '' });
    setIsProfileFilled(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={handleClose} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
          <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-blue-600 text-white">
              <h2 className="text-xl font-bold">Đặt lịch khám trực tuyến</h2>
              <button onClick={handleClose} className="p-2 hover:bg-white/10 rounded-full transition-colors"><X size={24} /></button>
            </div>

            <div className="p-8">
              {step === 1 ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {doctorName && (
                    <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 flex items-center gap-3">
                      <User className="text-blue-600" size={20} />
                      <p className="text-blue-900 font-medium">Bác sĩ: <span className="font-bold">{doctorName}</span></p>
                    </div>
                  )}

                  {isProfileFilled && (
                    <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-100 rounded-xl">
                      <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0" />
                      <p className="text-sm text-emerald-700 font-medium">Thông tin được lấy từ hồ sơ tài khoản của bạn</p>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Họ và tên</label>
                      <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 transition-all" placeholder="Nguyễn Văn A" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Số điện thoại</label>
                      <input required type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 transition-all" placeholder="09xx xxx xxx" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Ngày khám</label>
                      <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input required type="date" className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 transition-all" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Giờ khám</label>
                      <div className="relative">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <select required className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 transition-all bg-white" value={formData.time} onChange={(e) => setFormData({ ...formData, time: e.target.value })}>
                          <option value="">Chọn giờ</option>
                          <option value="08:00">08:00</option>
                          <option value="09:00">09:00</option>
                          <option value="10:00">10:00</option>
                          <option value="14:00">14:00</option>
                          <option value="15:00">15:00</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Lý do khám</label>
                    <textarea rows={3} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 transition-all resize-none" placeholder="Mô tả ngắn gọn tình trạng sức khỏe..." value={formData.reason} onChange={(e) => setFormData({ ...formData, reason: e.target.value })}></textarea>
                  </div>

                  {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

                  <button type="submit" disabled={loading} className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 disabled:opacity-60">
                    {loading ? 'Đang xử lý...' : 'Xác nhận đặt lịch'}
                  </button>
                </form>
              ) : (
                <div className="text-center py-8">
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Đặt lịch thành công!</h3>
                  <p className="text-slate-600 mb-8">
                    Cảm ơn <span className="font-bold">{formData.name}</span>. Yêu cầu của bạn đã được ghi nhận. Nhân viên y tế sẽ liên hệ lại sớm nhất.
                  </p>
                  <button onClick={handleClose} className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all">
                    Đóng cửa sổ
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

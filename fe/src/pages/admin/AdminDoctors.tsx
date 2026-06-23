import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Star, X } from 'lucide-react';
import { adminApi } from '../../services/adminApi';
import { Doctor, Specialty } from '../../types';
import { specialtyApi } from '../../services/api';

const EMPTY: Omit<Doctor, 'id'> = {
  name: '', title: '', specialtyId: '', specialtyName: '',
  image: '', rating: 5, experience: '', education: [], bio: '',
  email: '', password: ''
};

export default function AdminDoctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [specialties, setSpecialties] = useState<Specialty[]>([]);
  const [modal, setModal] = useState<{ open: boolean; editing: Doctor | null }>({ open: false, editing: null });
  const [form, setForm] = useState<Omit<Doctor, 'id'>>(EMPTY);
  const [eduInput, setEduInput] = useState('');

  useEffect(() => {
    adminApi.getDoctors().then(setDoctors).catch(console.error);
    specialtyApi.getAll().then(setSpecialties).catch(console.error);
  }, []);

  const openCreate = () => { setForm(EMPTY); setEduInput(''); setModal({ open: true, editing: null }); };
  const openEdit = (d: Doctor) => {
    const { id, ...rest } = d;
    setForm(rest); setEduInput(''); setModal({ open: true, editing: d });
  };

  const handleSpecialtyChange = (id: string) => {
    const spec = specialties.find(s => s.id === id);
    setForm(f => ({ ...f, specialtyId: id, specialtyName: spec?.name || '' }));
  };

  const handleSave = async () => {
    if (modal.editing) {
      const updated = await adminApi.updateDoctor(modal.editing.id, form);
      setDoctors(prev => prev.map(d => d.id === modal.editing!.id ? updated : d));
    } else {
      const created = await adminApi.createDoctor(form);
      setDoctors(prev => [...prev, created]);
    }
    setModal({ open: false, editing: null });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Xóa bác sĩ này?')) return;
    await adminApi.deleteDoctor(id);
    setDoctors(prev => prev.filter(d => d.id !== id));
  };

  const addEdu = () => {
    if (!eduInput.trim()) return;
    setForm(f => ({ ...f, education: [...f.education, eduInput.trim()] }));
    setEduInput('');
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl font-medium text-sm hover:bg-blue-700 transition-all">
          <Plus size={16} /> Thêm bác sĩ
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Bác sĩ</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Chuyên khoa</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Kinh nghiệm</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Đánh giá</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {doctors.map(d => (
              <tr key={d.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={d.image} alt={d.name} className="w-10 h-10 rounded-xl object-cover" referrerPolicy="no-referrer" />
                    <div>
                      <p className="font-medium text-slate-900">{d.name}</p>
                      <p className="text-xs text-slate-400">{d.title}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600">{d.specialtyName}</td>
                <td className="px-6 py-4 text-slate-600">{d.experience}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star size={14} fill="currentColor" />
                    <span className="font-bold text-slate-700">{d.rating}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 justify-end">
                    <button onClick={() => openEdit(d)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Pencil size={15} /></button>
                    <button onClick={() => handleDelete(d.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-slate-900">{modal.editing ? 'Sửa bác sĩ' : 'Thêm bác sĩ'}</h3>
              <button onClick={() => setModal({ open: false, editing: null })}><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              {[
                { label: 'Họ tên', key: 'name' }, { label: 'Chức danh', key: 'title' },
                { label: 'Ảnh (URL)', key: 'image' }, { label: 'Kinh nghiệm', key: 'experience' },
              ].map(({ label, key }) => (
                <div key={key}>
                  <label className="text-xs font-bold text-slate-600 mb-1 block">{label}</label>
                  <input className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
                    value={(form as any)[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
                </div>
              ))}
              <div>
                <label className="text-xs font-bold text-slate-600 mb-1 block">Chuyên khoa</label>
                <select className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 bg-white"
                  value={form.specialtyId} onChange={e => handleSpecialtyChange(e.target.value)}>
                  <option value="">-- Chọn chuyên khoa --</option>
                  {specialties.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600 mb-1 block">Đánh giá (1-5)</label>
                <input type="number" min={1} max={5} step={0.1} className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
                  value={form.rating} onChange={e => setForm(f => ({ ...f, rating: parseFloat(e.target.value) }))} />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600 mb-1 block">Tiểu sử</label>
                <textarea rows={3} className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 resize-none"
                  value={form.bio} onChange={e => setForm(f => ({ ...f, bio: e.target.value }))} />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600 mb-1 block">Học vấn</label>
                <div className="flex gap-2 mb-2">
                  <input className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
                    value={eduInput} onChange={e => setEduInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addEdu())}
                    placeholder="Nhập rồi nhấn Enter hoặc Thêm" />
                  <button onClick={addEdu} className="px-3 py-2 bg-slate-100 rounded-xl text-sm font-medium hover:bg-slate-200">Thêm</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {form.education.map((e, i) => (
                    <span key={i} className="flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-xs">
                      {e}
                      <button onClick={() => setForm(f => ({ ...f, education: f.education.filter((_, j) => j !== i) }))}><X size={12} /></button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Tài khoản đăng nhập */}
              <div className="pt-2 border-t border-slate-100">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">🔐 Tài khoản đăng nhập</p>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-bold text-slate-600 mb-1 block">Email đăng nhập</label>
                    <input type="email" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
                      value={form.email || ''} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      placeholder="bacsi@hospital.com" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-600 mb-1 block">
                      Mật khẩu {modal.editing ? '(để trống nếu không đổi)' : '*'}
                    </label>
                    <input type="password" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
                      value={form.password || ''} onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                      placeholder="••••••••" />
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-slate-100 flex justify-end gap-3">
              <button onClick={() => setModal({ open: false, editing: null })} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl text-sm font-medium">Hủy</button>
              <button onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700">Lưu</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

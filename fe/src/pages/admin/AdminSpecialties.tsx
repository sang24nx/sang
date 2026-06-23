import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { adminApi } from '../../services/adminApi';
import { Specialty } from '../../types';

const EMPTY: Omit<Specialty, 'id'> = {
  name: '', icon: 'Stethoscope', description: '', detailedDescription: '', services: []
};

export default function AdminSpecialties() {
  const [specialties, setSpecialties] = useState<Specialty[]>([]);
  const [modal, setModal] = useState<{ open: boolean; editing: Specialty | null }>({ open: false, editing: null });
  const [form, setForm] = useState<Omit<Specialty, 'id'>>(EMPTY);
  const [svcInput, setSvcInput] = useState('');

  useEffect(() => { adminApi.getSpecialties().then(setSpecialties).catch(console.error); }, []);

  const openCreate = () => { setForm(EMPTY); setSvcInput(''); setModal({ open: true, editing: null }); };
  const openEdit = (s: Specialty) => { const { id, ...rest } = s; setForm(rest); setSvcInput(''); setModal({ open: true, editing: s }); };

  const handleSave = async () => {
    if (modal.editing) {
      const updated = await adminApi.updateSpecialty(modal.editing.id, form);
      setSpecialties(prev => prev.map(s => s.id === modal.editing!.id ? updated : s));
    } else {
      const created = await adminApi.createSpecialty(form);
      setSpecialties(prev => [...prev, created]);
    }
    setModal({ open: false, editing: null });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Xóa chuyên khoa này?')) return;
    await adminApi.deleteSpecialty(id);
    setSpecialties(prev => prev.filter(s => s.id !== id));
  };

  const addService = () => {
    if (!svcInput.trim()) return;
    setForm(f => ({ ...f, services: [...f.services, { name: svcInput.trim() }] }));
    setSvcInput('');
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl font-medium text-sm hover:bg-blue-700 transition-all">
          <Plus size={16} /> Thêm chuyên khoa
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {specialties.map(s => (
          <div key={s.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-bold text-slate-900">{s.name}</h3>
              <div className="flex gap-1">
                <button onClick={() => openEdit(s)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"><Pencil size={14} /></button>
                <button onClick={() => handleDelete(s.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={14} /></button>
              </div>
            </div>
            <p className="text-slate-500 text-sm mb-3 line-clamp-2">{s.description}</p>
            <div className="flex flex-wrap gap-1">
              {s.services.slice(0, 3).map((sv, i) => (
                <span key={i} className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-xs">{sv.name}</span>
              ))}
              {s.services.length > 3 && <span className="px-2 py-0.5 bg-slate-100 text-slate-400 rounded text-xs">+{s.services.length - 3}</span>}
            </div>
          </div>
        ))}
      </div>

      {modal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-slate-900">{modal.editing ? 'Sửa chuyên khoa' : 'Thêm chuyên khoa'}</h3>
              <button onClick={() => setModal({ open: false, editing: null })}><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              {[
                { label: 'Tên chuyên khoa', key: 'name' },
                { label: 'Icon (lucide name)', key: 'icon' },
                { label: 'Mô tả ngắn', key: 'description' },
                { label: 'Mô tả chi tiết', key: 'detailedDescription' },
              ].map(({ label, key }) => (
                <div key={key}>
                  <label className="text-xs font-bold text-slate-600 mb-1 block">{label}</label>
                  <input className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
                    value={(form as any)[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
                </div>
              ))}
              <div>
                <label className="text-xs font-bold text-slate-600 mb-1 block">Dịch vụ</label>
                <div className="flex gap-2 mb-2">
                  <input className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
                    value={svcInput} onChange={e => setSvcInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addService())}
                    placeholder="Tên dịch vụ rồi nhấn Enter" />
                  <button onClick={addService} className="px-3 py-2 bg-slate-100 rounded-xl text-sm font-medium hover:bg-slate-200">Thêm</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {form.services.map((sv, i) => (
                    <span key={i} className="flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-xs">
                      {sv.name}
                      <button onClick={() => setForm(f => ({ ...f, services: f.services.filter((_, j) => j !== i) }))}><X size={12} /></button>
                    </span>
                  ))}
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

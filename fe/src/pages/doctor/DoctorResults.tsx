import React, { useEffect, useState } from 'react';
import { FlaskConical, Plus, Pencil, Trash2, X, Save, Search } from 'lucide-react';
import { adminApi } from '../../services/adminApi';
import { MedicalResult, Doctor } from '../../types';

const EMPTY: Omit<MedicalResult, 'id'> = {
  patientName: '', phone: '', testName: '', date: '', status: 'pending', summary: '', resultUrl: ''
};

const STATUS_OPTS = [
  { value: 'pending', label: 'Chờ kết quả' },
  { value: 'ready', label: 'Có kết quả' },
  { value: 'reviewed', label: 'Đã xem xét' },
];

export default function DoctorResults({ doctor }: { doctor: Doctor }) {
  const [results, setResults] = useState<MedicalResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<MedicalResult | null>(null);
  const [form, setForm] = useState<Omit<MedicalResult, 'id'>>(EMPTY);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    adminApi.getMedicalResults().then(setResults).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); setForm(EMPTY); setShowForm(true); };
  const openEdit = (r: MedicalResult) => {
    setEditing(r);
    setForm({ patientName: r.patientName, phone: r.phone, testName: r.testName, date: r.date, status: r.status, summary: r.summary, resultUrl: r.resultUrl || '' });
    setShowForm(true);
  };

  const save = async () => {
    setSaving(true);
    try {
      if (editing) {
        const updated = await adminApi.updateMedicalResult(editing.id, form);
        setResults(prev => prev.map(r => r.id === editing.id ? updated : r));
      } else {
        const created = await adminApi.createMedicalResult(form);
        setResults(prev => [created, ...prev]);
      }
      setShowForm(false);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id: string) => {
    if (!confirm('Xóa kết quả này?')) return;
    await adminApi.deleteMedicalResult(id);
    setResults(prev => prev.filter(r => r.id !== id));
  };

  const filtered = results.filter(r =>
    r.patientName.toLowerCase().includes(search.toLowerCase()) ||
    r.phone.includes(search) ||
    r.testName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="bg-white rounded-2xl p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Tìm theo tên, SĐT, tên xét nghiệm..."
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500" />
        </div>
        <button onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-colors">
          <Plus size={16} />Thêm kết quả
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="text-center py-16 text-slate-400">Đang tải...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-slate-400">
            <FlaskConical size={40} className="mx-auto mb-3 opacity-30" />
            <p>Chưa có kết quả xét nghiệm</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  {['Bệnh nhân', 'SĐT', 'Xét nghiệm', 'Ngày', 'Trạng thái', 'Tóm tắt', ''].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map(r => (
                  <tr key={r.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-slate-800">{r.patientName}</td>
                    <td className="px-4 py-3 text-slate-600">{r.phone}</td>
                    <td className="px-4 py-3 text-slate-700">{r.testName}</td>
                    <td className="px-4 py-3 text-slate-500">{r.date}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        r.status === 'ready' ? 'bg-emerald-100 text-emerald-700' :
                        r.status === 'reviewed' ? 'bg-blue-100 text-blue-700' :
                        'bg-amber-100 text-amber-700'
                      }`}>
                        {STATUS_OPTS.find(s => s.value === r.status)?.label || r.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-500 max-w-[200px] truncate">{r.summary}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => openEdit(r)} className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <Pencil size={14} />
                        </button>
                        <button onClick={() => remove(r.id)} className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Form modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h2 className="font-bold text-slate-800">{editing ? 'Cập nhật kết quả' : 'Thêm kết quả XN'}</h2>
              <button onClick={() => setShowForm(false)} className="p-2 hover:bg-slate-100 rounded-lg"><X size={18} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-600 mb-1 block">Tên bệnh nhân *</label>
                  <input value={form.patientName} onChange={e => setForm(f => ({ ...f, patientName: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 mb-1 block">Số điện thoại *</label>
                  <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-600 mb-1 block">Tên xét nghiệm *</label>
                  <input value={form.testName} onChange={e => setForm(f => ({ ...f, testName: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 mb-1 block">Ngày *</label>
                  <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500" />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 mb-1 block">Trạng thái</label>
                <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as any }))}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500">
                  {STATUS_OPTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 mb-1 block">Tóm tắt kết quả</label>
                <textarea value={form.summary} onChange={e => setForm(f => ({ ...f, summary: e.target.value }))}
                  rows={3} className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500 resize-none" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 mb-1 block">Link kết quả (URL)</label>
                <input value={form.resultUrl} onChange={e => setForm(f => ({ ...f, resultUrl: e.target.value }))}
                  placeholder="https://..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500" />
              </div>
            </div>
            <div className="flex gap-3 p-6 border-t border-slate-100">
              <button onClick={() => setShowForm(false)} className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors">
                Hủy
              </button>
              <button onClick={save} disabled={saving || !form.patientName || !form.phone || !form.testName}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-semibold hover:bg-emerald-700 disabled:opacity-50 transition-colors">
                <Save size={16} />{saving ? 'Đang lưu...' : 'Lưu'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

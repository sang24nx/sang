import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { adminApi } from '../../services/adminApi';
import { NewsItem } from '../../types';

const EMPTY: Omit<NewsItem, 'id'> = {
  title: '', date: '', excerpt: '', content: '',
  image: '', category: '', author: ''
};

export default function AdminNews() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [modal, setModal] = useState<{ open: boolean; editing: NewsItem | null }>({ open: false, editing: null });
  const [form, setForm] = useState<Omit<NewsItem, 'id'>>(EMPTY);

  useEffect(() => { adminApi.getNews().then(setNews).catch(console.error); }, []);

  const openCreate = () => { setForm(EMPTY); setModal({ open: true, editing: null }); };
  const openEdit = (n: NewsItem) => { const { id, ...rest } = n; setForm(rest); setModal({ open: true, editing: n }); };

  const handleSave = async () => {
    if (modal.editing) {
      const updated = await adminApi.updateNews(modal.editing.id, form);
      setNews(prev => prev.map(n => n.id === modal.editing!.id ? updated : n));
    } else {
      const created = await adminApi.createNews(form);
      setNews(prev => [...prev, created]);
    }
    setModal({ open: false, editing: null });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Xóa tin tức này?')) return;
    await adminApi.deleteNews(id);
    setNews(prev => prev.filter(n => n.id !== id));
  };

  const field = (label: string, key: keyof Omit<NewsItem, 'id'>, multiline = false) => (
    <div key={key}>
      <label className="text-xs font-bold text-slate-600 mb-1 block">{label}</label>
      {multiline
        ? <textarea rows={4} className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 resize-none"
            value={form[key] as string} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
        : <input className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
            value={form[key] as string} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
      }
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl font-medium text-sm hover:bg-blue-700 transition-all">
          <Plus size={16} /> Thêm tin tức
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Tiêu đề</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Danh mục</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Tác giả</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Ngày</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {news.map(n => (
              <tr key={n.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={n.image} alt={n.title} className="w-12 h-8 rounded-lg object-cover flex-shrink-0" referrerPolicy="no-referrer" />
                    <p className="font-medium text-slate-900 line-clamp-1">{n.title}</p>
                  </div>
                </td>
                <td className="px-6 py-4"><span className="px-2 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold">{n.category}</span></td>
                <td className="px-6 py-4 text-slate-600">{n.author}</td>
                <td className="px-6 py-4 text-slate-500">{n.date}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 justify-end">
                    <button onClick={() => openEdit(n)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"><Pencil size={15} /></button>
                    <button onClick={() => handleDelete(n.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-slate-900">{modal.editing ? 'Sửa tin tức' : 'Thêm tin tức'}</h3>
              <button onClick={() => setModal({ open: false, editing: null })}><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              {field('Tiêu đề', 'title')}
              {field('Tóm tắt', 'excerpt', true)}
              {field('Nội dung', 'content', true)}
              {field('Ảnh (URL)', 'image')}
              {field('Danh mục', 'category')}
              {field('Tác giả', 'author')}
              {field('Ngày đăng (VD: 17/03/2026)', 'date')}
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

import React, { useState } from 'react';
import { Search, FileText, User, Calendar, Clock, AlertCircle } from 'lucide-react';
import { medicalResultApi } from '../services/api';
import { MedicalResult } from '../types';

export default function ResultsLookupPage() {
  const [phone, setPhone] = useState('');
  const [results, setResults] = useState<MedicalResult[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResults([]);
    try {
      const data = await medicalResultApi.lookup(phone);
      if (data.length === 0) {
        setError('Không tìm thấy kết quả với số điện thoại này. Vui lòng kiểm tra lại.');
      } else {
        setResults(data);
      }
    } catch {
      setError('Lỗi kết nối. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Tra cứu kết quả xét nghiệm</h1>
          <p className="text-slate-600">Nhập số điện thoại đăng ký để xem kết quả xét nghiệm của bạn.</p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 mb-8">
          <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
            <p className="text-xs text-blue-700 font-medium">
              <span className="font-bold">Gợi ý thử nghiệm:</span> Sử dụng SĐT: <span className="font-bold">0901234567</span> để xem kết quả mẫu.
            </p>
          </div>
          <form onSubmit={handleLookup} className="grid md:grid-cols-3 gap-6 items-end">
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-bold text-slate-700">Số điện thoại đăng ký</label>
              <input
                required
                type="tel"
                placeholder="09xx xxx xxx"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? 'Đang tra cứu...' : <><Search size={20} />Tra cứu ngay</>}
            </button>
          </form>

          {error && (
            <div className="mt-6 p-4 bg-red-50 text-red-600 rounded-xl flex items-center gap-3 border border-red-100">
              <AlertCircle size={20} />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}
        </div>

        {results.map(result => (
          <div key={result.id} className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden mb-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className={`p-6 flex justify-between items-center ${result.status === 'ready' ? 'bg-emerald-600' : 'bg-amber-500'} text-white`}>
              <div className="flex items-center gap-3">
                <FileText size={24} />
                <h2 className="text-xl font-bold">Thông tin kết quả</h2>
              </div>
              <span className="px-4 py-1 bg-white/20 rounded-full text-sm font-bold backdrop-blur-sm">
                {result.status === 'ready' ? 'Đã có kết quả' : 'Đang xử lý'}
              </span>
            </div>

            <div className="p-8">
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-slate-600">
                    <User size={18} className="text-blue-600" />
                    <span className="font-medium">Bệnh nhân:</span>
                    <span className="text-slate-900 font-bold">{result.patientName}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <FileText size={18} className="text-blue-600" />
                    <span className="font-medium">Loại xét nghiệm:</span>
                    <span className="text-slate-900 font-bold">{result.testName}</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-slate-600">
                    <Calendar size={18} className="text-blue-600" />
                    <span className="font-medium">Ngày thực hiện:</span>
                    <span className="text-slate-900 font-bold">{result.date}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <Clock size={18} className="text-blue-600" />
                    <span className="font-medium">Mã số:</span>
                    <span className="text-slate-900 font-bold">{result.id}</span>
                  </div>
                </div>
              </div>

              {result.status === 'ready' ? (
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <h3 className="font-bold text-slate-900 mb-3">Tóm tắt kết quả:</h3>
                  <p className="text-slate-600 leading-relaxed">{result.summary}</p>
                </div>
              ) : (
                <div className="p-6 bg-amber-50 rounded-2xl border border-amber-100 flex items-start gap-4">
                  <Clock className="text-amber-600 mt-1" size={24} />
                  <div>
                    <h3 className="font-bold text-amber-900 mb-1">Đang trong quá trình xử lý</h3>
                    <p className="text-amber-700 text-sm">Kết quả đang được kiểm tra. Vui lòng quay lại sau 24-48 giờ.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

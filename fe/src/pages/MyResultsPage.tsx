import React, { useState, useEffect } from 'react';
import { FileText, Calendar, Clock, CalendarClock, Eye, Download, ChevronDown, ChevronUp, ExternalLink, AlertCircle, Bell, FlaskConical, Star, X, Send } from 'lucide-react';
import { appointmentApi, ratingApi } from '../services/api';
import { Appointment } from '../types';
import { formatDate, todayISO } from '../utils/date';

function getCurrentUser() {
  try { return JSON.parse(localStorage.getItem('user') || 'null'); } catch { return null; }
}

function getTomorrowISO(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

function generateExamHTML(apt: Appointment): string {
  const testRows = (apt.testResults ?? []).map(t => `
    <div class="test-item">
      <p class="test-name">${t.testName}</p>
      ${t.summary ? `<p class="test-summary">${t.summary.replace(/\n/g, '<br>')}</p>` : ''}
      ${t.resultUrl ? `<p class="test-url">Chi tiết: <a href="${t.resultUrl}">${t.resultUrl}</a></p>` : ''}
    </div>`).join('');

  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Kết quả khám — ${apt.patientName || 'Bệnh nhân'}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Arial, sans-serif; color: #1e293b; font-size: 13px; line-height: 1.6; padding: 20px; }
    .header { display: flex; align-items: flex-start; justify-content: space-between; padding-bottom: 14px; border-bottom: 2px solid #2563eb; margin-bottom: 18px; }
    .hospital-name { font-size: 17px; font-weight: 700; color: #1d4ed8; }
    .hospital-sub { font-size: 11px; color: #64748b; margin-top: 2px; }
    .doc-stamp { text-align: right; font-size: 11px; color: #64748b; }
    h1 { font-size: 15px; font-weight: 700; text-align: center; margin-bottom: 16px; text-transform: uppercase; letter-spacing: 0.5px; }
    .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 20px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px 14px; margin-bottom: 16px; }
    .info-row { display: flex; gap: 6px; font-size: 12px; }
    .info-label { font-weight: 600; color: #475569; min-width: 90px; }
    .section-title { font-weight: 700; font-size: 11px; text-transform: uppercase; color: #2563eb; border-bottom: 1px solid #bfdbfe; padding-bottom: 3px; margin-bottom: 8px; }
    .result-box { background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 6px; padding: 10px 12px; white-space: pre-wrap; font-size: 12px; margin-bottom: 14px; }
    .test-item { background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 5px; padding: 8px 10px; margin-bottom: 6px; }
    .test-name { font-weight: 600; font-size: 12px; }
    .test-summary { color: #334155; margin-top: 3px; white-space: pre-wrap; font-size: 12px; }
    .test-url { margin-top: 3px; font-size: 11px; color: #0369a1; }
    .followup-box { background: #fffbeb; border: 1px solid #fde68a; border-radius: 6px; padding: 10px 12px; margin-bottom: 14px; }
    .footer { margin-top: 20px; padding-top: 10px; border-top: 1px dashed #cbd5e1; font-size: 11px; color: #94a3b8; display: flex; justify-content: space-between; }
    .signature { text-align: right; margin-top: 28px; }
    .sig-line { margin-top: 36px; border-top: 1px solid #475569; width: 150px; margin-left: auto; padding-top: 3px; text-align: center; font-size: 12px; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="hospital-name">BỆNH VIỆN ĐẠI HỌC Y HÀ NỘI</div>
      <div class="hospital-sub">Số 1 Tôn Thất Tùng, Đống Đa, Hà Nội · ĐT: 024 3852 3798</div>
    </div>
    <div class="doc-stamp">Mã lịch: ${apt.id?.slice(-8).toUpperCase() || '—'}<br>Ngày: ${new Date().toLocaleDateString('vi-VN')}</div>
  </div>
  <h1>Phiếu kết quả khám bệnh</h1>
  <div class="info-grid">
    <div class="info-row"><span class="info-label">Họ tên BN:</span><span>${apt.patientName || '—'}</span></div>
    <div class="info-row"><span class="info-label">Ngày khám:</span><span>${formatDate(apt.date)}</span></div>
    <div class="info-row"><span class="info-label">Điện thoại:</span><span>${apt.phone || '—'}</span></div>
    <div class="info-row"><span class="info-label">Giờ khám:</span><span>${apt.time || '—'}</span></div>
    <div class="info-row"><span class="info-label">Bác sĩ:</span><span>${apt.doctorName || '—'}</span></div>
    <div class="info-row"><span class="info-label">Lý do khám:</span><span>${apt.reason || '—'}</span></div>
  </div>
  ${apt.examResult ? `<div class="section-title">Kết quả khám / Chẩn đoán</div><div class="result-box">${apt.examResult.replace(/\n/g, '<br>')}</div>` : ''}
  ${(apt.testResults ?? []).length > 0 ? `<div class="section-title">Kết quả xét nghiệm (${apt.testResults!.length})</div>${testRows}<br>` : ''}
  ${apt.followUpDate ? `<div class="section-title">Lịch tái khám</div><div class="followup-box"><strong>Ngày tái khám: ${formatDate(apt.followUpDate)}</strong>${apt.followUpNote ? `<br>${apt.followUpNote}` : ''}</div>` : ''}
  <div class="signature"><p style="font-size:12px;color:#475569">Bác sĩ điều trị</p><div class="sig-line">${apt.doctorName || 'Bác sĩ'}</div></div>
  <div class="footer">
    <span>Bệnh viện Đại học Y Hà Nội — Phiếu kết quả khám bệnh</span>
    <span>Phiếu có giá trị tham khảo, không thay thế hồ sơ bệnh án.</span>
  </div>
</body>
</html>`;
}

function openPreview(html: string) {
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  window.open(url, '_blank');
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

async function downloadAsPDF(html: string, filename: string) {
  const container = document.createElement('div');
  container.innerHTML = html;
  container.style.cssText = 'position:fixed;left:-9999px;top:0;width:794px;background:white;z-index:-1';
  document.body.appendChild(container);
  try {
    // @ts-ignore
    const { default: html2pdf } = await import('html2pdf.js');
    await html2pdf().set({
      margin: [8, 8, 8, 8],
      filename,
      image: { type: 'jpeg', quality: 0.95 },
      html2canvas: { scale: 2, useCORS: true, logging: false },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    }).from(container).save();
  } finally {
    document.body.removeChild(container);
  }
}

interface RatingModal { appointmentId: string; doctorName: string; }

export default function MyResultsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [downloading, setDownloading] = useState<string | null>(null);
  const user = getCurrentUser();

  // Rating
  const [ratedIds, setRatedIds] = useState<Set<string>>(new Set());
  const [ratingModal, setRatingModal] = useState<RatingModal | null>(null);
  const [ratingStars, setRatingStars] = useState(5);
  const [ratingHover, setRatingHover] = useState(0);
  const [ratingComment, setRatingComment] = useState('');
  const [ratingSubmitting, setRatingSubmitting] = useState(false);
  const [ratingError, setRatingError] = useState('');

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    // Load rated IDs from localStorage
    try {
      const stored = JSON.parse(localStorage.getItem(`ratedAppts_${user.id}`) || '[]');
      setRatedIds(new Set(stored));
    } catch { /* ignore */ }

    appointmentApi.getByUser(user.id)
      .then(appts => {
        const withResults = appts.filter(a =>
          a.status === 'completed' && (a.examResult || (a.testResults && a.testResults.length > 0) || a.followUpDate)
        );
        setAppointments(withResults.sort((a, b) => b.date.localeCompare(a.date)));
      })
      .finally(() => setLoading(false));
  }, []);

  const openRating = (apt: Appointment) => {
    setRatingModal({ appointmentId: apt.id, doctorName: apt.doctorName });
    setRatingStars(5);
    setRatingHover(0);
    setRatingComment('');
    setRatingError('');
  };

  const submitRating = async () => {
    if (!ratingModal || !user) return;
    setRatingSubmitting(true);
    setRatingError('');
    try {
      await ratingApi.submit({
        appointmentId: ratingModal.appointmentId,
        userId: user.id,
        doctorName: ratingModal.doctorName,
        rating: ratingStars,
        comment: ratingComment.trim(),
        patientName: user.name,
      });
      const newSet = new Set([...ratedIds, ratingModal.appointmentId]);
      setRatedIds(newSet);
      localStorage.setItem(`ratedAppts_${user.id}`, JSON.stringify([...newSet]));
      setRatingModal(null);
    } catch (err: any) {
      setRatingError(err.message || 'Không thể gửi đánh giá');
    } finally {
      setRatingSubmitting(false);
    }
  };

  if (!user) {
    return (
      <div className="pt-24 min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle size={48} className="mx-auto mb-4 text-slate-300" />
          <p className="text-slate-600 mb-4">Vui lòng đăng nhập để xem kết quả khám.</p>
          <a href="/login" className="px-6 py-2 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors">
            Đăng nhập
          </a>
        </div>
      </div>
    );
  }

  if (loading) return <div className="pt-40 text-center text-slate-500">Đang tải...</div>;

  // Follow-up reminder: appointments with followUpDate = tomorrow
  const tomorrow = getTomorrowISO();
  const followUpTomorrow = appointments.filter(a => a.followUpDate === tomorrow);

  return (
    <>
    <div className="pt-24 min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Kết quả khám</h1>
          <p className="text-slate-600">
            Xem và tải kết quả khám bệnh của bạn.
            {appointments.length > 0 && <span className="ml-2 font-semibold text-blue-600">{appointments.length} kết quả</span>}
          </p>
        </div>

        {/* Nhắc nhở tái khám ngày mai */}
        {followUpTomorrow.length > 0 && (
          <div className="mb-6 p-5 bg-amber-500 text-white rounded-2xl shadow-lg flex items-start gap-4">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <Bell size={20} />
            </div>
            <div>
              <p className="font-bold">Nhắc nhở: Bạn có lịch tái khám vào ngày mai!</p>
              {followUpTomorrow.map(a => (
                <p key={a.id} className="text-amber-100 text-sm mt-1">
                  · Tái khám với <strong>{a.doctorName}</strong> — {formatDate(a.followUpDate!)}
                  {a.followUpNote && ` (${a.followUpNote})`}
                </p>
              ))}
            </div>
          </div>
        )}

        {appointments.length === 0 ? (
          <div className="bg-white rounded-3xl p-20 shadow-xl border border-slate-100 text-center">
            <FileText size={48} className="mx-auto mb-4 text-slate-300" />
            <h2 className="text-xl font-bold text-slate-700 mb-2">Chưa có kết quả nào</h2>
            <p className="text-slate-500 text-sm">Kết quả sẽ hiển thị tại đây sau khi bác sĩ hoàn thành khám.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {appointments.map(apt => {
              const open = expanded === apt.id;
              return (
                <div key={apt.id} className={`bg-white rounded-2xl shadow-sm border overflow-hidden ${apt.followUpDate === tomorrow ? 'border-amber-300 ring-1 ring-amber-200' : 'border-slate-100'}`}>
                  {/* Header row */}
                  <div
                    className="p-5 flex items-center gap-4 cursor-pointer hover:bg-slate-50 transition-colors"
                    onClick={() => setExpanded(open ? null : apt.id)}
                  >
                    <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <FileText size={20} className="text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-slate-900">BS. {apt.doctorName}</p>
                      <div className="flex items-center gap-3 mt-1 text-sm text-slate-500 flex-wrap">
                        <span className="flex items-center gap-1"><Calendar size={13} />{formatDate(apt.date)}</span>
                        {apt.time && <span className="flex items-center gap-1"><Clock size={13} />{apt.time}</span>}
                        {apt.testResults && apt.testResults.length > 0 && (
                          <span className="flex items-center gap-1 text-sky-600 font-medium"><FlaskConical size={13} />{apt.testResults.length} xét nghiệm</span>
                        )}
                        {apt.followUpDate && (
                          <span className={`flex items-center gap-1 font-medium ${apt.followUpDate === tomorrow ? 'text-amber-600' : 'text-slate-500'}`}>
                            <CalendarClock size={13} />
                            Tái khám {formatDate(apt.followUpDate)}
                            {apt.followUpDate === tomorrow && ' ⚠️ Ngày mai'}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0 flex-wrap justify-end">
                      <button
                        onClick={e => { e.stopPropagation(); openPreview(generateExamHTML(apt)); }}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-200 transition-colors"
                      >
                        <Eye size={13} />Xem trước
                      </button>
                      <button
                        disabled={downloading === apt.id}
                        onClick={async e => {
                          e.stopPropagation();
                          setDownloading(apt.id);
                          try {
                            await downloadAsPDF(generateExamHTML(apt), `ketqua_${apt.patientName || 'bn'}_${apt.date}.pdf`);
                          } finally {
                            setDownloading(null);
                          }
                        }}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-60"
                      >
                        <Download size={13} />
                        {downloading === apt.id ? 'Đang tạo...' : 'Tải PDF'}
                      </button>
                      {ratedIds.has(apt.id) ? (
                        <span className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-amber-600 bg-amber-50 rounded-lg border border-amber-200">
                          <Star size={13} fill="currentColor" />Đã đánh giá
                        </span>
                      ) : (
                        <button
                          onClick={e => { e.stopPropagation(); openRating(apt); }}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 text-white text-xs font-semibold rounded-lg hover:bg-amber-600 transition-colors"
                        >
                          <Star size={13} />Đánh giá
                        </button>
                      )}
                      {open ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
                    </div>
                  </div>

                  {/* Expanded details */}
                  {open && (
                    <div className="px-5 pb-5 space-y-3 border-t border-slate-100 pt-4">
                      {apt.examResult && (
                        <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                          <p className="text-xs font-bold text-emerald-700 uppercase mb-2">Kết quả khám / Chẩn đoán</p>
                          <p className="text-slate-700 whitespace-pre-wrap text-sm">{apt.examResult}</p>
                        </div>
                      )}
                      {apt.testResults && apt.testResults.length > 0 && (
                        <div className="space-y-2">
                          <p className="text-xs font-bold text-sky-700 uppercase">Xét nghiệm ({apt.testResults.length})</p>
                          {apt.testResults.map((t, i) => (
                            <div key={i} className="p-3 bg-sky-50 rounded-xl border border-sky-100">
                              <p className="font-semibold text-slate-800 text-sm">{t.testName}</p>
                              {t.summary && <p className="text-sm text-slate-600 mt-1 whitespace-pre-wrap">{t.summary}</p>}
                              {t.resultUrl && (
                                <a href={t.resultUrl} target="_blank" rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 mt-2 text-sm font-semibold text-sky-700 hover:underline">
                                  <ExternalLink size={13} />Xem chi tiết
                                </a>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                      {apt.followUpDate && (
                        <div className={`p-4 rounded-xl border ${apt.followUpDate === tomorrow ? 'bg-amber-50 border-amber-200' : 'bg-slate-50 border-slate-200'}`}>
                          <p className="text-xs font-bold text-amber-700 uppercase mb-1">Lịch tái khám</p>
                          <p className="font-semibold text-slate-800 flex items-center gap-2">
                            <CalendarClock size={15} className="text-amber-600" />
                            {formatDate(apt.followUpDate)}
                            {apt.followUpDate === tomorrow && <span className="text-amber-600 font-bold text-xs">⚠️ Ngày mai</span>}
                          </p>
                          {apt.followUpNote && <p className="text-sm text-slate-600 mt-1">{apt.followUpNote}</p>}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>

    {/* Rating Modal */}

    {ratingModal && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
          <div className="flex items-center justify-between p-5 border-b border-slate-100">
            <div>
              <h2 className="font-bold text-slate-800">Đánh giá bác sĩ</h2>
              <p className="text-xs text-slate-500 mt-0.5">BS. {ratingModal.doctorName}</p>
            </div>
            <button onClick={() => setRatingModal(null)} className="p-2 hover:bg-slate-100 rounded-lg">
              <X size={18} />
            </button>
          </div>

          <div className="p-5 space-y-5">
            {/* Stars */}
            <div>
              <p className="text-sm font-semibold text-slate-700 mb-3">Mức độ hài lòng</p>
              <div className="flex gap-2 justify-center">
                {[1,2,3,4,5].map(s => (
                  <button
                    key={s}
                    onClick={() => setRatingStars(s)}
                    onMouseEnter={() => setRatingHover(s)}
                    onMouseLeave={() => setRatingHover(0)}
                    className="p-1 transition-transform hover:scale-110"
                  >
                    <Star
                      size={36}
                      className={`transition-colors ${(ratingHover || ratingStars) >= s ? 'text-amber-400' : 'text-slate-200'}`}
                      fill={(ratingHover || ratingStars) >= s ? 'currentColor' : 'none'}
                    />
                  </button>
                ))}
              </div>
              <p className="text-center text-sm text-slate-500 mt-2">
                {['','Rất không hài lòng','Không hài lòng','Bình thường','Hài lòng','Rất hài lòng'][ratingHover || ratingStars]}
              </p>
            </div>

            {/* Comment */}
            <div>
              <label className="text-sm font-semibold text-slate-700 mb-1.5 block">Nhận xét (tùy chọn)</label>
              <textarea
                value={ratingComment}
                onChange={e => setRatingComment(e.target.value)}
                rows={3}
                placeholder="Chia sẻ trải nghiệm khám của bạn..."
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-amber-400 resize-none"
              />
            </div>

            {ratingError && <p className="text-sm text-red-600">{ratingError}</p>}
          </div>

          <div className="flex gap-3 p-5 border-t border-slate-100">
            <button onClick={() => setRatingModal(null)}
              className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors">
              Bỏ qua
            </button>
            <button onClick={submitRating} disabled={ratingSubmitting}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-500 text-white rounded-xl text-sm font-semibold hover:bg-amber-600 disabled:opacity-60 transition-colors">
              <Send size={15} />
              {ratingSubmitting ? 'Đang gửi...' : 'Gửi đánh giá'}
            </button>
          </div>
        </div>
      </div>
    )}
    </>
  );
}

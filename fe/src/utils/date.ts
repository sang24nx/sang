/** YYYY-MM-DD → DD/MM/YYYY. Trả về chuỗi gốc nếu không đúng định dạng. */
export function formatDate(date: string | undefined | null): string {
  if (!date) return '—';
  const m = date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return date;
  return `${m[3]}/${m[2]}/${m[1]}`;
}

/** Ngày hôm nay dạng YYYY-MM-DD */
export function todayISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

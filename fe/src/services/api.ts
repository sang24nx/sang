import { Specialty, Doctor, NewsItem, Appointment, MedicalResult } from '../types';

const BASE_URL = import.meta.env.VITE_API_URL || 'https://localhost:5443/api';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Lỗi không xác định' }));
    throw new Error(err.message || 'Lỗi server');
  }
  return res.json();
}

// Specialties
export const specialtyApi = {
  getAll: () => request<Specialty[]>('/specialties'),
  getById: (id: string) => request<Specialty>(`/specialties/${id}`),
};

// Doctors
export const doctorApi = {
  getAll: (specialtyId?: string) =>
    request<Doctor[]>(specialtyId ? `/doctors?specialtyId=${specialtyId}` : '/doctors'),
  getById: (id: string) => request<Doctor>(`/doctors/${id}`),
};

// News
export const newsApi = {
  getAll: (category?: string) =>
    request<NewsItem[]>(category ? `/news?category=${category}` : '/news'),
  getById: (id: string) => request<NewsItem>(`/news/${id}`),
};

// Appointments
export const appointmentApi = {
  getByUser: (userId: string) => request<Appointment[]>(`/appointments/user/${userId}`),
  create: (data: { userId: string; doctorId?: string; doctorName: string; date: string; time: string; reason: string; patientName?: string; phone?: string }) =>
    request<Appointment>('/appointments', { method: 'POST', body: JSON.stringify(data) }),
  updateStatus: (id: string, status: Appointment['status']) =>
    request<Appointment>(`/appointments/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  // Kết quả khám mới (bệnh nhân chưa được thông báo)
  getNewResults: (userId: string) => request<Appointment[]>(`/appointments/user/${userId}/new-results`),
  markResultNotified: (id: string) =>
    request<{ message: string }>(`/appointments/${id}/mark-result-notified`, { method: 'POST' }),
  delete: (id: string) => request<{ message: string }>(`/appointments/${id}`, { method: 'DELETE' }),
};


// Medical Results
export const medicalResultApi = {
  lookup: (phone: string) => request<MedicalResult[]>(`/medical-results/lookup?phone=${phone}`),
};

// Users
export const ratingApi = {
  submit: (data: { appointmentId: string; userId: string; doctorName: string; rating: number; comment?: string; patientName?: string }) =>
    request<any>('/ratings', { method: 'POST', body: JSON.stringify(data) }),
  getByDoctor: (doctorName: string) =>
    request<{ ratings: any[]; avg: number; count: number }>(`/ratings/doctor/${encodeURIComponent(doctorName)}`),
  check: (appointmentId: string) =>
    request<{ rated: boolean; rating: any | null }>(`/ratings/check/${appointmentId}`),
};

export const userApi = {
  register: (data: { name: string; email: string; phone: string; password: string }) =>
    request<Omit<{ id: string; name: string; email: string; phone: string }, 'password'>>('/users/register', {
      method: 'POST', body: JSON.stringify(data),
    }),
  login: (email: string, password: string) =>
    request<{ message: string; user: { id: string; name: string; email: string; phone: string } }>('/users/login', {
      method: 'POST', body: JSON.stringify({ email, password }),
    }),
};

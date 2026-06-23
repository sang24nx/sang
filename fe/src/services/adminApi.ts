import { Appointment, Doctor, Specialty, NewsItem, MedicalResult } from '../types';

const BASE = import.meta.env.VITE_API_URL || 'https://localhost:5443/api';

async function req<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Lỗi server' }));
    throw new Error(err.message);
  }
  return res.json();
}

export const adminApi = {
  // Appointments
  getAppointments: () => req<Appointment[]>('/admin/appointments'),
  getAppointmentsByDate: (date: string) => req<Appointment[]>(`/admin/appointments/by-date/${date}`),
  cleanupInvalidDates: () => req<{ deleted: number; message: string }>('/admin/appointments/cleanup-invalid-dates', { method: 'POST' }),
  updateAppointmentStatus: (id: string, status: Appointment['status']) =>
    req<Appointment>(`/admin/appointments/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  completeAppointment: (
    id: string,
    data: {
      examResult: string;
      testResults?: { testName: string; summary?: string; resultUrl?: string }[];
      followUpDate?: string;
      followUpNote?: string;
    }
  ) => req<Appointment>(`/admin/appointments/${id}/complete`, { method: 'PATCH', body: JSON.stringify(data) }),

  deleteAppointment: (id: string) => req(`/admin/appointments/${id}`, { method: 'DELETE' }),


  // Doctors
  getDoctors: () => req<Doctor[]>('/admin/doctors'),
  createDoctor: (data: Omit<Doctor, 'id'>) => req<Doctor>('/admin/doctors', { method: 'POST', body: JSON.stringify(data) }),
  updateDoctor: (id: string, data: Partial<Doctor>) => req<Doctor>(`/admin/doctors/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteDoctor: (id: string) => req(`/admin/doctors/${id}`, { method: 'DELETE' }),

  // Specialties
  getSpecialties: () => req<Specialty[]>('/admin/specialties'),
  createSpecialty: (data: Omit<Specialty, 'id'>) => req<Specialty>('/admin/specialties', { method: 'POST', body: JSON.stringify(data) }),
  updateSpecialty: (id: string, data: Partial<Specialty>) => req<Specialty>(`/admin/specialties/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteSpecialty: (id: string) => req(`/admin/specialties/${id}`, { method: 'DELETE' }),

  // News
  getNews: () => req<NewsItem[]>('/admin/news'),
  createNews: (data: Omit<NewsItem, 'id'>) => req<NewsItem>('/admin/news', { method: 'POST', body: JSON.stringify(data) }),
  updateNews: (id: string, data: Partial<NewsItem>) => req<NewsItem>(`/admin/news/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteNews: (id: string) => req(`/admin/news/${id}`, { method: 'DELETE' }),

  // Medical Results
  getMedicalResults: () => req<MedicalResult[]>('/admin/medical-results'),
  createMedicalResult: (data: Omit<MedicalResult, 'id'>) => req<MedicalResult>('/admin/medical-results', { method: 'POST', body: JSON.stringify(data) }),
  updateMedicalResult: (id: string, data: Partial<MedicalResult>) => req<MedicalResult>(`/admin/medical-results/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteMedicalResult: (id: string) => req(`/admin/medical-results/${id}`, { method: 'DELETE' }),
};

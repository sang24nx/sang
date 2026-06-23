import { Appointment, User, MedicalResult } from '../types';

const KEYS = {
  USER: 'hmuh_user',
  APPOINTMENTS: 'hmuh_appointments',
  RESULTS: 'hmuh_results'
};

export const storage = {
  // User
  getUser: (): User | null => {
    const data = localStorage.getItem(KEYS.USER);
    return data ? JSON.parse(data) : null;
  },
  setUser: (user: User) => {
    localStorage.setItem(KEYS.USER, JSON.stringify(user));
  },
  logout: () => {
    localStorage.removeItem(KEYS.USER);
  },

  // Appointments
  getAppointments: (userId: string): Appointment[] => {
    const data = localStorage.getItem(KEYS.APPOINTMENTS);
    const all: Appointment[] = data ? JSON.parse(data) : [];
    return all.filter(a => a.userId === userId);
  },
  saveAppointment: (appointment: Appointment) => {
    const data = localStorage.getItem(KEYS.APPOINTMENTS);
    const all: Appointment[] = data ? JSON.parse(data) : [];
    all.push(appointment);
    localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(all));
  },
  updateAppointmentStatus: (id: string, status: Appointment['status']) => {
    const data = localStorage.getItem(KEYS.APPOINTMENTS);
    const all: Appointment[] = data ? JSON.parse(data) : [];
    const index = all.findIndex(a => a.id === id);
    if (index !== -1) {
      all[index].status = status;
      localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(all));
    }
  },

  // Medical Results (Mocked lookup)
  lookupResult: (id: string, phone: string): MedicalResult | null => {
    // Simulated results database
    const mockResults: MedicalResult[] = [
      {
        id: 'KQ12345',
        patientName: 'Nguyễn Văn A',
        phone: '0912345678',
        testName: 'Xét nghiệm máu tổng quát',
        date: '2024-03-10',
        status: 'ready',
        summary: 'Các chỉ số bình thường, cần chú ý chế độ ăn uống.'
      },
      {
        id: 'KQ67890',
        patientName: 'Trần Thị B',
        phone: '0987654321',
        testName: 'Chụp X-Quang phổi',
        date: '2024-03-12',
        status: 'pending'
      }
    ];
    
    return mockResults.find(r => r.id.toLowerCase() === id.toLowerCase() && r.phone === phone) || null;
  }
};

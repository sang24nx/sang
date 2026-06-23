// In-memory store cho Appointments, Users, MedicalResults
import { Appointment, User, MedicalResult } from '../types';

export const appointments: Appointment[] = [];

export const users: User[] = [
  {
    id: 'user-1',
    name: 'Nguyễn Văn Test',
    email: 'test@example.com',
    phone: '0901234567',
    password: '123456'
  }
];

export const medicalResults: MedicalResult[] = [
  {
    id: 'result-1',
    patientName: 'Nguyễn Văn Test',
    phone: '0901234567',
    testName: 'Xét nghiệm máu tổng quát',
    date: '10/03/2026',
    status: 'ready',
    summary: 'Kết quả bình thường, không có dấu hiệu bất thường.'
  }
];

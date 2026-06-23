export interface SpecialtyService {
  name: string;
  description?: string;
}

export interface Specialty {
  id: string;
  name: string;
  icon: string;
  description: string;
  detailedDescription: string;
  services: SpecialtyService[];
  image?: string;
}

export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialtyId: string;
  specialtyName: string;
  image: string;
  rating: number;
  experience: string;
  education: string[];
  bio: string;
  email?: string;
  password?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  author: string;
}

export interface Appointment {
  id: string;
  userId: string;
  doctorId: string;
  doctorName: string;
  patientName?: string;   // tên bệnh nhân
  phone?: string;         // SĐT bệnh nhân
  date: string;
  time: string;
  reason: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  createdAt: string;
  queueNumber: number;    // số thứ tự trong ngày
  isUrgent: boolean;      // ưu tiên khẩn cấp
  examResult?: string;            // kết quả khám của bác sĩ
  testResults?: { testName: string; summary?: string; resultUrl?: string }[]; // kết quả xét nghiệm
  followUpDate?: string;          // ngày tái khám (nếu có)
  followUpNote?: string;          // ghi chú tái khám
  examNotifiedAt?: string | null; // thời điểm thông báo kết quả khám cho bệnh nhân
}



export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  avatar?: string;
}

export interface MedicalResult {
  id: string;
  patientName: string;
  phone: string;
  testName: string;
  date: string;
  status: 'pending' | 'ready';
  resultUrl?: string;
  summary?: string;
  notifiedAt?: string | null;
}

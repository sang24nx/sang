import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import { SpecialtyDoc } from '../schemas/SpecialtySchema';
import { DoctorDoc } from '../schemas/DoctorSchema';
import { NewsDoc } from '../schemas/NewsSchema';
import { AppointmentDoc } from '../schemas/AppointmentSchema';
import { MedicalResultDoc } from '../schemas/MedicalResultSchema';
import { UserDoc } from '../schemas/UserSchema';
import { specialties } from '../data/specialties';
import { doctors } from '../data/doctors';
import { news } from '../data/news';

const medicalResults = [
  {
    patientName: 'Nguyễn Văn Test',
    phone: '0901234567',
    testName: 'Xét nghiệm máu tổng quát',
    date: '10/03/2026',
    status: 'ready',
    summary: 'Kết quả bình thường. Hồng cầu: 4.8 T/L, Bạch cầu: 6.2 G/L, Tiểu cầu: 250 G/L. Không có dấu hiệu bất thường.'
  },
  {
    patientName: 'Nguyễn Văn Test',
    phone: '0901234567',
    testName: 'Siêu âm ổ bụng',
    date: '10/03/2026',
    status: 'ready',
    summary: 'Gan, lách, thận hai bên bình thường. Không phát hiện sỏi mật hay sỏi thận. Tụy và túi mật bình thường.'
  },
  {
    patientName: 'Trần Thị Mai',
    phone: '0912345678',
    testName: 'Xét nghiệm đường huyết',
    date: '08/03/2026',
    status: 'ready',
    summary: 'Đường huyết lúc đói: 5.8 mmol/L (bình thường). HbA1c: 5.4% (bình thường). Không có dấu hiệu tiền tiểu đường.'
  },
  {
    patientName: 'Lê Hoàng Long',
    phone: '0923456789',
    testName: 'Điện tâm đồ (ECG)',
    date: '05/03/2026',
    status: 'pending',
    summary: ''
  },
  {
    patientName: 'Phạm Văn Nam',
    phone: '0934567890',
    testName: 'Chụp X-quang phổi',
    date: '03/03/2026',
    status: 'ready',
    summary: 'Phổi hai bên thông thoáng, không có tổn thương nhu mô. Tim bình thường. Không phát hiện bất thường.'
  }
];

const appointments = [
  {
    userId: 'guest',
    doctorName: 'GS.TS. Nguyễn Văn An',
    date: '2026-04-15',
    time: '09:00',
    reason: 'Khám tim mạch định kỳ',
    status: 'confirmed'
  },
  {
    userId: 'guest',
    doctorName: 'PGS.TS. Lê Thị Bích',
    date: '2026-04-20',
    time: '14:00',
    reason: 'Kiểm tra đường huyết và tư vấn chế độ ăn',
    status: 'pending'
  },
  {
    userId: 'guest',
    doctorName: 'BSCKII. Phạm Thị Dung',
    date: '2026-03-10',
    time: '08:00',
    reason: 'Khám nhi cho con 3 tuổi bị sốt',
    status: 'completed'
  },
  {
    userId: 'user-demo',
    doctorName: 'TS.BS. Trần Văn Cường',
    date: '2026-04-18',
    time: '10:00',
    reason: 'Tư vấn phẫu thuật nội soi',
    status: 'pending'
  }
];

const users = [
  {
    name: 'Nguyễn Văn Test',
    email: 'test@example.com',
    phone: '0901234567',
    password: '123456'
  },
  {
    name: 'Admin Bệnh viện',
    email: 'admin@hospital.com',
    phone: '0900000000',
    password: 'admin123'
  }
];

const seed = async () => {
  await mongoose.connect(process.env.MONGODB_URI!);
  console.log('✅ Đã kết nối MongoDB, bắt đầu seed...');

  // Xóa dữ liệu cũ
  await Promise.all([
    SpecialtyDoc.deleteMany({}),
    DoctorDoc.deleteMany({}),
    NewsDoc.deleteMany({}),
    AppointmentDoc.deleteMany({}),
    MedicalResultDoc.deleteMany({}),
    UserDoc.deleteMany({}),
  ]);
  console.log('🗑️  Đã xóa dữ liệu cũ');

  // Insert dữ liệu mới
  await SpecialtyDoc.insertMany(specialties);
  console.log(`✅ Đã seed ${specialties.length} chuyên khoa`);

  await DoctorDoc.insertMany(doctors);
  console.log(`✅ Đã seed ${doctors.length} bác sĩ`);

  await NewsDoc.insertMany(news);
  console.log(`✅ Đã seed ${news.length} tin tức`);

  await AppointmentDoc.insertMany(appointments);
  console.log(`✅ Đã seed ${appointments.length} lịch hẹn`);

  await MedicalResultDoc.insertMany(medicalResults);
  console.log(`✅ Đã seed ${medicalResults.length} kết quả xét nghiệm`);

  await UserDoc.insertMany(users);
  console.log(`✅ Đã seed ${users.length} người dùng`);

  console.log('\n🎉 Seed dữ liệu hoàn tất!');
  console.log('📋 Tài khoản test: test@example.com / 123456');
  console.log('🔑 Tài khoản admin: admin@hospital.com / admin123');
  console.log('🔬 Tra cứu kết quả XN: SĐT 0901234567');

  await mongoose.disconnect();
};

seed().catch((err) => {
  console.error('❌ Lỗi seed:', err);
  process.exit(1);
});

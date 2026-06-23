import { Schema, model } from 'mongoose';

const AppointmentSchema = new Schema({
  userId: { type: String, required: true },
  doctorId: String,
  doctorName: { type: String, required: true },
  patientName: String,                          // tên bệnh nhân (từ form đặt lịch)
  phone: String,                                // SĐT bệnh nhân (để liên kết kết quả XN)
  date: { type: String, required: true },
  time: { type: String, required: true },
  reason: { type: String, required: true },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'pending',
  },
  queueNumber: { type: Number, default: 0 },   // số thứ tự trong ngày
  isUrgent: { type: Boolean, default: false },  // ưu tiên khẩn cấp
  examResult: String,                           // kết quả khám (chẩn đoán / kết luận của bác sĩ)
  testResults: [{                               // kết quả xét nghiệm (gắn liền lịch khám)
    testName: String,
    summary: String,
    resultUrl: String,
  }],
  followUpDate: String,                         // ngày tái khám (nếu có)
  followUpNote: String,                         // ghi chú tái khám
  examNotifiedAt: { type: Date, default: null }, // null = bệnh nhân chưa được thông báo kết quả khám
}, { timestamps: true });


export const AppointmentDoc = model('Appointment', AppointmentSchema);

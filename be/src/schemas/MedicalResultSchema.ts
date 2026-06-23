import { Schema, model } from 'mongoose';

const MedicalResultSchema = new Schema({
  patientName: { type: String, required: true },
  phone: { type: String, required: true },
  testName: { type: String, required: true },
  date: { type: String, required: true },
  status: { type: String, enum: ['pending', 'ready'], default: 'pending' },
  resultUrl: String,
  summary: String,
  notifiedAt: { type: Date, default: null }, // null = chưa thông báo
}, { timestamps: true });

export const MedicalResultDoc = model('MedicalResult', MedicalResultSchema);

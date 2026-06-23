import mongoose from 'mongoose';

const MedicalQASchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
}, { timestamps: true });

MedicalQASchema.index({ question: 'text' });

export default mongoose.model('MedicalQA', MedicalQASchema, 'medicalqas');

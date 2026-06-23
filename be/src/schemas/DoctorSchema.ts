import { Schema, model } from 'mongoose';

const DoctorSchema = new Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  title: { type: String, required: true },
  specialtyId: { type: String, required: true },
  specialtyName: { type: String, required: true },
  image: { type: String, required: true },
  rating: { type: Number, required: true },
  experience: { type: String, required: true },
  education: [String],
  bio: { type: String, required: true },
  email: { type: String, sparse: true },
  password: { type: String },
}, { timestamps: true });

export const DoctorDoc = model('Doctor', DoctorSchema);

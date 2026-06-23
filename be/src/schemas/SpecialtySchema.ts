import { Schema, model } from 'mongoose';

const SpecialtyServiceSchema = new Schema({
  name: { type: String, required: true },
  description: String,
}, { _id: false });

const SpecialtySchema = new Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  icon: { type: String, required: true },
  description: { type: String, required: true },
  detailedDescription: { type: String, required: true },
  services: [SpecialtyServiceSchema],
  image: String,
}, { timestamps: true });

export const SpecialtyDoc = model('Specialty', SpecialtySchema);

import { Schema, model } from 'mongoose';

const RatingSchema = new Schema({
  id:            { type: String, required: true, unique: true },
  appointmentId: { type: String, required: true, unique: true },
  userId:        { type: String, required: true },
  doctorName:    { type: String, required: true },
  rating:        { type: Number, required: true, min: 1, max: 5 },
  comment:       { type: String, default: '' },
  patientName:   { type: String, default: '' },
}, { timestamps: true });

export const RatingDoc = model('Rating', RatingSchema);

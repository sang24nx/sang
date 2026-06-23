import { v4 as uuidv4 } from 'uuid';
import { RatingDoc } from '../schemas/RatingSchema';

export const RatingModel = {
  create: async (data: {
    appointmentId: string; userId: string; doctorName: string;
    rating: number; comment?: string; patientName?: string;
  }) => {
    const doc = new RatingDoc({ ...data, id: uuidv4(), comment: data.comment || '', patientName: data.patientName || '' });
    await doc.save();
    return doc.toObject();
  },

  findByAppointment: (appointmentId: string) =>
    RatingDoc.findOne({ appointmentId }).lean(),

  findByDoctor: (doctorName: string) =>
    RatingDoc.find({ doctorName }).sort({ createdAt: -1 }).lean(),

  averageForDoctor: async (doctorName: string) => {
    const result = await RatingDoc.aggregate([
      { $match: { doctorName } },
      { $group: { _id: null, avg: { $avg: '$rating' }, count: { $sum: 1 } } },
    ]);
    return result[0] ? { avg: result[0].avg as number, count: result[0].count as number } : { avg: 0, count: 0 };
  },
};

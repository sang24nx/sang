import express from 'express';
import { RatingModel } from '../models/RatingModel';
import { DoctorDoc } from '../schemas/DoctorSchema';

const router = express.Router();

// POST /api/ratings — nộp đánh giá
router.post('/', async (req: any, res: any) => {
  try {
    const { appointmentId, userId, doctorName, rating, comment, patientName } = req.body;
    if (!appointmentId || !userId || !doctorName || !rating) {
      return res.status(400).json({ message: 'Thiếu thông tin bắt buộc' });
    }
    const existing = await RatingModel.findByAppointment(appointmentId);
    if (existing) return res.status(409).json({ message: 'Lịch khám này đã được đánh giá' });

    const newRating = await RatingModel.create({ appointmentId, userId, doctorName, rating, comment, patientName });

    // Cập nhật điểm trung bình cho bác sĩ
    const { avg } = await RatingModel.averageForDoctor(doctorName);
    await DoctorDoc.updateOne({ name: doctorName }, { rating: Math.round(avg * 10) / 10 });

    res.status(201).json(newRating);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/ratings/doctor/:doctorName — danh sách đánh giá + điểm TB
router.get('/doctor/:doctorName', async (req: any, res: any) => {
  try {
    const name = decodeURIComponent(req.params.doctorName);
    const [ratings, { avg, count }] = await Promise.all([
      RatingModel.findByDoctor(name),
      RatingModel.averageForDoctor(name),
    ]);
    res.json({ ratings, avg, count });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/ratings/check/:appointmentId — kiểm tra đã đánh giá chưa
router.get('/check/:appointmentId', async (req: any, res: any) => {
  try {
    const existing = await RatingModel.findByAppointment(req.params.appointmentId);
    res.json({ rated: !!existing, rating: existing || null });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

export default router;

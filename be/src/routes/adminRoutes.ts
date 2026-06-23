import { Router } from 'express';
import { AppointmentController } from '../controllers/AppointmentController';
import { AdminDoctorController } from '../controllers/AdminDoctorController';
import { AdminSpecialtyController } from '../controllers/AdminSpecialtyController';
import { AdminNewsController } from '../controllers/AdminNewsController';
import { AdminMedicalResultController } from '../controllers/AdminMedicalResultController';
import { DoctorController } from '../controllers/DoctorController';
import { SpecialtyController } from '../controllers/SpecialtyController';
import { NewsController } from '../controllers/NewsController';
import { MedicalResultController } from '../controllers/MedicalResultController';
import { DoctorModel } from '../models/DoctorModel';
import { Request, Response } from 'express';

const router = Router();

// Admin login
router.post('/login', async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@hospital.com';
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    return res.json({ role: 'admin', message: 'Đăng nhập admin thành công' });
  }
  return res.status(401).json({ message: 'Sai email hoặc mật khẩu admin' });
});

// Unified login — thử admin → bác sĩ → bệnh nhân
router.post('/unified-login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Thiếu email hoặc mật khẩu' });

    const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@hospital.com';
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

    // 1. Admin
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      return res.json({ role: 'admin', message: 'Đăng nhập admin thành công' });
    }

    // 2. Bác sĩ
    const doctor = await DoctorModel.findByEmail(email);
    if (doctor && doctor.password === password) {
      const { password: _pw, ...safeDoctor } = doctor;
      return res.json({ role: 'doctor', doctor: safeDoctor });
    }

    // 3. Bệnh nhân
    const { UserModel } = await import('../models/UserModel');
    const user = await UserModel.findByEmail(email);
    if (user && user.password === password) {
      const { password: _pw, ...safeUser } = user;
      return res.json({ role: 'patient', user: safeUser });
    }

    return res.status(401).json({ message: 'Email hoặc mật khẩu không đúng' });
  } catch (e: any) {
    res.status(500).json({ message: e.message });
  }
});

// Doctor login
router.post('/doctor-login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const doctor = await DoctorModel.findByEmail(email);
    if (!doctor || doctor.password !== password) {
      return res.status(401).json({ message: 'Email hoặc mật khẩu không đúng' });
    }
    const { password: _pw, ...safeDoctor } = doctor;
    return res.json({ message: 'Đăng nhập thành công', doctor: safeDoctor });
  } catch (e: any) {
    res.status(500).json({ message: e.message });
  }
});

// Appointments
router.get('/appointments', AppointmentController.getAll);
router.get('/appointments/by-date/:date', AppointmentController.getByDate);
router.post('/appointments/cleanup-invalid-dates', AppointmentController.cleanupInvalidDates);
router.patch('/appointments/:id/status', AppointmentController.updateStatus);
router.patch('/appointments/:id/complete', AppointmentController.completeExam);
router.delete('/appointments/:id', AppointmentController.delete);


// Doctors
router.get('/doctors', DoctorController.getAll);
router.post('/doctors', AdminDoctorController.create);
router.put('/doctors/:id', AdminDoctorController.update);
router.delete('/doctors/:id', AdminDoctorController.delete);

// Specialties
router.get('/specialties', SpecialtyController.getAll);
router.post('/specialties', AdminSpecialtyController.create);
router.put('/specialties/:id', AdminSpecialtyController.update);
router.delete('/specialties/:id', AdminSpecialtyController.delete);

// News
router.get('/news', NewsController.getAll);
router.post('/news', AdminNewsController.create);
router.put('/news/:id', AdminNewsController.update);
router.delete('/news/:id', AdminNewsController.delete);

// Medical Results
router.get('/medical-results', MedicalResultController.getAll);
router.post('/medical-results', AdminMedicalResultController.create);
router.put('/medical-results/:id', AdminMedicalResultController.update);
router.delete('/medical-results/:id', AdminMedicalResultController.delete);

export default router;

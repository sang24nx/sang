import { Router, Request, Response } from 'express';
import { DoctorController } from '../controllers/DoctorController';
import { DoctorModel } from '../models/DoctorModel';

const router = Router();

router.get('/', DoctorController.getAll);
router.get('/:id', DoctorController.getById);

// Bác sĩ tự cập nhật profile (không cần admin)
router.put('/:id/profile', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, title, experience, bio, image } = req.body;
    const updated = await DoctorModel.update(id, { name, title, experience, bio, image });
    if (!updated) return res.status(404).json({ message: 'Không tìm thấy bác sĩ' });
    res.json(updated);
  } catch (e: any) {
    res.status(500).json({ message: e.message });
  }
});

export default router;

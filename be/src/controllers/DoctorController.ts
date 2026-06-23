import { Request, Response } from 'express';
import { DoctorModel } from '../models/DoctorModel';

export const DoctorController = {
  getAll: async (req: Request, res: Response) => {
    try {
      const { specialtyId } = req.query;
      if (specialtyId) {
        return res.json(await DoctorModel.findBySpecialty(specialtyId as string));
      }
      res.json(await DoctorModel.findAll());
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },

  getById: async (req: Request, res: Response) => {
    try {
      const doctor = await DoctorModel.findById(req.params.id as string);
      if (!doctor) return res.status(404).json({ message: 'Không tìm thấy bác sĩ' });
      res.json(doctor);
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },
};

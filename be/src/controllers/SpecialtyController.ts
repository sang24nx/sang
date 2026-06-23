import { Request, Response } from 'express';
import { SpecialtyModel } from '../models/SpecialtyModel';

export const SpecialtyController = {
  getAll: async (_req: Request, res: Response) => {
    try {
      res.json(await SpecialtyModel.findAll());
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },

  getById: async (req: Request, res: Response) => {
    try {
      const specialty = await SpecialtyModel.findById(req.params.id);
      if (!specialty) return res.status(404).json({ message: 'Không tìm thấy chuyên khoa' });
      res.json(specialty);
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },
};

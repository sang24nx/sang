import { Request, Response } from 'express';
import { MedicalResultModel } from '../models/MedicalResultModel';

export const AdminMedicalResultController = {
  create: async (req: Request, res: Response) => {
    try {
      const doc = await MedicalResultModel.create(req.body);
      res.status(201).json(doc);
    } catch (e: any) {
      res.status(400).json({ message: e.message });
    }
  },

  update: async (req: Request, res: Response) => {
    try {
      const doc = await MedicalResultModel.update(req.params.id, req.body);
      if (!doc) return res.status(404).json({ message: 'Không tìm thấy kết quả' });
      res.json(doc);
    } catch (e: any) {
      res.status(400).json({ message: e.message });
    }
  },

  delete: async (req: Request, res: Response) => {
    try {
      const ok = await MedicalResultModel.delete(req.params.id);
      if (!ok) return res.status(404).json({ message: 'Không tìm thấy kết quả' });
      res.json({ message: 'Đã xóa kết quả' });
    } catch (e: any) {
      res.status(500).json({ message: e.message });
    }
  },
};

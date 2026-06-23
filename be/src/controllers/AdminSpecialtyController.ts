import { Request, Response } from 'express';
import { SpecialtyModel } from '../models/SpecialtyModel';

export const AdminSpecialtyController = {
  create: async (req: Request, res: Response) => {
    try {
      const doc = await SpecialtyModel.create(req.body);
      res.status(201).json(doc);
    } catch (e: any) {
      res.status(400).json({ message: e.message });
    }
  },

  update: async (req: Request, res: Response) => {
    try {
      const doc = await SpecialtyModel.update(req.params.id, req.body);
      if (!doc) return res.status(404).json({ message: 'Không tìm thấy chuyên khoa' });
      res.json(doc);
    } catch (e: any) {
      res.status(400).json({ message: e.message });
    }
  },

  delete: async (req: Request, res: Response) => {
    try {
      const ok = await SpecialtyModel.delete(req.params.id);
      if (!ok) return res.status(404).json({ message: 'Không tìm thấy chuyên khoa' });
      res.json({ message: 'Đã xóa chuyên khoa' });
    } catch (e: any) {
      res.status(500).json({ message: e.message });
    }
  },
};

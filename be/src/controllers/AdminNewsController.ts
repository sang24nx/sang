import { Request, Response } from 'express';
import { NewsModel } from '../models/NewsModel';

export const AdminNewsController = {
  create: async (req: Request, res: Response) => {
    try {
      const doc = await NewsModel.create(req.body);
      res.status(201).json(doc);
    } catch (e: any) {
      res.status(400).json({ message: e.message });
    }
  },

  update: async (req: Request, res: Response) => {
    try {
      const doc = await NewsModel.update(req.params.id, req.body);
      if (!doc) return res.status(404).json({ message: 'Không tìm thấy tin tức' });
      res.json(doc);
    } catch (e: any) {
      res.status(400).json({ message: e.message });
    }
  },

  delete: async (req: Request, res: Response) => {
    try {
      const ok = await NewsModel.delete(req.params.id);
      if (!ok) return res.status(404).json({ message: 'Không tìm thấy tin tức' });
      res.json({ message: 'Đã xóa tin tức' });
    } catch (e: any) {
      res.status(500).json({ message: e.message });
    }
  },
};

import { Request, Response } from 'express';
import { NewsModel } from '../models/NewsModel';

export const NewsController = {
  getAll: async (req: Request, res: Response) => {
    try {
      const { category } = req.query;
      if (category) {
        return res.json(await NewsModel.findByCategory(category as string));
      }
      res.json(await NewsModel.findAll());
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },

  getById: async (req: Request, res: Response) => {
    try {
      const item = await NewsModel.findById(req.params.id);
      if (!item) return res.status(404).json({ message: 'Không tìm thấy tin tức' });
      res.json(item);
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },
};

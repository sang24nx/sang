import { Request, Response } from 'express';
import { MedicalResultModel } from '../models/MedicalResultModel';

export const MedicalResultController = {
  getAll: async (_req: Request, res: Response) => {
    try {
      res.json(await MedicalResultModel.findAll());
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },

  lookup: async (req: Request, res: Response) => {
    try {
      const { phone } = req.query;
      if (!phone) return res.status(400).json({ message: 'Vui lòng cung cấp số điện thoại' });
      res.json(await MedicalResultModel.findByPhone(phone as string));
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },

  getById: async (req: Request, res: Response) => {
    try {
      const result = await MedicalResultModel.findById(req.params.id);
      if (!result) return res.status(404).json({ message: 'Không tìm thấy kết quả' });
      res.json(result);
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },

  /** Trả về kết quả ready chưa thông báo — bệnh nhân poll theo SĐT */
  getNewReady: async (req: Request, res: Response) => {
    try {
      const { phone } = req.query;
      if (!phone) return res.status(400).json({ message: 'Vui lòng cung cấp số điện thoại' });
      res.json(await MedicalResultModel.findNewReadyByPhone(phone as string));
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },

  /** Đánh dấu đã thông báo cho bệnh nhân */
  markNotified: async (req: Request, res: Response) => {
    try {
      await MedicalResultModel.markNotified(req.params.id);
      res.json({ message: 'Đã đánh dấu thông báo' });
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },
};

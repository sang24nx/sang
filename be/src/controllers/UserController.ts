import { Request, Response } from 'express';
import { UserModel } from '../models/UserModel';

export const UserController = {
  getAll: async (_req: Request, res: Response) => {
    try {
      res.json(await UserModel.findAll());
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },

  getById: async (req: Request, res: Response) => {
    try {
      const user = await UserModel.findById(req.params.id as string);
      if (!user) return res.status(404).json({ message: 'Không tìm thấy người dùng' });
      const { password: _p, ...safeUser } = user;
      res.json(safeUser);
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },

  register: async (req: Request, res: Response) => {
    try {
      const { name, email, phone, password } = req.body;
      if (!name || !email || !phone || !password) {
        return res.status(400).json({ message: 'Thiếu thông tin bắt buộc' });
      }
      if (await UserModel.findByEmail(email)) {
        return res.status(409).json({ message: 'Email đã được sử dụng' });
      }
      const user = await UserModel.create({ name, email, phone, password });
      res.status(201).json(user);
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },

  login: async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      const user = await UserModel.findByEmail(email);
      if (!user || user.password !== password) {
        return res.status(401).json({ message: 'Email hoặc mật khẩu không đúng' });
      }
      const { password: _p, ...safeUser } = user;
      res.json({ message: 'Đăng nhập thành công', user: safeUser });
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },

  update: async (req: Request, res: Response) => {
    try {
      const user = await UserModel.update(req.params.id as string, req.body);
      if (!user) return res.status(404).json({ message: 'Không tìm thấy người dùng' });
      res.json(user);
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },

  delete: async (req: Request, res: Response) => {
    try {
      const { UserDoc } = await import('../schemas/UserSchema');
      const result = await UserDoc.findByIdAndDelete(req.params.id);
      if (!result) return res.status(404).json({ message: 'Không tìm thấy người dùng' });
      res.json({ message: 'Đã xóa tài khoản bệnh nhân' });
    } catch (e) {
      res.status(500).json({ message: 'Lỗi server' });
    }
  },
};

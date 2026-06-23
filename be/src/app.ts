import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import specialtyRoutes from './routes/specialtyRoutes';
import doctorRoutes from './routes/doctorRoutes';
import newsRoutes from './routes/newsRoutes';
import appointmentRoutes from './routes/appointmentRoutes';
import userRoutes from './routes/userRoutes';
import medicalResultRoutes from './routes/medicalResultRoutes';
import adminRoutes from './routes/adminRoutes';
import groqChatRoutes from './routes/groqChatRoutes';
import uploadRoutes from './routes/uploadRoutes';
import ratingRoutes from './routes/ratingRoutes';
import path from 'path';

dotenv.config();

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(express.json());

// Routes
app.use('/api/specialties', specialtyRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/users', userRoutes);
app.use('/api/medical-results', medicalResultRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/groq', groqChatRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/ratings', ratingRoutes);

// TTS proxy — chuyển tiếp sang Python gTTS service
app.post('/api/tts', async (req: any, res: any) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'Missing text' });
    const response = await fetch('http://localhost:5700/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    if (!response.ok) return res.status(500).json({ error: 'TTS service error' });
    const audio = await response.arrayBuffer();
    res.set('Content-Type', 'audio/mpeg');
    res.send(Buffer.from(audio));
  } catch {
    res.status(503).json({ error: 'TTS service unavailable' });
  }
});
// Serve uploaded images
app.use('/uploads', require('express').static(path.join(process.cwd(), 'uploads')));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'Hospital API đang hoạt động', timestamp: new Date().toISOString() });
});

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ message: 'Endpoint không tồn tại' });
});

// Global error handler
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ message: 'Lỗi server nội bộ' });
});

export default app;

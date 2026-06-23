import { Router, Request, Response } from 'express';
import { groqChat } from '../controllers/GroqChatController';
import { ChatHistoryDoc, ChatSessionDoc } from '../schemas/ChatHistorySchema';

const router = Router();

// POST /api/groq/chat
router.post('/chat', groqChat);

// ── Session management ────────────────────────────────────────────────────────

// GET /api/groq/sessions/:userId — danh sách sessions
router.get('/sessions/:userId', async (req: Request, res: Response) => {
  try {
    const sessions = await ChatSessionDoc.find({ userId: req.params.userId })
      .sort({ updatedAt: -1 })
      .select('_id title createdAt updatedAt messages')
      .lean();
    res.json(sessions.map((s: any) => ({
      id: s._id.toString(),
      title: s.title,
      createdAt: s.createdAt,
      updatedAt: s.updatedAt,
      preview: s.messages?.slice(-1)[0]?.content?.slice(0, 60) || '',
      messageCount: s.messages?.length || 0,
    })));
  } catch (e) {
    res.status(500).json([]);
  }
});

// POST /api/groq/sessions/:userId — tạo session mới
router.post('/sessions/:userId', async (req: Request, res: Response) => {
  try {
    const session = await ChatSessionDoc.create({
      userId: req.params.userId,
      title: req.body.title || 'Cuộc trò chuyện mới',
      messages: [],
    });
    res.json({ id: session._id.toString(), title: session.title });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// GET /api/groq/sessions/:userId/:sessionId — lấy messages của session
router.get('/sessions/:userId/:sessionId', async (req: Request, res: Response) => {
  try {
    const session = await ChatSessionDoc.findOne({
      _id: req.params.sessionId,
      userId: req.params.userId,
    }).lean();
    if (!session) return res.status(404).json({ messages: [] });
    res.json({ messages: (session as any).messages || [] });
  } catch (e) {
    res.status(500).json({ messages: [] });
  }
});

// DELETE /api/groq/sessions/:userId/:sessionId — xóa session
router.delete('/sessions/:userId/:sessionId', async (req: Request, res: Response) => {
  try {
    await ChatSessionDoc.deleteOne({ _id: req.params.sessionId, userId: req.params.userId });
    res.json({ message: 'Đã xóa' });
  } catch (e) {
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// Legacy history endpoints
router.get('/history/:userId', async (req: Request, res: Response) => {
  try {
    const history = await ChatHistoryDoc.findOne({ userId: req.params.userId }).lean();
    if (!history) return res.json({ messages: [] });
    const msgs = (history as any).messages || [];
    res.json({ messages: msgs.slice(-50) });
  } catch (e) {
    res.status(500).json({ messages: [] });
  }
});

router.delete('/history/:userId', async (req: Request, res: Response) => {
  try {
    await ChatHistoryDoc.deleteOne({ userId: req.params.userId });
    res.json({ message: 'Đã xóa lịch sử chat' });
  } catch (e) {
    res.status(500).json({ message: 'Lỗi server' });
  }
});

export default router;

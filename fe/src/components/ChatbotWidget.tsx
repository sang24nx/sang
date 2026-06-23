import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Sparkles, RotateCcw } from 'lucide-react';

const API_BASE = (import.meta as any).env?.VITE_API_URL || 'https://localhost:5443/api';

interface Message {
  id: number;
  text: string;
  isBot: boolean;
}

interface Context {
  name?: string;
  phone?: string;
  symptoms?: string;
  userId?: string;
}

const WELCOME_MESSAGE =
  'Xin chào! Tôi là trợ lý y tế AI của **Bệnh viện Đại học Y Hà Nội** 🏥\n\nTôi có thể giúp bạn:\n• Tư vấn triệu chứng & gợi ý chuyên khoa\n• Đặt lịch khám với bác sĩ phù hợp\n• Tra cứu kết quả xét nghiệm\n• Trả lời câu hỏi y tế\n\nBạn đang gặp vấn đề gì?';

const QUICK_SUGGESTIONS = [
  'Tôi bị đau ngực, khó thở',
  'Con tôi bị sốt cao',
  'Tôi muốn đặt lịch khám',
  'Tra cứu kết quả xét nghiệm',
  'Tư vấn chuyên khoa phù hợp',
  'Danh sách bác sĩ tim mạch',
];

// ── Helpers ──────────────────────────────────────────────────────────────────

function getUserId(): string {
  try {
    const u = JSON.parse(localStorage.getItem('user') || 'null');
    return u?.id || 'guest';
  } catch { return 'guest'; }
}

function getChatKey(): string {
  return `chatHistory_${getUserId()}`;
}

function loadSavedMessages(): Message[] {
  try {
    const saved = localStorage.getItem(getChatKey());
    return saved ? JSON.parse(saved) : [];
  } catch { return []; }
}

function getUserProfile(): { name?: string; phone?: string; userId?: string } {
  try {
    const u = JSON.parse(localStorage.getItem('user') || 'null');
    if (!u) return {};
    return { name: u.name || undefined, phone: u.phone || undefined, userId: u.id || undefined };
  } catch { return {}; }
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => loadSavedMessages());
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [context, setContext] = useState<Context>(() => getUserProfile());

  const bottomRef = useRef<HTMLDivElement>(null);
  const msgIdRef = useRef(0);
  const historyRef = useRef<{ role: 'user' | 'assistant'; content: string }[]>([]);
  const sendingRef = useRef(false);
  const lastSentRef = useRef<{ text: string; at: number }>({ text: '', at: 0 });

  // Khởi tạo refs từ messages đã lưu (chạy 1 lần khi mount)
  useEffect(() => {
    if (messages.length > 0) {
      msgIdRef.current = Math.max(...messages.map(m => m.id));
      historyRef.current = messages.map(m => ({
        role: (m.isBot ? 'assistant' : 'user') as 'user' | 'assistant',
        content: m.text,
      }));
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Lưu messages vào localStorage mỗi khi thay đổi
  useEffect(() => {
    const key = getChatKey();
    if (messages.length === 0) {
      localStorage.removeItem(key);
    } else {
      try { localStorage.setItem(key, JSON.stringify(messages)); } catch { /* ignore */ }
    }
  }, [messages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const addMessage = (text: string, isBot: boolean) => {
    const id = ++msgIdRef.current;
    setMessages(msgs => [...msgs, { id, text, isBot }]);
  };

  const clearChat = () => {
    localStorage.removeItem(getChatKey());
    historyRef.current = [];
    msgIdRef.current = 0;
    sendingRef.current = false;
    const welcomeId = ++msgIdRef.current;
    setMessages([{ id: welcomeId, text: WELCOME_MESSAGE, isBot: true }]);
  };

  const handleOpen = () => {
    setOpen(true);
    if (messages.length === 0) {
      addMessage(WELCOME_MESSAGE, true);
    }
  };

  const sendMessage = async (text: string) => {
    const userText = text.trim();
    if (!userText || isTyping || sendingRef.current) return;

    const now = Date.now();
    if (lastSentRef.current.text === userText && now - lastSentRef.current.at < 1500) return;
    lastSentRef.current = { text: userText, at: now };

    sendingRef.current = true;
    setInput('');
    addMessage(userText, false);

    // Cập nhật context nếu phát hiện SĐT/tên trong tin nhắn
    const phoneMatch = userText.match(/0\d{9}/);
    if (phoneMatch) setContext(c => ({ ...c, phone: phoneMatch[0] }));
    if (userText.includes('tên') || userText.includes('là')) {
      const nameMatch = userText.match(/(?:tên|là)\s+([A-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠƯẠ-ỹ][a-zàáâãèéêìíòóôõùúăđĩũơưạ-ỹ]+(?:\s+[A-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠƯẠ-ỹ][a-zàáâãèéêìíòóôõùúăđĩũơưạ-ỹ]+)*)/i);
      if (nameMatch) setContext(c => ({ ...c, name: nameMatch[1] }));
    }

    historyRef.current = [...historyRef.current, { role: 'user', content: userText }];

    setIsTyping(true);
    try {
      const res = await fetch(`${API_BASE}/groq/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: historyRef.current,
          context,
        }),
      });
      const data = await res.json();
      const reply = data.reply || 'Xin lỗi, tôi không thể trả lời lúc này.';

      historyRef.current = [...historyRef.current, { role: 'assistant', content: reply }];
      setIsTyping(false);
      addMessage(reply, true);
    } catch {
      setIsTyping(false);
      addMessage('Xin lỗi, không thể kết nối server. Vui lòng thử lại.', true);
    } finally {
      sendingRef.current = false;
    }
  };

  // Render markdown đơn giản (bold, bullet)
  const renderText = (text: string) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/^• /gm, '&bull; ')
      .split('\n')
      .map((line, i) => <p key={i} className="mb-1 last:mb-0" dangerouslySetInnerHTML={{ __html: line || '&nbsp;' }} />);
  };

  const isLoggedIn = !!context.userId;

  return (
    <>
      {/* Floating button */}
      <button
        onClick={open ? () => setOpen(false) : handleOpen}
        className="fixed bottom-8 left-8 z-50 w-14 h-14 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-blue-700 transition-all hover:-translate-y-1"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {open && (
        <div
          className="fixed bottom-28 left-8 z-50 w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden"
          style={{ height: '560px' }}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-4 py-3 flex items-center gap-3 flex-shrink-0">
            <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center flex-shrink-0">
              <Bot size={20} className="text-blue-600" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1">
                <p className="text-white font-bold text-sm">Trợ lý y tế AI</p>
                <Sparkles size={12} className="text-yellow-300" />
              </div>
              <p className="text-blue-100 text-xs truncate">
                {isLoggedIn ? `Xin chào, ${context.name || 'bạn'} · Lịch sử được lưu` : 'Powered by Groq · Bệnh viện ĐH Y HN'}
              </p>
            </div>
            {/* Nút xóa lịch sử */}
            <button
              onClick={clearChat}
              title="Bắt đầu cuộc trò chuyện mới"
              className="p-1.5 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              <RotateCcw size={15} />
            </button>
            <button onClick={() => setOpen(false)} className="p-1.5 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-slate-50">
            {messages.map(msg => (
              <div key={msg.id} className={`flex flex-col ${msg.isBot ? 'items-start' : 'items-end'}`}>
                <div className={`flex items-end gap-2 ${msg.isBot ? '' : 'flex-row-reverse'}`}>
                  {msg.isBot && (
                    <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mb-1">
                      <Bot size={12} className="text-white" />
                    </div>
                  )}
                  <div className={`max-w-[240px] px-3 py-2 rounded-2xl text-sm leading-relaxed ${
                    msg.isBot
                      ? 'bg-white text-slate-800 rounded-tl-sm shadow-sm'
                      : 'bg-blue-600 text-white rounded-tr-sm'
                  }`}>
                    {msg.isBot ? renderText(msg.text) : msg.text}
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-end gap-2">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                  <Bot size={12} className="text-white" />
                </div>
                <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm flex gap-1">
                  {[0, 1, 2].map(i => (
                    <span key={i} className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </div>
              </div>
            )}

            {/* Gợi ý nhanh khi chưa có tin nhắn user */}
            {messages.length <= 1 && !isTyping && (
              <div className="flex flex-wrap gap-2 mt-2">
                {QUICK_SUGGESTIONS.map((s, i) => (
                  <button key={i} onClick={() => sendMessage(s)}
                    className="px-3 py-1.5 bg-blue-50 text-blue-600 text-xs font-medium rounded-full border border-blue-100 hover:bg-blue-100 transition-colors text-left">
                    {s}
                  </button>
                ))}
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-slate-100 flex gap-2 flex-shrink-0">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
              placeholder="Hỏi về sức khỏe hoặc đặt lịch..."
              className="flex-1 px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 transition-all"
              disabled={isTyping}
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={isTyping || !input.trim()}
              className="w-9 h-9 bg-blue-600 text-white rounded-xl flex items-center justify-center hover:bg-blue-700 transition-colors flex-shrink-0 disabled:opacity-50"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

import { Schema, model } from 'mongoose';

const MessageSchema = new Schema({
  role: { type: String, enum: ['user', 'assistant'], required: true },
  content: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
}, { _id: false });

const ChatSessionSchema = new Schema({
  userId: { type: String, required: true, index: true },
  title: { type: String, default: 'Cuộc trò chuyện mới' },
  messages: [MessageSchema],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export const ChatHistoryDoc = model('ChatHistory', new Schema({
  userId: { type: String, required: true, index: true },
  messages: [MessageSchema],
}, { timestamps: true }));

export const ChatSessionDoc = model('ChatSession', ChatSessionSchema);

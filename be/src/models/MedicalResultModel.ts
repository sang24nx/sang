import { v4 as uuidv4 } from 'uuid';
import { MedicalResultDoc } from '../schemas/MedicalResultSchema';
import { MedicalResult } from '../types';

const toPlain = (doc: any): MedicalResult => ({
  id: doc._id.toString(),
  patientName: doc.patientName,
  phone: doc.phone,
  testName: doc.testName,
  date: doc.date,
  status: doc.status,
  resultUrl: doc.resultUrl,
  summary: doc.summary,
  notifiedAt: doc.notifiedAt ? doc.notifiedAt.toISOString() : null,
});

export const MedicalResultModel = {
  findAll: async (): Promise<MedicalResult[]> => {
    const docs = await MedicalResultDoc.find().lean();
    return docs.map(toPlain);
  },

  findByPhone: async (phone: string): Promise<MedicalResult[]> => {
    const docs = await MedicalResultDoc.find({ phone }).lean();
    return docs.map(toPlain);
  },

  findById: async (id: string): Promise<MedicalResult | null> => {
    const doc = await MedicalResultDoc.findById(id).lean();
    return doc ? toPlain(doc) : null;
  },

  create: async (data: Omit<MedicalResult, 'id'>): Promise<MedicalResult> => {
    const doc = await MedicalResultDoc.create(data);
    return toPlain(doc.toObject());
  },

  update: async (id: string, data: Partial<Omit<MedicalResult, 'id'>>): Promise<MedicalResult | null> => {
    const doc = await MedicalResultDoc.findByIdAndUpdate(id, data, { new: true }).lean();
    return doc ? toPlain(doc) : null;
  },

  delete: async (id: string): Promise<boolean> => {
    const result = await MedicalResultDoc.findByIdAndDelete(id);
    return result !== null;
  },

  /** Tìm kết quả ready nhưng chưa thông báo cho bệnh nhân (notifiedAt = null) */
  findNewReadyByPhone: async (phone: string): Promise<MedicalResult[]> => {
    const docs = await MedicalResultDoc.find({
      phone,
      status: 'ready',
      notifiedAt: null,
    }).lean();
    return docs.map(toPlain);
  },

  /** Đánh dấu đã thông báo */
  markNotified: async (id: string): Promise<void> => {
    await MedicalResultDoc.findByIdAndUpdate(id, { notifiedAt: new Date() });
  },
};

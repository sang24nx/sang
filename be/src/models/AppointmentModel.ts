import { AppointmentDoc } from '../schemas/AppointmentSchema';
import { Appointment } from '../types';

type AppointmentInput = Omit<Appointment, 'id' | 'createdAt'>;

const toPlain = (doc: any): Appointment => ({
  id: doc._id.toString(),
  userId: doc.userId,
  doctorId: doc.doctorId,
  doctorName: doc.doctorName,
  patientName: doc.patientName,
  phone: doc.phone,
  date: doc.date,
  time: doc.time,
  reason: doc.reason,
  status: doc.status,
  createdAt: doc.createdAt?.toISOString() ?? new Date().toISOString(),
  queueNumber: doc.queueNumber ?? 0,
  isUrgent: doc.isUrgent ?? false,
  examResult: doc.examResult,
  testResults: Array.isArray(doc.testResults)
    ? doc.testResults.map((t: any) => ({ testName: t.testName, summary: t.summary, resultUrl: t.resultUrl }))
    : [],
  followUpDate: doc.followUpDate,
  followUpNote: doc.followUpNote,
  examNotifiedAt: doc.examNotifiedAt ? doc.examNotifiedAt.toISOString() : null,
});



export const AppointmentModel = {
  findAll: async (): Promise<Appointment[]> => {
    const docs = await AppointmentDoc.find().lean();
    return docs.map(toPlain);
  },

  findById: async (id: string): Promise<Appointment | null> => {
    const doc = await AppointmentDoc.findById(id).lean();
    return doc ? toPlain(doc) : null;
  },

  findByUser: async (userId: string): Promise<Appointment[]> => {
    const docs = await AppointmentDoc.find({ userId }).lean();
    return docs.map(toPlain);
  },

  findByDoctor: async (doctorId: string): Promise<Appointment[]> => {
    const docs = await AppointmentDoc.find({ doctorId }).lean();
    return docs.map(toPlain);
  },

  create: async (data: AppointmentInput): Promise<Appointment> => {
    const doc = await AppointmentDoc.create(data);
    return toPlain(doc.toObject());
  },

  /** Đếm số lịch hẹn trong ngày để tính STT tiếp theo */
  getNextQueueNumber: async (date: string, isUrgent: boolean): Promise<number> => {
    if (isUrgent) {
      // Tìm STT nhỏ nhất đang dùng trong ngày, chèn trước
      const urgentCount = await AppointmentDoc.countDocuments({ date, isUrgent: true });
      return urgentCount + 1; // khẩn cấp: 1, 2, 3, ...
    } else {
      // Thường: đếm tất cả lịch trong ngày + 1
      const totalCount = await AppointmentDoc.countDocuments({ date });
      return totalCount + 1;
    }
  },

  /** Đẩy STT của các lịch thường lên 1 khi có lịch khẩn cấp chen vào */
  shiftQueueNumbers: async (date: string, fromNumber: number): Promise<void> => {
    await AppointmentDoc.updateMany(
      { date, isUrgent: false, queueNumber: { $gte: fromNumber } },
      { $inc: { queueNumber: 1 } }
    );
  },
  updateStatus: async (id: string, status: Appointment['status']): Promise<Appointment | null> => {
    const doc = await AppointmentDoc.findByIdAndUpdate(id, { status }, { new: true }).lean();
    return doc ? toPlain(doc) : null;
  },

  /** Hoàn thành lịch khám: lưu kết quả khám + XN + lịch tái khám, đánh dấu hoàn thành */
  completeExam: async (
    id: string,
    data: {
      examResult: string;
      testResults?: { testName: string; summary?: string; resultUrl?: string }[];
      followUpDate?: string;
      followUpNote?: string;
    }
  ): Promise<Appointment | null> => {
    const doc = await AppointmentDoc.findByIdAndUpdate(
      id,
      {
        status: 'completed',
        examResult: data.examResult,
        testResults: data.testResults || [],
        followUpDate: data.followUpDate || '',
        followUpNote: data.followUpNote || '',
        examNotifiedAt: null,
      },
      { new: true }
    ).lean();
    return doc ? toPlain(doc) : null;
  },


  /** Lịch đã có kết quả khám nhưng bệnh nhân chưa được thông báo */
  findNewExamResultsByUser: async (userId: string): Promise<Appointment[]> => {
    const docs = await AppointmentDoc.find({
      userId,
      status: 'completed',
      examResult: { $ne: null },
      examNotifiedAt: null,
    }).lean();
    return docs.map(toPlain).filter(a => a.examResult && a.examResult.trim() !== '');
  },

  /** Đánh dấu bệnh nhân đã xem kết quả khám */
  markExamNotified: async (id: string): Promise<void> => {
    await AppointmentDoc.findByIdAndUpdate(id, { examNotifiedAt: new Date() });
  },

  findByDate: async (date: string): Promise<Appointment[]> => {
    const docs = await AppointmentDoc.find({ date }).lean();
    return docs.map(toPlain);
  },

  /** Xóa tất cả lịch hẹn có trường date không đúng định dạng YYYY-MM-DD */
  cleanupInvalidDates: async (): Promise<number> => {
    const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
    const all = await AppointmentDoc.find({}, { _id: 1, date: 1 }).lean();
    const badIds = (all as any[]).filter(a => !DATE_REGEX.test(a.date)).map(a => a._id);
    if (badIds.length === 0) return 0;
    const result = await AppointmentDoc.deleteMany({ _id: { $in: badIds } });
    return result.deletedCount ?? 0;
  },

  delete: async (id: string): Promise<boolean> => {
    const result = await AppointmentDoc.findByIdAndDelete(id);
    return result !== null;
  },
};

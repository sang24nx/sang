import { v4 as uuidv4 } from 'uuid';
import { DoctorDoc } from '../schemas/DoctorSchema';
import { Doctor } from '../types';

export const DoctorModel = {
  findAll: (): Promise<Doctor[]> =>
    DoctorDoc.find({}, { _id: 0, __v: 0, password: 0 }).lean(),

  findById: (id: string): Promise<Doctor | null> =>
    DoctorDoc.findOne({ id }, { _id: 0, __v: 0, password: 0 }).lean(),

  findBySpecialty: (specialtyId: string): Promise<Doctor[]> =>
    DoctorDoc.find({ specialtyId }, { _id: 0, __v: 0, password: 0 }).lean(),

  findByEmail: async (email: string): Promise<Doctor | null> => {
    const doc = await DoctorDoc.findOne({ email }).lean();
    if (!doc) return null;
    const { _id, __v, ...plain } = doc as any;
    return plain as Doctor;
  },

  create: async (data: Omit<Doctor, 'id'>): Promise<Doctor> => {
    const doc = await DoctorDoc.create({ ...data, id: uuidv4() });
    const { _id, __v, ...plain } = doc.toObject();
    return plain as Doctor;
  },

  update: async (id: string, data: Partial<Doctor>): Promise<Doctor | null> => {
    const doc = await DoctorDoc.findOneAndUpdate({ id }, data, { new: true }).lean();
    if (!doc) return null;
    const { _id, __v, ...plain } = doc as any;
    return plain as Doctor;
  },

  delete: async (id: string): Promise<boolean> => {
    const result = await DoctorDoc.findOneAndDelete({ id });
    return result !== null;
  },
};

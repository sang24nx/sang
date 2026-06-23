import { v4 as uuidv4 } from 'uuid';
import { SpecialtyDoc } from '../schemas/SpecialtySchema';
import { Specialty } from '../types';

export const SpecialtyModel = {
  findAll: (): Promise<Specialty[]> =>
    SpecialtyDoc.find({}, { _id: 0, __v: 0 }).lean() as any,

  findById: (id: string): Promise<Specialty | null> =>
    SpecialtyDoc.findOne({ id }, { _id: 0, __v: 0 }).lean() as any,

  create: async (data: Omit<Specialty, 'id'>): Promise<Specialty> => {
    const doc = await SpecialtyDoc.create({ ...data, id: uuidv4() });
    const { _id, __v, ...plain } = doc.toObject();
    return plain as Specialty;
  },

  update: async (id: string, data: Partial<Specialty>): Promise<Specialty | null> => {
    const doc = await SpecialtyDoc.findOneAndUpdate({ id }, data, { new: true }).lean();
    if (!doc) return null;
    const { _id, __v, ...plain } = doc as any;
    return plain as Specialty;
  },

  delete: async (id: string): Promise<boolean> => {
    const result = await SpecialtyDoc.findOneAndDelete({ id });
    return result !== null;
  },
};

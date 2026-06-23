import { UserDoc } from '../schemas/UserSchema';
import { User } from '../types';

type SafeUser = Omit<User, 'password'>;

const toSafe = (doc: any): SafeUser => ({
  id: doc._id.toString(),
  name: doc.name,
  email: doc.email,
  phone: doc.phone,
  avatar: doc.avatar,
});

export const UserModel = {
  findAll: async (): Promise<SafeUser[]> => {
    const docs = await UserDoc.find().lean();
    return docs.map(toSafe);
  },

  findById: async (id: string): Promise<User | null> => {
    const doc = await UserDoc.findById(id).lean();
    if (!doc) return null;
    return { id: doc._id.toString(), name: doc.name, email: doc.email, phone: doc.phone, password: doc.password, avatar: doc.avatar ?? undefined };
  },

  findByEmail: async (email: string): Promise<User | null> => {
    const doc = await UserDoc.findOne({ email }).lean();
    if (!doc) return null;
    return { id: doc._id.toString(), name: doc.name, email: doc.email, phone: doc.phone, password: doc.password, avatar: doc.avatar ?? undefined };
  },

  create: async (data: Omit<User, 'id'>): Promise<SafeUser> => {
    const doc = await UserDoc.create(data);
    return toSafe(doc.toObject());
  },

  update: async (id: string, data: Partial<Omit<User, 'id'>>): Promise<SafeUser | null> => {
    const doc = await UserDoc.findByIdAndUpdate(id, data, { new: true }).lean();
    return doc ? toSafe(doc) : null;
  },
};

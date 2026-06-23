import { v4 as uuidv4 } from 'uuid';
import { NewsDoc } from '../schemas/NewsSchema';
import { NewsItem } from '../types';

export const NewsModel = {
  findAll: (): Promise<NewsItem[]> =>
    NewsDoc.find({}, { _id: 0, __v: 0 }).lean(),

  findById: (id: string): Promise<NewsItem | null> =>
    NewsDoc.findOne({ id }, { _id: 0, __v: 0 }).lean(),

  findByCategory: (category: string): Promise<NewsItem[]> =>
    NewsDoc.find({ category }, { _id: 0, __v: 0 }).lean(),

  create: async (data: Omit<NewsItem, 'id'>): Promise<NewsItem> => {
    const doc = await NewsDoc.create({ ...data, id: uuidv4() });
    const { _id, __v, ...plain } = doc.toObject();
    return plain as NewsItem;
  },

  update: async (id: string, data: Partial<NewsItem>): Promise<NewsItem | null> => {
    const doc = await NewsDoc.findOneAndUpdate({ id }, data, { new: true }).lean();
    if (!doc) return null;
    const { _id, __v, ...plain } = doc as any;
    return plain as NewsItem;
  },

  delete: async (id: string): Promise<boolean> => {
    const result = await NewsDoc.findOneAndDelete({ id });
    return result !== null;
  },
};

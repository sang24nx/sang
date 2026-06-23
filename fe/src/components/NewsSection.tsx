import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { newsApi } from '../services/api';
import { NewsItem } from '../types';

export default function NewsSection() {
  const [news, setNews] = useState<NewsItem[]>([]);

  useEffect(() => {
    newsApi.getAll().then(data => setNews(data.slice(0, 3))).catch(console.error);
  }, []);
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Tin tức & Sự kiện</h2>
            <p className="text-slate-600 max-w-xl">
              Cập nhật những thông tin y tế mới nhất, kiến thức chăm sóc sức khỏe và các hoạt động tại bệnh viện.
            </p>
          </div>
          <Link to="/news" className="hidden md:flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all">
            Xem tất cả tin tức
            <ArrowRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {news.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 group"
            >
              <Link to={`/news/${item.id}`}>
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>
                </div>
              </Link>
              <div className="p-6">
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-3">
                  <Calendar size={14} />
                  <span>{item.date}</span>
                </div>
                <Link to={`/news/${item.id}`}>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                </Link>
                <p className="text-slate-600 text-sm mb-6 line-clamp-3">
                  {item.excerpt}
                </p>
                <Link to={`/news/${item.id}`} className="text-blue-600 font-bold text-sm flex items-center gap-2 group/btn">
                  Đọc tiếp
                  <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

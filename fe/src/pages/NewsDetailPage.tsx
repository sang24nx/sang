import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, User, Tag, ChevronLeft, Share2, MessageSquare } from 'lucide-react';
import { newsApi } from '../services/api';
import { NewsItem } from '../types';

export default function NewsDetailPage() {
  const { id } = useParams();
  const [article, setArticle] = useState<NewsItem | null>(null);
  const [relatedNews, setRelatedNews] = useState<NewsItem[]>([]);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) return;
    newsApi.getById(id).then(setArticle).catch(() => setNotFound(true));
    newsApi.getAll().then(all => setRelatedNews(all.filter(n => n.id !== id).slice(0, 2))).catch(console.error);
  }, [id]);

  if (notFound) return (
    <div className="pt-32 pb-20 text-center">
      <h2 className="text-2xl font-bold mb-4">Không tìm thấy bài viết</h2>
      <Link to="/news" className="text-blue-600 font-bold hover:underline">Quay lại tin tức</Link>
    </div>
  );

  if (!article) return <div className="pt-40 text-center text-slate-500">Đang tải...</div>;

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/news" className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors mb-8 font-medium">
          <ChevronLeft size={20} />
          Quay lại tin tức
        </Link>

        <motion.article initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-8">
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-bold mb-4">{article.category}</span>
            <h1 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight mb-6">{article.title}</h1>
            <div className="flex flex-wrap items-center gap-6 text-slate-500 border-y border-slate-100 py-4">
              <div className="flex items-center gap-2"><Calendar size={18} /><span>{article.date}</span></div>
              <div className="flex items-center gap-2"><User size={18} /><span>{article.author}</span></div>
              <div className="flex items-center gap-2"><MessageSquare size={18} /><span>12 bình luận</span></div>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl mb-12">
            <img src={article.image} alt={article.title} className="w-full h-auto" referrerPolicy="no-referrer" />
          </div>

          <div className="prose prose-lg max-w-none text-slate-700 leading-relaxed">
            <p className="text-xl font-medium text-slate-900 mb-8 italic border-l-4 border-blue-600 pl-6">{article.excerpt}</p>
            <div className="whitespace-pre-wrap">{article.content}</div>
            <p className="mt-8">
              Bệnh viện Đại học Y Hà Nội cam kết mang lại những thông tin y tế chính xác và cập nhật nhất cho cộng đồng.
            </p>
          </div>

          <div className="mt-16 pt-8 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Tag size={20} className="text-slate-400" />
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-sm">Y học</span>
                <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-sm">Sức khỏe</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-slate-500 font-medium">Chia sẻ:</span>
              <button onClick={() => navigator.clipboard.writeText(window.location.href)} className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors">
                <Share2 size={18} />
              </button>
            </div>
          </div>
        </motion.article>

        {relatedNews.length > 0 && (
          <div className="mt-24">
            <h3 className="text-2xl font-bold text-slate-900 mb-8">Tin tức liên quan</h3>
            <div className="grid sm:grid-cols-2 gap-8">
              {relatedNews.map(item => (
                <Link key={item.id} to={`/news/${item.id}`} className="group">
                  <div className="aspect-video rounded-2xl overflow-hidden mb-4">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                  </div>
                  <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">{item.title}</h4>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, Tag, Search, X } from 'lucide-react';
import { newsApi } from '../services/api';
import { NewsItem } from '../types';

export default function NewsPage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    newsApi.getAll().then(setNews).catch(console.error);
  }, []);

  const categories = useMemo(() => {
    const cats = news.map(item => item.category);
    return ['all', ...Array.from(new Set(cats))];
  }, [news]);

  const filteredNews = useMemo(() => {
    return news.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [news, searchQuery, selectedCategory]);

  return (
    <div className="pt-24">
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Tin tức & Sự kiện</h1>
          <p className="text-slate-600 max-w-2xl mx-auto mb-8">
            Cập nhật những thông tin y tế mới nhất, kiến thức chăm sóc sức khỏe và các hoạt động tại bệnh viện.
          </p>
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Tìm kiếm bài viết..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-12 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 transition-all"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              {filteredNews.length > 0 ? filteredNews.map((item) => (
                <article key={item.id} className="flex flex-col md:flex-row gap-8 group">
                  <Link to={`/news/${item.id}`} className="md:w-1/3 aspect-video md:aspect-square rounded-2xl overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                  </Link>
                  <div className="flex-grow py-2">
                    <div className="flex items-center gap-4 text-sm mb-4">
                      <span className="px-3 py-1 bg-blue-50 text-blue-600 font-bold rounded-full uppercase tracking-wider text-xs">{item.category}</span>
                      <div className="flex items-center gap-1 text-slate-400">
                        <Calendar size={14} />
                        <span>{item.date}</span>
                      </div>
                    </div>
                    <Link to={`/news/${item.id}`}>
                      <h2 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">{item.title}</h2>
                    </Link>
                    <p className="text-slate-600 mb-6 line-clamp-3">{item.excerpt}</p>
                    <Link to={`/news/${item.id}`} className="text-blue-600 font-bold flex items-center gap-2 group/btn">
                      Đọc chi tiết
                      <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </article>
              )) : (
                <div className="text-center py-20">
                  <p className="text-slate-500 text-lg">Không tìm thấy bài viết nào.</p>
                  <button onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }} className="mt-4 text-blue-600 font-bold hover:underline">
                    Xem tất cả bài viết
                  </button>
                </div>
              )}
            </div>

            <aside className="space-y-12">
              <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <Tag size={20} className="text-blue-600" />
                  Danh mục
                </h3>
                <ul className="space-y-4">
                  {categories.map((cat) => (
                    <li key={cat}>
                      <button
                        onClick={() => setSelectedCategory(cat)}
                        className={`w-full flex justify-between items-center group transition-colors ${selectedCategory === cat ? 'text-blue-600 font-bold' : 'text-slate-600 hover:text-blue-600'}`}
                      >
                        <span className="capitalize">{cat === 'all' ? 'Tất cả' : cat}</span>
                        <span className={`w-6 h-6 text-xs rounded-full flex items-center justify-center transition-all ${selectedCategory === cat ? 'bg-blue-600 text-white' : 'bg-slate-50 text-slate-400 group-hover:bg-blue-600 group-hover:text-white'}`}>
                          {cat === 'all' ? news.length : news.filter(n => n.category === cat).length}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-blue-600 p-8 rounded-2xl text-white">
                <h3 className="text-xl font-bold mb-4">Đăng ký nhận tin</h3>
                <p className="text-blue-100 text-sm mb-6">Nhận những thông tin y tế hữu ích nhất trực tiếp qua email của bạn.</p>
                {subscribed ? (
                  <div className="bg-white/10 p-4 rounded-xl text-center">
                    <p className="font-bold">Đã đăng ký thành công!</p>
                  </div>
                ) : (
                  <>
                    <input type="email" placeholder="Email của bạn" className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl mb-4 placeholder:text-blue-200 focus:outline-none focus:border-white transition-all" />
                    <button onClick={() => setSubscribed(true)} className="w-full py-3 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-all">
                      Đăng ký ngay
                    </button>
                  </>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

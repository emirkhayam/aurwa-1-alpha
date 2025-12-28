import { useState, useMemo } from 'react';
import { Calendar, ArrowRight, Clock, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useImageReveal } from '../hooks/useImageReveal';

export default function News({ isHome = false }) {
    const { t } = useTranslation();
    const [titleRef, titleVisible] = useScrollAnimation({ threshold: 0.2 });
    const [cardsRef, cardsVisible] = useScrollAnimation({ threshold: 0.1 });
    const [selectedCategory, setSelectedCategory] = useState('all');

    const newsData = [
        {
            id: 1,
            title: t('news.item1_title'),
            date: "20.12.2025",
            category: t('news.item1_cat'),
            image: "https://images.unsplash.com/photo-1621504450168-38f6563d42e2?auto=format&fit=crop&q=80&w=800",
            desc: t('news.item1_desc'),
            readTime: "5 мин",
            author: "Азамат К."
        },
        {
            id: 2,
            title: t('news.item2_title'),
            date: "18.12.2025",
            category: t('news.item2_cat'),
            image: "https://images.unsplash.com/photo-1591696205602-2f950c417cb9?auto=format&fit=crop&q=80&w=800",
            desc: t('news.item2_desc'),
            readTime: "3 мин",
            author: "Анна П."
        },
        {
            id: 3,
            title: t('news.item3_title'),
            date: "15.12.2025",
            category: t('news.item3_cat'),
            image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=800",
            desc: t('news.item3_desc'),
            readTime: "7 мин",
            author: "Марат Т."
        },
        {
            id: 4,
            title: t('news.item4_title'),
            date: "10.12.2025",
            category: t('news.item4_cat'),
            image: "https://plus.unsplash.com/premium_photo-1681400678259-255b103c51a8?auto=format&fit=crop&q=80&w=800",
            desc: t('news.item4_desc'),
            readTime: "4 мин",
            author: "Гуля С."
        },
        {
            id: 5,
            title: t('news.item5_title'),
            date: "05.12.2025",
            category: t('news.item5_cat'),
            image: "https://images.unsplash.com/photo-1624996379697-f01d168b1a52?auto=format&fit=crop&q=80&w=800",
            desc: t('news.item5_desc'),
            readTime: "6 мин",
            author: "Канат О."
        },
        {
            id: 6,
            title: t('news.item6_title'),
            date: "01.12.2025",
            category: t('news.item6_cat'),
            image: "https://images.unsplash.com/photo-1605792657660-596af9009e82?auto=format&fit=crop&q=80&w=800",
            desc: t('news.item6_desc'),
            readTime: "8 мин",
            author: "Айжан К."
        }
    ];

    const categories = useMemo(() =>
        ['all', ...new Set(newsData.map(item => item.category))],
        [newsData]
    );

    const filteredData = useMemo(() =>
        selectedCategory === 'all'
            ? newsData
            : newsData.filter(item => item.category === selectedCategory),
        [selectedCategory, newsData]
    );

    const displayData = useMemo(() =>
        isHome ? filteredData.slice(0, 3) : filteredData,
        [isHome, filteredData]
    );

    return (
        <section id="news" className="py-20 px-6">
            <div className="max-w-7xl mx-auto">
                <div ref={titleRef} className={`flex flex-col lg:flex-row items-start lg:items-end justify-between mb-12 gap-6 fade-in-up ${titleVisible ? 'visible' : ''}`}>
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">{t('news.title')}</h2>
                        <div className="h-1 w-20 bg-gradient-to-r from-[#1A237E] to-[#00BCD4] rounded-full"></div>
                    </div>

                    {/* Category Filters */}
                    {!isHome && (
                        <div className="flex gap-2 flex-wrap">
                            {categories.map((cat, i) => (
                                <button
                                    key={i}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                                        selectedCategory === cat
                                            ? 'bg-gradient-to-r from-[#1A237E] to-[#00BCD4] text-white'
                                            : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-white/10'
                                    }`}
                                >
                                    {cat === 'all' ? 'Все' : cat}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Desktop View All Link */}
                    {isHome && (
                        <Link to="/news" className="hidden md:flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-medium hover:gap-3 transition-all">
                            {t('news.all_news')} <ArrowRight className="w-4 h-4" />
                        </Link>
                    )}
                </div>

                <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {displayData.map((item, i) => (
                        <article key={item.id} className={`group cursor-pointer fade-in-up ${cardsVisible ? 'visible' : ''} stagger-${(i % 3) + 1}`} aria-labelledby={`news-title-${item.id}`}>
                            <div className={`relative overflow-hidden rounded-2xl mb-4 aspect-video reveal-img ${cardsVisible ? 'active' : ''}`}>
                                <div className="absolute top-4 left-4 z-10">
                                    <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-slate-800/90 text-slate-900 dark:text-white text-xs font-bold shadow-lg">
                                        {item.category}
                                    </span>
                                </div>
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    loading="lazy"
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </div>
                            <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mb-3">
                                <div className="flex items-center gap-1">
                                    <Calendar className="w-3 h-3" />
                                    <span>{item.date}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    <span>{item.readTime}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <User className="w-3 h-3" />
                                    <span>{item.author}</span>
                                </div>
                            </div>
                            <h3 id={`news-title-${item.id}`} className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-3">
                                {item.desc}
                            </p>
                        </article>
                    ))}
                </div>

                {/* Mobile View All Link */}
                {isHome && (
                    <div className="mt-8 text-center md:hidden">
                        <Link to="/news" className="inline-flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-medium">
                            {t('news.all_news')} <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
}

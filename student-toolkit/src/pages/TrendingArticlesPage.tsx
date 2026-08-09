import React from 'react';
import { Link } from 'react-router-dom';
import { blogRegistry } from '../registry/BlogRegistry';
import { seoRegistry } from '../registry/SEORegistry';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SEOHead } from '../components/common/SEOHead';
import { TrendingUp, Clock, ArrowRight } from 'lucide-react';

export const TrendingArticlesPage: React.FC = () => {
  const articles = blogRegistry.getTrendingArticles(10);
  const seoPackage = seoRegistry.generatePageSEOPackage(
    'Trending Academic Guides & Study Hacks',
    'Browse currently trending student guides, AI writing advice, and grade calculation tips.',
    '/blog/trending'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <SEOHead metadata={seoPackage} />

      <Breadcrumbs items={[{ label: 'Blog', url: '/blog' }, { label: 'Trending Articles' }]} />

      <div className="p-8 rounded-3xl bg-linear-to-r from-amber-500 via-orange-600 to-rose-600 text-white shadow-xl space-y-2">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          <span className="text-xs font-black uppercase tracking-widest">Real-Time Traffic Surge</span>
        </div>
        <h1 className="text-3xl font-black">Trending Articles & Guides</h1>
        <p className="text-xs text-amber-100">The most liked and actively discussed articles across high school and university student communities.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {articles.map((article) => (
          <div key={article.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs hover:shadow-xl transition flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 bg-amber-50 dark:bg-amber-950 text-amber-600 rounded-md">
                {article.category}
              </span>
              <h4 className="text-base font-extrabold text-slate-900 dark:text-slate-100 leading-snug line-clamp-2">{article.title}</h4>
              <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">{article.excerpt}</p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {article.readTime}</span>
              <Link to={`/blog/${article.slug}`} className="text-blue-600 font-bold flex items-center gap-1">Read <ArrowRight className="w-3 h-3" /></Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

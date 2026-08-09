import React from 'react';
import { Link } from 'react-router-dom';
import { blogRegistry } from '../registry/BlogRegistry';
import { seoRegistry } from '../registry/SEORegistry';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SEOHead } from '../components/common/SEOHead';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export const NewestArticlesPage: React.FC = () => {
  const articles = blogRegistry.getNewestArticles(10);
  const seoPackage = seoRegistry.generatePageSEOPackage(
    'Newest Academic Guides & EdTech Insights',
    'Freshly published study tutorials, AI writing benchmarks, and PDF workflow articles.',
    '/blog/newest'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <SEOHead metadata={seoPackage} />

      <Breadcrumbs items={[{ label: 'Blog', url: '/blog' }, { label: 'Newest Articles' }]} />

      <div className="p-8 rounded-3xl bg-linear-to-r from-emerald-600 via-teal-700 to-slate-900 text-white shadow-xl space-y-2">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-emerald-300" />
          <span className="text-xs font-black uppercase tracking-widest">Fresh Publications</span>
        </div>
        <h1 className="text-3xl font-black">Newest Articles & Guides</h1>
        <p className="text-xs text-emerald-100">Recently updated and newly published articles for students.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {articles.map((article) => (
          <div key={article.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs hover:shadow-xl transition flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 rounded-md">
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

import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogRegistry } from '../registry/BlogRegistry';
import { seoRegistry } from '../registry/SEORegistry';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SEOHead } from '../components/common/SEOHead';
import { Tag, Clock, ArrowRight } from 'lucide-react';

export const BlogTagPage: React.FC = () => {
  const { tag } = useParams<{ tag: string }>();
  const activeTag = tag || '';
  const articles = blogRegistry.getArticlesByTag(activeTag);

  const seoPackage = seoRegistry.generatePageSEOPackage(
    `Articles Tagged #${activeTag}`,
    `Browse all student productivity and study guides tagged with #${activeTag}.`,
    `/blog/tag/${activeTag}`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <SEOHead metadata={seoPackage} />

      <Breadcrumbs
        items={[
          { label: 'Blog', url: '/blog' },
          { label: `Tag: #${activeTag}` },
        ]}
      />

      <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
        <div className="flex items-center gap-2">
          <Tag className="w-5 h-5 text-blue-600" />
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">Tag Archive</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-slate-100">
          #{activeTag}
        </h1>
        <p className="text-xs text-slate-500">
          Showing {articles.length} academic articles and study guides matching tag #{activeTag}.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {articles.map((article) => (
          <div
            key={article.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs hover:shadow-xl transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 rounded-md">
                {article.category}
              </span>
              <h4 className="text-base font-extrabold text-slate-900 dark:text-slate-100 leading-snug line-clamp-2">
                {article.title}
              </h4>
              <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                {article.excerpt}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1 font-medium">
                <Clock className="w-3.5 h-3.5" /> {article.readTime}
              </span>
              <Link
                to={`/blog/${article.slug}`}
                className="text-blue-600 font-bold flex items-center gap-1"
              >
                Read <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogRegistry } from '../registry/BlogRegistry';
import { toolRegistry, RegisteredTool } from '../tools';
import { seoRegistry } from '../registry/SEORegistry';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SEOHead } from '../components/common/SEOHead';
import { ToolCard } from '../components/common/ToolCard';
import { Layers, ArrowRight, BookOpen } from 'lucide-react';

export const CollectionDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const collection = blogRegistry.getCollection(slug || '');

  if (!collection) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-3xl font-black text-slate-900 dark:text-slate-100">Collection Not Found</h1>
        <Link to="/collections" className="inline-block px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold">
          Back to Collections
        </Link>
      </div>
    );
  }

  const tools = collection.toolIds
    .map((id) => toolRegistry.getTool(id))
    .filter((t): t is RegisteredTool => Boolean(t));

  const articles = (collection.articleIds || [])
    .map((id) => blogRegistry.getArticle(id))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const seoPackage = seoRegistry.generatePageSEOPackage(
    collection.seo.title,
    collection.seo.metaDescription,
    `/collections/${collection.slug}`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <SEOHead metadata={seoPackage} />

      <Breadcrumbs
        items={[
          { label: 'Collections', url: '/collections' },
          { label: collection.title },
        ]}
      />

      <div className="p-8 rounded-3xl bg-linear-to-r from-blue-900 via-indigo-950 to-slate-900 text-white shadow-xl space-y-3">
        <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-amber-400 text-slate-950 inline-flex items-center gap-1">
          <Layers className="w-3.5 h-3.5" /> Curated Tool Bundle
        </span>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
          {collection.title}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
          {collection.description}
        </p>
      </div>

      {/* Included Tools */}
      <div className="space-y-4">
        <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
          Included Interactive Tools ({tools.length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tools.map((t) => (
            <ToolCard key={t!.config.id} tool={t!} />
          ))}
        </div>
      </div>

      {/* Related Academic Guides */}
      {articles.length > 0 && (
        <div className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-600" /> Recommended Study Guides for this Workflow
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {articles.map((art) => (
              <Link
                key={art.id}
                to={`/blog/${art.slug}`}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition group space-y-2 block shadow-xs"
              >
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">
                  {art.category}
                </span>
                <h4 className="font-extrabold text-sm text-slate-900 dark:text-slate-100 group-hover:text-blue-600 transition flex items-center justify-between">
                  <span>{art.title}</span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition shrink-0" />
                </h4>
                <p className="text-xs text-slate-500 line-clamp-2">{art.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

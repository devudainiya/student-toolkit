import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { bestToolsRegistry } from '../registry/BestToolsRegistry';
import { toolRegistry } from '../registry/ToolRegistry';
import { seoRegistry } from '../registry/SEORegistry';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { FAQSection } from '../components/common/FAQSection';
import { Trophy, Check, X, ArrowRight, Award } from 'lucide-react';

export const BestToolsPage: React.FC = () => {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const collections = bestToolsRegistry.getAll();

  if (categorySlug) {
    const collection = bestToolsRegistry.getBySlug(categorySlug);
    if (!collection) {
      return (
        <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
          <h1 className="text-2xl font-bold">Best Tools Collection Not Found</h1>
          <Link to="/best-tools" className="text-blue-600 hover:underline">
            Back to Best Tools Index
          </Link>
        </div>
      );
    }

    const seoPackage = seoRegistry.generatePageSEOPackage(
      `${collection.title} (${collection.updatedYear})`,
      collection.description,
      `/best-tools/${collection.slug}`
    );

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <SEOHead metadata={seoPackage} />

        <Breadcrumbs
          items={[
            { label: 'Best Tools', url: '/best-tools' },
            { label: collection.title },
          ]}
        />

        <div className="space-y-6">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-500">
            <Trophy className="w-4 h-4" /> Tested & Benchmarked Rankings ({collection.updatedYear})
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            {collection.title}
          </h1>

          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed bg-slate-50 dark:bg-slate-800/60 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
            {collection.description}
          </p>

          <div className="space-y-8 pt-4">
            {collection.items.map((item) => {
              const tool = toolRegistry.getTool(item.toolId);
              return (
                <div
                  key={item.rank}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5 shadow-sm relative overflow-hidden"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-2xl bg-amber-500 text-slate-950 font-black text-lg flex items-center justify-center flex-shrink-0">
                        #{item.rank}
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                          {item.customTitle || tool?.config.name || item.toolId}
                        </h3>
                        {item.highlightBadge && (
                          <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest flex items-center gap-1">
                            <Award className="w-3 h-3" /> {item.highlightBadge}
                          </span>
                        )}
                      </div>
                    </div>
                    {tool && (
                      <Link
                        to={`/tool/${tool.config.slug}`}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 shadow-sm"
                      >
                        <span>Open Tool</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.verdictSummary}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
                    <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 rounded-2xl space-y-2">
                      <h4 className="font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1">
                        <Check className="w-4 h-4" /> Pros
                      </h4>
                      <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                        {item.pros.map((p, i) => (
                          <li key={i}>• {p}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/50 rounded-2xl space-y-2">
                      <h4 className="font-bold text-rose-800 dark:text-rose-300 flex items-center gap-1">
                        <X className="w-4 h-4" /> Cons
                      </h4>
                      <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                        {item.cons.map((c, i) => (
                          <li key={i}>• {c}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {collection.faqs && <FAQSection title="Frequently Asked Questions" items={collection.faqs} />}
        </div>
      </div>
    );
  }

  // Best Tools Index
  const seoPackage = seoRegistry.generatePageSEOPackage(
    'Best Free Student Tools & Software Rankings (2026)',
    'Curated and benchmarked top 5 best free GPA calculators, AI study assistants, PDF mergers, and flashcard creators.',
    '/best-tools'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <SEOHead metadata={seoPackage} />

      <Breadcrumbs items={[{ label: 'Best Tools' }]} />

      <div className="space-y-4">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Best Student Tools & Software Rankings
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
          Tested and ranked software tool lists across college GPA calculation, AI essay outlining, and PDF research workflows.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {collections.map((c) => (
          <Link
            key={c.id}
            to={`/best-tools/${c.slug}`}
            className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl hover:border-blue-500 transition-all space-y-3 group shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-500 uppercase tracking-wider flex items-center gap-1">
                <Trophy className="w-3.5 h-3.5" /> {c.category} • {c.updatedYear}
              </span>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors flex-shrink-0" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
              {c.title}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
              {c.subtitle}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { blogRegistry } from '../registry/BlogRegistry';
import { toolRegistry } from '../registry/ToolRegistry';
import { seoRegistry } from '../registry/SEORegistry';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SEOHead } from '../components/common/SEOHead';
import { Layers, ArrowRight, CheckCircle2 } from 'lucide-react';

export const ToolCollectionsPage: React.FC = () => {
  const collections = blogRegistry.getAllCollections();
  const seoPackage = seoRegistry.generatePageSEOPackage(
    'Curated Student Tool Collections & Workflows',
    'Handpicked software tool bundles for pre-meds, college freshmen, and STEM research paper writers.',
    '/collections'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <SEOHead metadata={seoPackage} />

      <Breadcrumbs items={[{ label: 'Tool Collections' }]} />

      <div className="p-8 rounded-3xl bg-linear-to-r from-blue-900 via-indigo-950 to-slate-900 text-white shadow-xl space-y-3">
        <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-amber-400 text-slate-950 inline-flex items-center gap-1">
          <Layers className="w-3.5 h-3.5" /> Programmatic Tool Collections
        </span>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
          Curated Student Tool Workflows
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
          Bundled combinations of interactive web tools and study guides tailored specifically for your major, academic year, and study targets.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {collections.map((coll) => {
          const tools = coll.toolIds.map((id) => toolRegistry.getTool(id)?.config).filter(Boolean);

          return (
            <div
              key={coll.id}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-xl transition flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 rounded-md">
                  {coll.category}
                </span>

                <h3 className="text-lg font-black text-slate-900 dark:text-slate-100">
                  {coll.title}
                </h3>

                <p className="text-xs text-slate-500 leading-relaxed">
                  {coll.description}
                </p>

                <div className="space-y-1.5 pt-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Included Software Tools ({tools.length}):
                  </span>
                  {tools.map((t) => (
                    <div key={t!.id} className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{t!.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <Link
                  to={`/collections/${coll.slug}`}
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs"
                >
                  Explore Collection Workflow <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

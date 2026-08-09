import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogRegistry } from '../registry/BlogRegistry';
import { toolRegistry } from '../registry/ToolRegistry';
import { seoRegistry } from '../registry/SEORegistry';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SEOHead } from '../components/common/SEOHead';
import { Scale, Check, X, ArrowRight, Zap } from 'lucide-react';

export const ComparisonDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const comparison = blogRegistry.getComparison(slug || '');

  if (!comparison) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-3xl font-black text-slate-900 dark:text-slate-100">Comparison Not Found</h1>
        <Link to="/compare" className="inline-block px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold">
          Back to Comparisons
        </Link>
      </div>
    );
  }

  const toolA = toolRegistry.getTool(comparison.toolAId)?.config;
  const toolB = toolRegistry.getTool(comparison.toolBId)?.config;

  const seoPackage = seoRegistry.generatePageSEOPackage(
    comparison.seo.title,
    comparison.seo.metaDescription,
    `/compare/${comparison.slug}`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <SEOHead metadata={seoPackage} />

      <Breadcrumbs
        items={[
          { label: 'Comparisons', url: '/compare' },
          { label: comparison.title },
        ]}
      />

      <div className="p-8 rounded-3xl bg-linear-to-r from-blue-900 via-indigo-950 to-slate-900 text-white shadow-xl space-y-4">
        <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-amber-400 text-slate-950 inline-flex items-center gap-1">
          <Scale className="w-3.5 h-3.5" /> Feature Matrix Breakdown
        </span>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
          {comparison.title}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
          {comparison.description}
        </p>
      </div>

      {/* Side by Side Header Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
          <div className="text-xs font-black text-blue-600 uppercase tracking-widest">Tool Option 1</div>
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">{toolA?.name || comparison.toolAId}</h3>
          <p className="text-xs text-slate-500">{toolA?.shortDescription}</p>
          {toolA && (
            <Link to={`/tool/${toolA.slug}`} className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline pt-2">
              Launch {toolA.name} <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
          <div className="text-xs font-black text-indigo-600 uppercase tracking-widest">Tool Option 2</div>
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">{toolB?.name || comparison.toolBId}</h3>
          <p className="text-xs text-slate-500">{toolB?.shortDescription}</p>
          {toolB && (
            <Link to={`/tool/${toolB.slug}`} className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline pt-2">
              Launch {toolB.name} <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* Feature Matrix Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
        <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Zap className="w-5 h-5 text-blue-600" /> Technical Feature Matrix
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-3 px-4">Feature / Capability</th>
                <th className="py-3 px-4 text-center">{toolA?.name || 'Tool A'}</th>
                <th className="py-3 px-4 text-center">{toolB?.name || 'Tool B'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {comparison.featureMatrix.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="py-3 px-4 font-bold text-slate-900 dark:text-slate-100">{row.feature}</td>
                  <td className="py-3 px-4 text-center">
                    {typeof row.toolASupport === 'boolean' ? (
                      row.toolASupport ? (
                        <Check className="w-4 h-4 text-emerald-500 mx-auto" />
                      ) : (
                        <X className="w-4 h-4 text-rose-400 mx-auto" />
                      )
                    ) : (
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{row.toolASupport}</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {typeof row.toolBSupport === 'boolean' ? (
                      row.toolBSupport ? (
                        <Check className="w-4 h-4 text-emerald-500 mx-auto" />
                      ) : (
                        <X className="w-4 h-4 text-rose-400 mx-auto" />
                      )
                    ) : (
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{row.toolBSupport}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Editor's Verdict */}
      <div className="p-8 rounded-3xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 space-y-3">
        <h4 className="text-xs font-black uppercase tracking-wider text-blue-900 dark:text-blue-300">
          Editorial Verdict & Recommendation
        </h4>
        <p className="text-sm font-semibold text-blue-950 dark:text-blue-100 leading-relaxed">
          {comparison.verdict}
        </p>
      </div>
    </div>
  );
};

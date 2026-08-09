import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { alternativesRegistry } from '../registry/AlternativesRegistry';
import { toolRegistry } from '../registry/ToolRegistry';
import { seoRegistry } from '../registry/SEORegistry';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Scale, Check, X, ArrowRight, Star, ShieldCheck } from 'lucide-react';

export const AlternativesPage: React.FC = () => {
  const { toolSlug } = useParams<{ toolSlug?: string }>();
  const alternatives = alternativesRegistry.getAll();

  if (toolSlug) {
    const alt = alternativesRegistry.getBySlug(toolSlug);
    if (!alt) {
      return (
        <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
          <h1 className="text-2xl font-bold">Alternative Comparison Not Found</h1>
          <Link to="/alternatives" className="text-blue-600 hover:underline">
            Back to Alternatives Index
          </Link>
        </div>
      );
    }

    const linkedTool = toolRegistry.getAllTools().find((t) => t.config.slug === alt.toolSlug) || toolRegistry.getAllTools()[0];

    const seoPackage = seoRegistry.generatePageSEOPackage(
      `Free ${alt.originalToolName} Alternative for Students`,
      alt.verdict,
      `/alternatives/${alt.toolSlug}`
    );

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <SEOHead metadata={seoPackage} />

        <Breadcrumbs
          items={[
            { label: 'Alternatives', url: '/alternatives' },
            { label: `${alt.originalToolName} Alternative` },
          ]}
        />

        <div className="space-y-6">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            <Scale className="w-4 h-4" /> Head-to-Head Free Alternative
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Top Free {alt.originalToolName} Alternative for Students
          </h1>

          <div className="p-6 bg-slate-900 text-white rounded-3xl space-y-3 border border-slate-800 shadow-xl">
            <div className="flex items-center justify-between text-xs text-amber-400 font-bold uppercase tracking-wider">
              <span>Expert Verdict</span>
              <span className="flex items-center gap-1 text-amber-400">
                <Star className="w-3.5 h-3.5 fill-amber-400" /> {alt.rating} / 5.0
              </span>
            </div>
            <p className="text-sm font-medium leading-relaxed text-slate-200">
              {alt.verdict}
            </p>
            {linkedTool && (
              <div className="pt-2">
                <Link
                  to={`/tool/${linkedTool.config.slug}`}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl inline-flex items-center gap-2 transition-all shadow-md"
                >
                  <span>Launch Free {linkedTool.config.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>

          {/* Comparison Matrix Table */}
          <div className="space-y-4 pt-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Head-to-Head Matrix</h2>
            <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-2xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800/80 text-slate-900 dark:text-white font-bold">
                  <tr>
                    <th className="p-3.5">Feature Metric</th>
                    <th className="p-3.5 text-blue-600 dark:text-blue-400">{alt.toolName}</th>
                    <th className="p-3.5 text-slate-500">{alt.originalToolName}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {alt.comparisonPoints.map((pt, i) => (
                    <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="p-3.5 font-bold text-slate-900 dark:text-white">{pt.metric}</td>
                      <td className="p-3.5 font-bold text-emerald-600 dark:text-emerald-400">{pt.targetValue}</td>
                      <td className="p-3.5 text-slate-500">{pt.competitorValue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Alternatives Index
  const seoPackage = seoRegistry.generatePageSEOPackage(
    'Free Software Alternatives for Students (2026)',
    'Best free student software alternatives to Grammarly, Chegg, CourseHero, and Adobe Acrobat with feature matrix comparisons.',
    '/alternatives'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <SEOHead metadata={seoPackage} />

      <Breadcrumbs items={[{ label: 'Alternatives' }]} />

      <div className="space-y-4">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Free Software Alternatives for Students
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
          In-depth head-to-head comparisons of free Student Toolkit alternatives to expensive paywalled software subscriptions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {alternatives.map((alt) => (
          <Link
            key={alt.id}
            to={`/alternatives/${alt.toolSlug}`}
            className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl hover:border-blue-500 transition-all space-y-3 group shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> 100% Free Alternative
              </span>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors flex-shrink-0" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
              Free {alt.originalToolName} Alternative
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
              {alt.verdict}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

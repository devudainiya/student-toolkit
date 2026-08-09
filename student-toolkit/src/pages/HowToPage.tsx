import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { howToRegistry } from '../registry/HowToRegistry';
import { toolRegistry } from '../registry/ToolRegistry';
import { seoRegistry } from '../registry/SEORegistry';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ToolCard } from '../components/common/ToolCard';
import { CheckCircle2, ArrowRight, Lightbulb, Clock, Layers } from 'lucide-react';

export const HowToPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const guides = howToRegistry.getAll();

  if (slug) {
    const guide = howToRegistry.getBySlug(slug);
    if (!guide) {
      return (
        <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
          <h1 className="text-2xl font-bold">How-To Guide Not Found</h1>
          <Link to="/how-to" className="text-blue-600 hover:underline">
            Back to How-To Index
          </Link>
        </div>
      );
    }

    const embeddedTool = guide.embeddedToolId ? toolRegistry.getTool(guide.embeddedToolId) : null;

    const seoPackage = seoRegistry.generatePageSEOPackage(
      `${guide.title} - Step-by-Step Student Guide`,
      guide.targetOutcome,
      `/how-to/${guide.slug}`
    );

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <SEOHead metadata={seoPackage} />

        <Breadcrumbs
          items={[
            { label: 'How-To Guides', url: '/how-to' },
            { label: guide.title },
          ]}
        />

        <div className="space-y-6">
          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {guide.estimatedTime}</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Layers className="w-3.5 h-3.5" /> {guide.difficulty}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            {guide.title}
          </h1>

          <p className="text-base font-medium text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/60 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
            <span className="font-bold text-slate-900 dark:text-white">Goal:</span> {guide.targetOutcome}
          </p>

          {/* Embedded Tool Canvas if present */}
          {embeddedTool && (
            <div className="space-y-4 pt-2">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Interactive Tool Assistant
              </h3>
              <ToolCard tool={{ config: embeddedTool.config, Component: embeddedTool.page as any }} />
            </div>
          )}

          {/* Steps */}
          <div className="space-y-6 pt-4">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">Step-by-Step Instructions</h2>
            <div className="space-y-6">
              {guide.steps.map((step) => (
                <div
                  key={step.stepNumber}
                  className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-3 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-xl bg-blue-600 text-white font-black text-sm flex items-center justify-center flex-shrink-0">
                      {step.stepNumber}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pl-11">
                    {step.description}
                  </p>
                  {step.proTip && (
                    <div className="ml-11 p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-xl text-xs text-amber-900 dark:text-amber-300 flex items-center gap-2">
                      <Lightbulb className="w-4 h-4 text-amber-500 flex-shrink-0" />
                      <span><strong>Pro Tip:</strong> {step.proTip}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // How-To Index
  const seoPackage = seoRegistry.generatePageSEOPackage(
    'Academic How-To Guides & Step-by-Step Tutorials',
    'Actionable student step-by-step guides for GPA calculation, research paper outlining, PDF merging, and active recall study schedules.',
    '/how-to'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <SEOHead metadata={seoPackage} />

      <Breadcrumbs items={[{ label: 'How-To Guides' }]} />

      <div className="space-y-4">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Academic Step-by-Step How-To Guides
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
          Detailed step-by-step instructions paired with free interactive software tools to solve daily college and high school academic tasks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {guides.map((g) => (
          <Link
            key={g.id}
            to={`/how-to/${g.slug}`}
            className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl hover:border-blue-500 transition-all space-y-3 group shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                {g.category} • {g.estimatedTime}
              </span>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors flex-shrink-0" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
              {g.title}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
              {g.targetOutcome}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

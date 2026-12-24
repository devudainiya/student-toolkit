import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { TOOL_REDIRECTS } from '../config/redirects';
import { toolRegistry } from '../registry/ToolRegistry';
import { categoryRegistry } from '../registry/CategoryRegistry';
import { seoRegistry } from '../registry/SEORegistry';
import { analyticsRegistry } from '../registry/AnalyticsRegistry';
import { relatedToolEngine } from '../engine/RelatedToolEngine';
import { ToolLoader } from '../engine/ToolLoader';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { FAQSection } from '../components/common/FAQSection';
import { ToolCard } from '../components/common/ToolCard';
import { addRecentTool } from '../lib/storage';
import { motion } from 'motion/react';
import { GlobalToolBar } from '../components/common/GlobalToolBar';
import { Reveal } from '../components/home/motion';
import { AdSlot } from '../components/common/AdSlot';
import { Clock, CheckCircle, ShieldCheck, Sparkles, ArrowRight, ExternalLink } from 'lucide-react';
import { LucideIcons } from '../lib/icons';

export const ToolDetailPage: React.FC = () => {
  const { categorySlug, toolSlug, slug } = useParams<{
    categorySlug?: string;
    toolSlug?: string;
    slug?: string;
  }>();

  const activeSlug = toolSlug || slug || '';
  const toolDefinition = toolRegistry.getTool(activeSlug);

  useEffect(() => {
    if (toolDefinition) {
      addRecentTool(toolDefinition.config.id);
      analyticsRegistry.trackToolView(toolDefinition.config.id, toolDefinition.config.category);
    }
  }, [toolDefinition]);

  if (!toolDefinition) {
    // Old address of a tool that was merged or removed: send the visitor to its replacement
    const moved = TOOL_REDIRECTS[`/${categorySlug}/${activeSlug}`];
    if (moved) return <Navigate to={moved} replace />;
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100">Tool Not Found</h1>
        <p className="text-sm text-slate-500">
          The requested tool "{activeSlug}" could not be located in our registry index.
        </p>
        <Link to="/" className="inline-block px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold">
          Explore All Tools
        </Link>
      </div>
    );
  }

  const { config, metadata } = toolDefinition;
  const category = categoryRegistry.getCategory(config.category);
  const seoPackage = seoRegistry.generateToolSEOPackage(config, metadata);

  const IconComp = (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[config.iconName] || LucideIcons.Wrench;

  // Compute related tools dynamically
  const allConfigs = toolRegistry.getAllConfigs();
  const rawRelatedConfigs = relatedToolEngine.getRelatedTools(config, allConfigs, 3);
  const relatedTools = rawRelatedConfigs
    .map((c) => toolRegistry.getTool(c.id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));


  const seoMetadataForHead = {
    title: seoPackage.title,
    metaDescription: seoPackage.metaDescription,
    keywords: seoPackage.keywords,
    canonicalUrl: seoPackage.canonicalUrl,
    ogTitle: seoPackage.ogTitle,
    ogDescription: seoPackage.ogDescription,
    ogType: seoPackage.ogType,
    ogUrl: seoPackage.ogUrl,
    twitterTitle: seoPackage.twitterTitle,
    twitterDescription: seoPackage.twitterDescription,
    schemas: seoPackage.schemas,
  };

  const isAi = config.category === 'ai-tools';
  const staysOnDevice = config.category === 'pdf-tools' || config.category === 'image-tools';
  const categoryName = category ? category.name : config.category;
  // <Breadcrumbs> already adds "Home", so drop it from the list to avoid "Home › Home"
  const crumbs = seoPackage.breadcrumbs.filter((b) => b.label.toLowerCase() !== 'home');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      <SEOHead metadata={seoMetadataForHead} />

      <Breadcrumbs items={crumbs} />

      {/* Tool header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative isolate overflow-hidden rounded-3xl bg-[#15123A] text-[#F7F5FF] px-5 py-5 sm:px-8 sm:py-6"
      >
        {/* Decorative orbit (pure CSS, no animation library cost) */}
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(139,124,255,0.35),transparent_68%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute right-6 top-6 hidden sm:block w-40 h-40 rounded-full border border-white/10">
          <span className="absolute -top-1.5 left-1/2 w-3 h-3 rounded-full bg-[#FFC42E]" />
          <span className="absolute inset-6 rounded-full border border-[#36D1C4]/30" />
        </div>

        <div className="relative flex flex-col sm:flex-row sm:items-start gap-5 max-w-3xl">
          <div className="hidden sm:flex w-12 h-12 shrink-0 rounded-2xl bg-white/10 border border-white/15 text-[#FFC42E] items-center justify-center">
            <IconComp className="w-6 h-6" />
          </div>
          <div className="space-y-3 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <Link
                to={`/${config.category}`}
                className="px-2.5 py-1 rounded-full bg-[#FFC42E] text-[#15123A] hover:brightness-110 transition"
              >
                {categoryName}
              </Link>
              <span className="px-2.5 py-1 rounded-full border border-white/20 text-[#D8D3F5]">{config.difficulty || 'All levels'}</span>
              <span className="px-2.5 py-1 rounded-full border border-white/20 text-[#D8D3F5] inline-flex items-center gap-1">
                <Clock className="w-3 h-3" /> {config.estimatedTime || 'Instant'}
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.1]">{config.name}</h1>
            <p className="text-sm sm:text-base text-[#D8D3F5] leading-relaxed">{config.shortDescription}</p>
            <p className="text-xs sm:text-sm text-[#BDB6EC] flex items-start gap-2 pt-1">
              {isAi ? <Sparkles className="w-4 h-4 mt-0.5 shrink-0 text-[#FFC42E]" /> : <ShieldCheck className="w-4 h-4 mt-0.5 shrink-0 text-[#36D1C4]" />}
              <span>
                {isAi
                  ? 'AI tool: the text you enter is sent to Google Gemini through our server. Do not enter private information.'
                  : staysOnDevice
                    ? 'Your files are processed in your browser and are not uploaded. Free, no sign-up.'
                    : 'Free to use, no sign-up needed.'}
              </span>
            </p>
          </div>
        </div>
      </motion.div>

      {/* Workspace */}
      <section aria-label={`${config.name} workspace`} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-8 shadow-sm space-y-6">
        <GlobalToolBar toolId={config.id} toolName={config.name} category={config.category} />
        <ToolLoader toolDefinition={toolDefinition} />
      </section>

      <AdSlot name="inline" />

      {/* Guide + sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-8">
          {config.howToSteps && config.howToSteps.length > 0 && (
            <Reveal>
              <section className="space-y-5">
                <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">How to use {config.name}</h2>
                <ol className="space-y-4">
                  {config.howToSteps.map((step) => (
                    <li key={step.step} className="flex gap-4 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      <span className="w-9 h-9 shrink-0 rounded-full bg-[#15123A] text-[#FFC42E] font-display font-bold flex items-center justify-center">{step.step}</span>
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-slate-100">{step.title}</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-1">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            </Reveal>
          )}

          {seoPackage.faqs && seoPackage.faqs.length > 0 && (
            <Reveal>
              <FAQSection title={`${config.name} FAQs`} items={seoPackage.faqs} />
            </Reveal>
          )}
        </div>

        <aside className="space-y-6">
          <AdSlot name="sidebar" />
          <Reveal>
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">About this tool</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{config.longDescription}</p>
              {config.features && config.features.length > 0 && (
                <ul className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  {config.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle className="w-4 h-4 mt-0.5 shrink-0 text-emerald-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>

          {relatedTools.length > 0 && (
            <Reveal>
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">Related tools</h2>
                <div className="space-y-2">
                  {relatedTools.map((t) => (
                    <Link
                      key={t.config.id}
                      to={`/${t.config.category}/${t.config.slug}`}
                      className="group p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-slate-900 dark:text-slate-100">{t.config.name}</div>
                        <div className="text-xs text-slate-500 line-clamp-1">{t.config.shortDescription}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-[#5B4BDB] group-hover:translate-x-1 transition" />
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          )}

          {seoPackage.internalLinks && seoPackage.internalLinks.length > 0 && (
            <Reveal>
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">Helpful resources</h2>
                <ul className="space-y-2">
                  {seoPackage.internalLinks.map((link, idx) => (
                    <li key={idx}>
                      <Link to={link.url} className="group flex items-center justify-between gap-2 text-sm font-semibold text-[#5B4BDB] dark:text-[#B3A9FF] hover:underline">
                        <span>{link.label}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-60" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}
        </aside>
      </div>

      <AdSlot name="bottom" />

      {/* More tools in this category */}
      {relatedTools.length > 0 && (
        <Reveal>
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">More in {categoryName}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedTools.map((t) => (
                <ToolCard key={t.config.id} tool={{ config: t.config, Component: (t.page as any) }} />
              ))}
            </div>
          </section>
        </Reveal>
      )}
    </div>
  );
};

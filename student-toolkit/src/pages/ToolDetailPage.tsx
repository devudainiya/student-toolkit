import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { toolRegistry } from '../registry/ToolRegistry';
import { RelatedToolSuggestion } from '../types';
import { categoryRegistry } from '../registry/CategoryRegistry';
import { seoRegistry } from '../registry/SEORegistry';
import { analyticsRegistry } from '../registry/AnalyticsRegistry';
import { relatedToolEngine } from '../engine/RelatedToolEngine';
import { recommendationEngine } from '../engine/RecommendationEngine';
import { ToolLoader } from '../engine/ToolLoader';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { FAQSection } from '../components/common/FAQSection';
import { AdPlaceholder } from '../components/common/AdPlaceholder';
import { ToolCard } from '../components/common/ToolCard';
import { RelatedToolsWidget } from '../components/seo/RelatedToolsWidget';
import { addRecentTool } from '../lib/storage';
import { Clock, Star, CheckCircle, HelpCircle, User, Calendar, ExternalLink, ArrowRight } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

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
  const relatedToolSuggestions: RelatedToolSuggestion[] = rawRelatedConfigs.map((c) => ({
    toolId: c.id,
    slug: c.slug,
    name: c.name,
    category: c.category,
    shortDescription: c.shortDescription,
    relevanceScore: 0.9,
    matchingTags: c.tags || [],
    suggestedAnchorText: c.name,
  }));
  const relatedTools = rawRelatedConfigs
    .map((c) => toolRegistry.getTool(c.id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  // Compute recommendations
  const recommendedConfigs = recommendationEngine.recommendTools(allConfigs, config.id, config.category, config.difficulty, 3);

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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <SEOHead metadata={seoMetadataForHead} />

      {/* Dynamic Universal Breadcrumbs */}
      <Breadcrumbs items={seoPackage.breadcrumbs} />

      {/* Tool Header Meta Banner */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 shadow-inner">
              <IconComp className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                  {category ? category.name : config.category}
                </span>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {config.difficulty || 'All Levels'}
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tight mt-1">
                {config.name}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl">
              <Clock className="w-3.5 h-3.5 text-slate-400" /> {config.estimatedTime || 'Instant'}
            </span>
            <span className="flex items-center gap-1 bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 px-3 py-1.5 rounded-xl font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> {config.seo?.ratingValue || 4.9}/5
            </span>
          </div>
        </div>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          {config.shortDescription}
        </p>

        {/* Author & Publication Timestamps */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800/80">
          <span className="flex items-center gap-1.5 font-medium">
            <User className="w-3.5 h-3.5 text-slate-400" /> Author: <strong className="text-slate-700 dark:text-slate-300">{config.author}</strong>
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <Calendar className="w-3.5 h-3.5 text-slate-400" /> Updated: <strong className="text-slate-700 dark:text-slate-300">{config.updatedDate || config.publishDate}</strong>
          </span>
        </div>

        {/* Feature Badges */}
        <div className="flex flex-wrap gap-2 pt-2">
          {config.features.map((feat, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
            >
              <CheckCircle className="w-3 h-3 text-emerald-500" /> {feat}
            </span>
          ))}
        </div>
      </div>

      {/* Top Ad Unit */}
      <AdPlaceholder placement="header" format="leaderboard" />

      {/* Main Universal Tool Workspace rendered via ToolLoader */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-md">
        <ToolLoader toolDefinition={toolDefinition} />
      </section>

      {/* How To Steps Guide */}
      {config.howToSteps && config.howToSteps.length > 0 && (
        <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-blue-600" /> How to use {config.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {config.howToSteps.map((step) => (
              <div key={step.step} className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-1 shadow-xs">
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase">Step {step.step}</span>
                <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">{step.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Contextual Internal Cross-links */}
      {seoPackage.internalLinks && seoPackage.internalLinks.length > 0 && (
        <div className="p-6 rounded-3xl bg-linear-to-r from-blue-50/50 to-indigo-50/50 dark:from-blue-950/20 dark:to-indigo-950/20 border border-blue-100 dark:border-blue-900/40 space-y-3">
          <h3 className="text-xs font-extrabold text-blue-900 dark:text-blue-300 uppercase tracking-widest flex items-center gap-1.5">
            <ExternalLink className="w-3.5 h-3.5 text-blue-600" /> Recommended Contextual Resources
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {seoPackage.internalLinks.map((link, idx) => (
              <Link
                key={idx}
                to={link.url}
                className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-blue-200/60 dark:border-blue-800/60 hover:border-blue-500 transition group block"
              >
                <div className="font-bold text-xs text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 flex items-center justify-between">
                  <span>{link.label}</span>
                  <ArrowRight className="w-3 h-3 text-slate-400 group-hover:translate-x-1 transition" />
                </div>
                {link.description && <p className="text-[10px] text-slate-500 mt-1 line-clamp-1">{link.description}</p>}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* FAQ Section */}
      {seoPackage.faqs && seoPackage.faqs.length > 0 && (
        <FAQSection title={`${config.name} FAQs`} items={seoPackage.faqs} />
      )}

      {/* Related Tools Engine Widget */}
      <RelatedToolsWidget
        currentToolId={config.id}
        suggestions={relatedToolSuggestions}
      />

      {/* Related Tools Grid */}
      {relatedTools.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            More Tools in {category ? category.name : config.category}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedTools.map((t) => (
              <ToolCard key={t.config.id} tool={{ config: t.config, Component: (t.page as any) }} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

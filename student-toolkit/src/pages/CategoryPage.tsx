import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CATEGORIES } from '../config/categories';
import { toolRegistry } from '../tools';
import { ToolCard } from '../components/common/ToolCard';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SEOHead } from '../components/common/SEOHead';
import { AdPlaceholder } from '../components/common/AdPlaceholder';
import { SITE_CONFIG } from '../config/siteConfig';
import * as LucideIcons from 'lucide-react';
import { Layers } from 'lucide-react';

export const CategoryPage: React.FC = () => {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const category = CATEGORIES[categorySlug || ''];

  if (!category) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Category Not Found</h1>
        <p className="text-sm text-slate-500">The requested tool category could not be located.</p>
        <Link to="/" className="inline-block px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold">
          Return Home
        </Link>
      </div>
    );
  }

  const categoryTools = toolRegistry.getToolsByCategory(category.id);
  const IconComp = (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[category.iconName] || LucideIcons.Folder;

  const seoMetadata = {
    title: `${category.name} | Student Toolkit Free Academic Suite`,
    metaDescription: category.description,
    keywords: category.popularKeywords.join(', '),
    canonicalUrl: `${SITE_CONFIG.domain}/${category.slug}`,
    ogTitle: `${category.name} - Free Online Student Tools`,
    ogDescription: category.description,
    ogUrl: `${SITE_CONFIG.domain}/${category.slug}`,
    twitterTitle: `${category.name} Tools`,
    twitterDescription: category.description,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: category.name,
        description: category.description,
        url: `${SITE_CONFIG.domain}/${category.slug}`,
      },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <SEOHead metadata={seoMetadata} />

      <Breadcrumbs items={[{ label: category.name }]} />

      {/* Category Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 text-xs font-semibold">
            <IconComp className="w-3.5 h-3.5" />
            <span>{category.badge}</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            {category.name}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {category.description}
          </p>
        </div>

        <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700/60 text-center shrink-0 w-full md:w-auto">
          <div className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            {categoryTools.length}
          </div>
          <div className="text-xs font-medium text-slate-500">
            Tools Available (Target: 50+)
          </div>
        </div>
      </div>

      <AdPlaceholder placement="header" format="responsive" />

      {/* Tools Grid */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-6 flex items-center gap-2">
          <Layers className="w-5 h-5 text-blue-600" /> Active {category.name}
        </h2>

        {categoryTools.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryTools.map((tool) => (
              <ToolCard key={tool.config.id} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="p-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-center text-slate-500 space-y-2">
            <p className="text-base font-bold">New tools coming soon in {category.name}</p>
            <p className="text-xs">We are continuously expanding this category to reach our 50-tool milestone.</p>
          </div>
        )}
      </div>
    </div>
  );
};

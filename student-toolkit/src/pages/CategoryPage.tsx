import React, { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CATEGORIES, CATEGORY_LIST } from '../config/categories';
import { toolRegistry } from '../tools';
import { ToolCard } from '../components/common/ToolCard';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SEOHead } from '../components/common/SEOHead';
import { Reveal } from '../components/home/motion';
import { AdSlot } from '../components/common/AdSlot';
import { useSearch } from '../context/SearchContext';
import { SITE_CONFIG } from '../config/siteConfig';
import { LucideIcons } from '../lib/icons';
import { Search, ArrowRight, X } from 'lucide-react';

export const CategoryPage: React.FC = () => {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const category = CATEGORIES[categorySlug || ''];
  const { openSearch, setQuery } = useSearch();
  const [filter, setFilter] = useState('');

  const categoryTools = category ? toolRegistry.getToolsByCategory(category.id) : [];

  // Instant, in-page filter by name, description or tags
  const visibleTools = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return categoryTools;
    return categoryTools.filter(({ config }) =>
      [config.name, config.shortDescription, ...(config.tags || [])].join(' ').toLowerCase().includes(q)
    );
  }, [filter, categoryTools]);

  if (!category) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-slate-100">Category not found</h1>
        <p className="text-sm text-slate-500">We could not find that tool category.</p>
        <Link to="/" className="inline-block px-5 py-2.5 bg-[#15123A] text-white rounded-xl text-sm font-semibold">
          Back to home
        </Link>
      </div>
    );
  }

  const IconComp = (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[category.iconName] || LucideIcons.Folder;
  const total = categoryTools.length;
  const otherCategories = CATEGORY_LIST.filter((c) => c.id !== category.id);

  const seoMetadata = {
    title: `${category.name} | PadhakuKit Free Study Tools`,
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10">
      <SEOHead metadata={seoMetadata} />
      <Breadcrumbs items={[{ label: category.name }]} />

      {/* Category header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative isolate overflow-hidden rounded-3xl bg-[#15123A] text-[#F7F5FF] px-6 py-10 sm:px-10 sm:py-14"
      >
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(139,124,255,0.35),transparent_68%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute right-8 top-1/2 -translate-y-1/2 hidden md:block w-56 h-56 rounded-full border border-white/10">
          <span className="absolute -top-1.5 left-1/2 w-3.5 h-3.5 rounded-full bg-[#FFC42E]" />
          <span className="absolute inset-8 rounded-full border border-[#36D1C4]/30">
            <span className="absolute -bottom-1 left-1/3 w-2.5 h-2.5 rounded-full bg-[#36D1C4]" />
          </span>
          <span className="absolute inset-[4.5rem] rounded-full bg-[#FFC42E]/90 shadow-[0_0_40px_10px_rgba(255,196,46,0.25)]" />
        </div>

        <div className="relative max-w-2xl space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/15 text-[#FFC42E] flex items-center justify-center">
            <IconComp className="w-7 h-7" />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">{category.name}</h1>
          <p className="text-sm sm:text-base text-[#D8D3F5] leading-relaxed">{category.description}</p>
          <p className="text-xs sm:text-sm text-[#BDB6EC]">
            {total} {total === 1 ? 'tool' : 'tools'} · Free to use, no sign-up
          </p>

          {category.popularKeywords.length > 0 && (
            <div className="pt-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#BDB6EC] mb-2">People search for</p>
              <ul className="flex flex-wrap gap-2">
                {category.popularKeywords.slice(0, 5).map((kw) => (
                  <li key={kw}>
                    <button
                      onClick={() => {
                        setQuery(kw);
                        openSearch();
                      }}
                      className="inline-flex items-center min-h-10 px-4 rounded-full border border-white/25 text-sm hover:bg-[#FFC42E] hover:text-[#15123A] hover:border-[#FFC42E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC42E] transition"
                    >
                      {kw}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </motion.div>

      {/* Tools */}
      <section className="space-y-6" aria-label={`${category.name} tools`}>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              All {category.name.toLowerCase()}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1" aria-live="polite">
              {filter.trim() ? `Showing ${visibleTools.length} of ${total}` : `${total} ${total === 1 ? 'tool' : 'tools'}`}
            </p>
          </div>

          {total > 4 && (
            <label className="relative block w-full sm:w-80">
              <span className="sr-only">Filter {category.name}</span>
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              <input
                type="search"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder={`Filter ${total} tools…`}
                className="w-full min-h-11 pl-10 pr-10 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-2 focus:outline-offset-2 focus:outline-[#8B7CFF]"
              />
              {filter && (
                <button
                  type="button"
                  onClick={() => setFilter('')}
                  aria-label="Clear filter"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </label>
          )}
        </div>

        {visibleTools.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleTools.map((tool, i) => (
              <motion.div
                key={tool.config.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(i, 8) * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <ToolCard tool={tool} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="p-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl text-center space-y-3">
            <p className="font-bold text-slate-900 dark:text-slate-100">
              {total === 0 ? `No ${category.name.toLowerCase()} yet` : `No tool matches “${filter}”`}
            </p>
            {total > 0 && (
              <button onClick={() => setFilter('')} className="text-sm font-bold text-[#5B4BDB] dark:text-[#B3A9FF] hover:underline">
                Clear the filter
              </button>
            )}
          </div>
        )}
      </section>

      <AdSlot name="inline" />

      {/* Other categories */}
      <Reveal>
        <section className="space-y-4" aria-label="Other categories">
          <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Looking for something else?</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {otherCategories.map((c) => {
              const Icon = (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[c.iconName] || LucideIcons.Folder;
              return (
                <li key={c.id}>
                  <Link
                    to={`/${c.slug}`}
                    className="group flex items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#8B7CFF] transition-colors"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 shrink-0 rounded-xl bg-[#15123A] text-[#FFC42E] flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">{c.name}</span>
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-[#5B4BDB] group-hover:translate-x-1 transition" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </Reveal>
    </div>
  );
};

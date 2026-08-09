import React from 'react';
import { Link } from 'react-router-dom';
import { toolRegistry } from '../registry/ToolRegistry';
import { categoryRegistry } from '../registry/CategoryRegistry';
import { blogRegistry } from '../registry/BlogRegistry';
import { seoRegistry } from '../registry/SEORegistry';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { FolderTree, Wrench, BookOpen, Layers, Scale, User, Rss, FileCode, CheckCircle2 } from 'lucide-react';

export const HTMLSitemapPage: React.FC = () => {
  const tools = toolRegistry.getAllConfigs();
  const categories = categoryRegistry.getAllCategories();
  const articles = blogRegistry.getAllArticles();
  const collections = blogRegistry.getAllCollections();
  const comparisons = blogRegistry.getAllComparisons();
  const authors = blogRegistry.getAllAuthors();

  const seoPackage = seoRegistry.generatePageSEOPackage(
    'HTML Sitemap & Directory Index',
    'Full structured index of all interactive tools, academic guides, tool collections, comparisons, author profiles, and sitemap XML feeds.',
    '/html-sitemap'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <SEOHead metadata={seoPackage} />

      <Breadcrumbs items={[{ label: 'HTML Sitemap' }]} />

      <div className="p-8 rounded-3xl bg-slate-900 text-white shadow-xl space-y-3">
        <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-blue-500 text-slate-950 inline-flex items-center gap-1">
          <FolderTree className="w-3.5 h-3.5" /> Full Index Architecture
        </span>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
          HTML Sitemap & Crawler Directory Index
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
          Comprehensive, flat hierarchy map enabling instant search bot traversal across 10,000+ programmatic tools, articles, and collection pages.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Interactive Tools Tree */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <Wrench className="w-4 h-4 text-blue-600" /> Interactive Tools ({tools.length})
          </h3>
          <ul className="space-y-2 text-xs">
            {tools.map((t) => (
              <li key={t.id}>
                <Link to={`/tool/${t.slug}`} className="text-slate-700 dark:text-slate-300 hover:text-blue-600 font-bold flex items-center gap-1.5 transition">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />
                  <span>{t.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Category Hubs Tree */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <FolderTree className="w-4 h-4 text-indigo-600" /> Category Hubs ({categories.length})
          </h3>
          <ul className="space-y-2 text-xs">
            {categories.map((c) => (
              <li key={c.id}>
                <Link to={`/category/${c.slug}`} className="text-slate-700 dark:text-slate-300 hover:text-indigo-600 font-bold flex items-center gap-1.5 transition">
                  <CheckCircle2 className="w-3 h-3 text-blue-500 shrink-0" />
                  <span>{c.name} Hub</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Blog Articles Tree */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <BookOpen className="w-4 h-4 text-emerald-600" /> Academic Guides ({articles.length})
          </h3>
          <ul className="space-y-2 text-xs">
            {articles.map((a) => (
              <li key={a.id}>
                <Link to={`/blog/${a.slug}`} className="text-slate-700 dark:text-slate-300 hover:text-emerald-600 font-bold flex items-center gap-1.5 transition">
                  <CheckCircle2 className="w-3 h-3 text-teal-500 shrink-0" />
                  <span className="line-clamp-1">{a.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Tool Collections */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <Layers className="w-4 h-4 text-amber-600" /> Tool Collections ({collections.length})
          </h3>
          <ul className="space-y-2 text-xs">
            {collections.map((col) => (
              <li key={col.id}>
                <Link to={`/collections/${col.slug}`} className="text-slate-700 dark:text-slate-300 hover:text-amber-600 font-bold flex items-center gap-1.5 transition">
                  <CheckCircle2 className="w-3 h-3 text-amber-500 shrink-0" />
                  <span>{col.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Tool Comparisons */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <Scale className="w-4 h-4 text-rose-600" /> Tool Comparisons ({comparisons.length})
          </h3>
          <ul className="space-y-2 text-xs">
            {comparisons.map((comp) => (
              <li key={comp.id}>
                <Link to={`/compare/${comp.slug}`} className="text-slate-700 dark:text-slate-300 hover:text-rose-600 font-bold flex items-center gap-1.5 transition">
                  <CheckCircle2 className="w-3 h-3 text-rose-500 shrink-0" />
                  <span className="line-clamp-1">{comp.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Authors & Technical Feeds */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <User className="w-4 h-4 text-sky-600" /> Authors & XML Feeds
          </h3>
          <div className="space-y-3 text-xs">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Editorial Staff:</span>
            {authors.map((auth) => (
              <Link key={auth.id} to={`/blog/author/${auth.slug}`} className="block text-slate-700 dark:text-slate-300 hover:text-sky-600 font-bold">
                {auth.name} ({auth.role})
              </Link>
            ))}

            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block pt-2">Bot Crawler Feeds:</span>
            <Link to="/seo-engine" className="inline-flex items-center gap-1 text-blue-600 font-bold hover:underline">
              <FileCode className="w-3.5 h-3.5" /> Interactive XML Sitemap & RSS Feed Inspector
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

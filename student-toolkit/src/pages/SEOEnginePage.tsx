import React, { useState } from 'react';
import { generateXmlSitemap, generateRssFeed, generateSitemapURLList } from '../lib/sitemapGenerator';
import { toolRegistry } from '../registry/ToolRegistry';
import { blogRegistry } from '../registry/BlogRegistry';
import { seoRegistry } from '../registry/SEORegistry';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { FileCode, Rss, CheckCircle2, Copy, Check, Search, ShieldCheck } from 'lucide-react';

export const SEOEnginePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sitemap' | 'rss' | 'urls'>('sitemap');
  const [copied, setCopied] = useState(false);

  const xmlSitemap = generateXmlSitemap();
  const rssFeed = generateRssFeed();
  const sitemapUrls = generateSitemapURLList();

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const activeText = activeTab === 'sitemap' ? xmlSitemap : rssFeed;

  const seoPackage = seoRegistry.generatePageSEOPackage(
    'Programmatic Technical SEO Engine & Feed Inspector',
    'Inspect auto-generated XML Sitemaps, RSS Feeds, schema structures, and URL crawl index entries.',
    '/seo-engine'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <SEOHead metadata={seoPackage} />

      <Breadcrumbs items={[{ label: 'SEO Engine Dashboard' }]} />

      {/* Header */}
      <div className="p-8 rounded-3xl bg-slate-900 text-white shadow-xl space-y-3">
        <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-emerald-400 text-slate-950 inline-flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5" /> Programmatic Crawl Control
        </span>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
          Technical SEO & Feed Inspector Engine
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
          Real-time dynamic generator for sitemap.xml, RSS 2.0 feeds, JSON-LD Schema graphs, and search bot indexing priorities.
        </p>
      </div>

      {/* Metrics Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Indexed URLs</span>
          <div className="text-2xl font-black text-blue-600">{sitemapUrls.length}</div>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Tools Indexed</span>
          <div className="text-2xl font-black text-indigo-600">{toolRegistry.getAllConfigs().length}</div>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Articles Indexed</span>
          <div className="text-2xl font-black text-emerald-600">{blogRegistry.getAllArticles().length}</div>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Crawl Health Score</span>
          <div className="text-2xl font-black text-amber-500">100%</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('sitemap')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
            activeTab === 'sitemap' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          <FileCode className="w-3.5 h-3.5" /> XML Sitemap (sitemap.xml)
        </button>
        <button
          onClick={() => setActiveTab('rss')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
            activeTab === 'rss' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          <Rss className="w-3.5 h-3.5" /> RSS Feed (feed.xml)
        </button>
        <button
          onClick={() => setActiveTab('urls')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
            activeTab === 'urls' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          <Search className="w-3.5 h-3.5" /> Indexed URL Registry
        </button>
      </div>

      {/* Content Inspector */}
      {activeTab === 'urls' ? (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Crawl Index Entries ({sitemapUrls.length})</h3>
          <div className="max-h-96 overflow-y-auto space-y-2 pr-2">
            {sitemapUrls.map((item, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between text-xs font-mono">
                <span className="text-blue-600 font-bold truncate max-w-md">{item.loc}</span>
                <div className="flex items-center gap-3 text-slate-400 text-[10px]">
                  <span>Freq: {item.changefreq}</span>
                  <span>Priority: {item.priority.toFixed(2)}</span>
                  <span>Lastmod: {item.lastmod}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="p-6 rounded-3xl bg-slate-950 text-emerald-400 font-mono text-xs shadow-2xl relative space-y-4 border border-slate-800">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-slate-400 text-[11px]">
              Generated {activeTab === 'sitemap' ? 'sitemap.xml' : 'feed.xml'} output
            </span>
            <button
              onClick={() => handleCopy(activeText)}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-bold transition flex items-center gap-1"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy XML'}</span>
            </button>
          </div>

          <pre className="max-h-112 overflow-y-auto overflow-x-auto whitespace-pre leading-relaxed text-[11px] text-emerald-300">
            {activeText}
          </pre>
        </div>
      )}
    </div>
  );
};

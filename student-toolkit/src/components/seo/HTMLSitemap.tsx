import React, { useState } from 'react';
import { Search, Layers, ShieldCheck, ExternalLink, Globe, FileText, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../../config/categories';
import { TOPIC_CLUSTERS } from '../../lib/seo/programmaticSeo';
import { ToolConfig } from '../../types';
import { SITE_CONFIG } from '../../config/siteConfig';

export interface HTMLSitemapProps {
  tools: ToolConfig[];
  onSelectTool?: (slug: string) => void;
}

export const HTMLSitemap: React.FC<HTMLSitemapProps> = ({ tools, onSelectTool }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = Object.values(CATEGORIES);

  const filteredTools = tools.filter((t) => {
    const matchesCategory = selectedCategory === 'all' || t.category === selectedCategory;
    const matchesSearch =
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div id="html-sitemap-engine-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/60 text-cyan-300 text-xs font-semibold tracking-wide uppercase">
          <Globe className="w-3.5 h-3.5" />
          <span>Programmatic Index • 250+ Pages Architecture</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          HTML Site Directory &amp; Crawl Map
        </h1>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          Full index of all programmatic student tools, category hubs, topic clusters, and technical sitemap feeds.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between p-4 bg-slate-900/80 border border-slate-800 rounded-2xl backdrop-blur-md">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search sitemap pages..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
          />
        </div>

        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              selectedCategory === 'all'
                ? 'bg-cyan-500 text-slate-950 font-semibold'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-cyan-500 text-slate-950 font-semibold'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Topic Clusters Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-cyan-400" />
          <h2 className="text-xl font-bold text-white">Programmatic Topic Clusters</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {TOPIC_CLUSTERS.map((cluster) => (
            <div
              key={cluster.id}
              className="p-5 bg-slate-900/60 border border-slate-800 rounded-2xl hover:border-slate-700 transition-all space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800/60">
                  {cluster.categoryId}
                </span>
                <span className="text-xs text-slate-500 font-mono">Pillar Hub</span>
              </div>
              <h3 className="font-semibold text-slate-100 text-base">{cluster.pillarName}</h3>
              <p className="text-xs text-slate-400 line-clamp-2">{cluster.description}</p>
              <div className="pt-2 border-t border-slate-800/80">
                <div className="text-[11px] font-medium text-slate-400 mb-1">Long-Tail Targets:</div>
                <div className="flex flex-wrap gap-1.5">
                  {cluster.longTailVariations.slice(0, 2).map((lt, idx) => (
                    <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {lt}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categorized Tools Grid */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Indexed Tool Pages ({filteredTools.length})</h2>
          <span className="text-xs text-slate-400">Target Scale: 250+ Pages</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTools.map((tool) => {
            const category = CATEGORIES[tool.category];
            const url = `/${category ? category.slug : tool.category}/${tool.slug}`;

            return (
              <div
                key={tool.id}
                className="p-4 bg-slate-900/40 border border-slate-800/80 rounded-xl hover:border-cyan-500/50 hover:bg-slate-900 transition-all group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-cyan-400">
                    {category ? category.name : tool.category}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">v{tool.version}</span>
                </div>
                <h3 className="font-semibold text-slate-200 group-hover:text-cyan-400 transition-colors">
                  <a
                    href={url}
                    onClick={(e) => {
                      if (onSelectTool) {
                        e.preventDefault();
                        onSelectTool(tool.slug);
                      }
                    }}
                    className="flex items-center justify-between"
                  >
                    <span>{tool.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-600 group-hover:text-cyan-400 transition-colors" />
                  </a>
                </h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">{tool.shortDescription}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Technical Sitemaps Feeds Section */}
      <section className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-4">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-cyan-400" />
          <h2 className="text-lg font-bold text-white">XML Technical Sitemaps Feeds</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: 'sitemap.xml', desc: 'Sitemap Index', href: '/sitemap.xml' },
            { label: 'sitemap-tools.xml', desc: 'Tool Pages', href: '/sitemap-tools.xml' },
            { label: 'sitemap-categories.xml', desc: 'Category Hubs', href: '/sitemap-categories.xml' },
            { label: 'sitemap-pages.xml', desc: 'Static Pages', href: '/sitemap-pages.xml' },
            { label: 'sitemap-images.xml', desc: 'Image Assets', href: '/sitemap-images.xml' },
            { label: 'sitemap-news.xml', desc: 'News Feed', href: '/sitemap-news.xml' },
          ].map((feed, idx) => (
            <a
              key={idx}
              href={feed.href}
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-slate-950 border border-slate-800 rounded-xl hover:border-cyan-500/50 transition-colors text-center group"
            >
              <div className="font-mono text-xs font-semibold text-slate-200 group-hover:text-cyan-400 truncate">
                {feed.label}
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5">{feed.desc}</div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};

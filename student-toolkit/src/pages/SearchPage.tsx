import React, { useState } from 'react';
import { toolRegistry } from '../tools';
import { CATEGORY_LIST } from '../config/categories';
import { ToolCard } from '../components/common/ToolCard';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SEOHead } from '../components/common/SEOHead';
import { AdSlot } from '../components/common/AdSlot';
import { CategoryId } from '../types';
import { Search } from 'lucide-react';

export const SearchPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryId | 'all'>('all');

  const results = toolRegistry.searchTools(query, category);

  const seoMetadata = {
    title: `Search Student Tools | PadhakuKit`,
    metaDescription: `Search academic tools including GPA calculators, word counters, essay outliners, and study flashcards.`,
    keywords: `search student tools, gpa calculator search, essay tool search`,
    canonicalUrl: `https://studenttoolkit.app/search`,
    ogTitle: `Search Student Tools`,
    ogDescription: `Search free academic tools.`,
    ogUrl: `https://studenttoolkit.app/search`,
    twitterTitle: `Search Student Tools`,
    twitterDescription: `Search free student tools.`,
    schemas: [],
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <SEOHead metadata={seoMetadata} />
      <Breadcrumbs items={[{ label: 'Search Tools' }]} />

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
          Global Tool Search & Index
        </h1>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by tool name, tag, or keyword..."
              className="w-full text-sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl pl-11 pr-4 py-2.5 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as CategoryId | 'all')}
            className="text-sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-2.5 text-slate-900 dark:text-slate-100"
          >
            <option value="all">All Categories</option>
            {CATEGORY_LIST.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
          Results ({results.length})
        </h2>

        {results.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((tool) => (
              <ToolCard key={tool.config.id} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="p-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-center text-slate-500">
            <p className="text-base font-bold">No tools matching your query</p>
            <p className="text-xs mt-1">Try clearing your filters or searching for terms like "GPA", "essay", or "PDF".</p>
          </div>
        )}
      </div>
      <AdSlot name="bottom" />
    </div>
  );
};

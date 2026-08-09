import React, { useState } from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SearchModal } from '../components/common/SearchModal';
import { RegisteredTool } from '../tools';
import { ToolCategory } from '../types';
import { Search, Grid } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { ToolCard } from '../components/common/ToolCard';
import { FAQSection } from '../components/common/FAQSection';

export interface CategoryLayoutProps {
  category: ToolCategory;
  tools: RegisteredTool[];
}

export const CategoryLayout: React.FC<CategoryLayoutProps> = ({ category, tools }) => {
  const [filterQuery, setFilterQuery] = useState('');

  const CatIcon = (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[category.iconName] || Grid;

  const filteredTools = tools.filter((t) => {
    return (
      t.config.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
      t.config.shortDescription.toLowerCase().includes(filterQuery.toLowerCase())
    );
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors">
      <Header showRibbon={true} />
      <SearchModal />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <Breadcrumbs
          items={[
            { label: 'Home', path: '/' },
            { label: category.name },
          ]}
        />

        {/* Category Hero Banner */}
        <div className="p-8 sm:p-12 rounded-3xl bg-linear-to-br from-blue-900 via-indigo-900 to-slate-900 text-white shadow-2xl relative overflow-hidden space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shrink-0">
              <CatIcon className="w-8 h-8 text-blue-300" />
            </div>
            <div>
              <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest bg-blue-500/30 text-blue-300 border border-blue-400/30">
                {tools.length} Programmatic Tools
              </span>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight mt-1">
                {category.name} Hub
              </h1>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            {category.description} Explore our high-accuracy, 100% private, client-side toolkit designed specifically for high school, college, and graduate students.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={`Filter in ${category.name}...`}
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 text-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="text-xs text-slate-500 font-semibold">
            Showing <span className="text-blue-600 dark:text-blue-400 font-bold">{filteredTools.length}</span> of {tools.length} tools
          </div>
        </div>

        {/* Tool Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.config.id} tool={tool} />
          ))}
        </div>

        {/* Category FAQ */}
        <FAQSection title={`${category.name} FAQ`} items={[]} />
      </main>

      <Footer />
    </div>
  );
};

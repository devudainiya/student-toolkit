import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORY_LIST } from '../../config/categories';
import { toolRegistry } from '../../tools';
import { Search, Sparkles, ArrowRight, Grid, Zap, Shield, BookOpen } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

export interface MegaMenuProps {
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ onClose }) => {
  const [activeCategory, setActiveCategory] = useState<string>(CATEGORY_LIST[0]?.id || 'calculators');
  const [filterQuery, setFilterQuery] = useState('');

  const toolsInCategory = toolRegistry.getToolsByCategory(activeCategory as any);
  const filteredTools = toolsInCategory.filter((t) =>
    t.config.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
    t.config.shortDescription.toLowerCase().includes(filterQuery.toLowerCase())
  );

  const popularTools = toolRegistry.getPopularTools().slice(0, 4);

  return (
    <div
      className="fixed top-16 left-0 right-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-200 max-h-[calc(100vh-5rem)] overflow-y-auto"
      onMouseLeave={onClose}
    >
      <div className="max-w-7xl mx-auto p-6 grid grid-cols-12 gap-6">
        
        {/* Left Column: Category Navigation Tabs */}
        <div className="col-span-12 md:col-span-3 border-r border-slate-100 dark:border-slate-800 pr-4 space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1 mb-2 flex items-center justify-between">
            <span>Categories (250+ Tools)</span>
            <span className="font-mono text-[10px] bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-slate-500">
              5 Suite Hubs
            </span>
          </div>

          {CATEGORY_LIST.map((cat) => {
            const isActive = activeCategory === cat.id;
            const CatIcon = (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[cat.iconName] || Grid;
            const count = toolRegistry.getToolsByCategory(cat.id).length;

            return (
              <button
                key={cat.id}
                onMouseEnter={() => setActiveCategory(cat.id)}
                onClick={() => setActiveCategory(cat.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl transition flex items-center justify-between group ${
                  isActive
                    ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-500/20'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                }`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <CatIcon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-blue-500'}`} />
                  <span className="text-xs truncate">{cat.name}</span>
                </div>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                    isActive ? 'bg-blue-700 text-blue-100' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}

          <div className="pt-3 mt-3 border-t border-slate-100 dark:border-slate-800">
            <Link
              to="/html-sitemap"
              onClick={onClose}
              className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <span>View Full HTML Sitemap</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Center Column: Filtered Tools in Category */}
        <div className="col-span-12 md:col-span-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Filter tools in category..."
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-500"
              />
            </div>
            <Link
              to={`/${activeCategory}`}
              onClick={onClose}
              className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline shrink-0 flex items-center gap-1"
            >
              <span>Category Hub</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-2 max-h-[300px] overflow-y-auto pr-1">
            {filteredTools.length > 0 ? (
              filteredTools.map(({ config }) => {
                const IconComp = (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[config.iconName] || LucideIcons.Wrench;

                return (
                  <Link
                    key={config.id}
                    to={`/${config.category}/${config.slug}`}
                    onClick={onClose}
                    className="p-2.5 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/50 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition group flex items-start gap-2.5"
                  >
                    <div className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5">
                      <IconComp className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition leading-snug">
                        {config.name}
                      </div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                        {config.shortDescription}
                      </div>
                    </div>
                  </Link>
                );
              })
            ) : (
              <div className="col-span-2 py-8 text-center text-xs text-slate-500">
                No tools matching "{filterQuery}" in this category.
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Featured & Popular Spotlight */}
        <div className="col-span-12 md:col-span-3 border-l border-slate-100 dark:border-slate-800 pl-4 space-y-3">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Popular Highlights</span>
          </div>

          <div className="space-y-2">
            {popularTools.map(({ config }) => (
              <Link
                key={config.id}
                to={`/${config.category}/${config.slug}`}
                onClick={onClose}
                className="block p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {config.name}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                  {config.shortDescription}
                </div>
              </Link>
            ))}
          </div>

          {/* Scale Architecture Banner */}
          <div className="p-3 rounded-xl bg-linear-to-br from-blue-900/30 to-indigo-900/30 border border-blue-800/40 space-y-1">
            <div className="text-[11px] font-bold text-blue-300 flex items-center gap-1">
              <Zap className="w-3 h-3 text-amber-400" /> Enterprise Scale
            </div>
            <div className="text-[10px] text-slate-400 leading-tight">
              Dynamic indexing supports 1000+ programmatic tools with sub-millisecond search &amp; client-side privacy.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
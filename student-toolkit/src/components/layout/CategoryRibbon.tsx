import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CATEGORY_LIST } from '../../config/categories';
import { Grid, Sparkles, Layers } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

export const CategoryRibbon: React.FC = () => {
  const location = useLocation();

  return (
    <div className="bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200/80 dark:border-slate-800/80 py-2.5 px-4 sm:px-6 lg:px-8 overflow-x-auto no-scrollbar backdrop-blur-xs">
      <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-medium">
        <Link
          to="/"
          className={`px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 shrink-0 ${
            location.pathname === '/'
              ? 'bg-blue-600 text-white font-bold shadow-xs'
              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
          }`}
        >
          <Grid className="w-3.5 h-3.5" />
          <span>All 250+ Tools</span>
        </Link>

        {CATEGORY_LIST.map((cat) => {
          const isActive = location.pathname.startsWith(`/${cat.slug}`) || location.pathname.startsWith(`/${cat.id}`);
          const CatIcon = (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[cat.iconName] || Layers;

          return (
            <Link
              key={cat.id}
              to={`/${cat.slug}`}
              className={`px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 shrink-0 ${
                isActive
                  ? 'bg-blue-600 text-white font-bold shadow-xs'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
              }`}
            >
              <CatIcon className="w-3.5 h-3.5 text-blue-500" />
              <span>{cat.name}</span>
            </Link>
          );
        })}

        <Link
          to="/html-sitemap"
          className="px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 shrink-0 bg-amber-500/10 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-500/30 font-semibold hover:bg-amber-500/20"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Full Crawl Directory</span>
        </Link>
      </div>
    </div>
  );
};

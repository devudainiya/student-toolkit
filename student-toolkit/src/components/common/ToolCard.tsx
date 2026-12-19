import React from 'react';
import { Link } from 'react-router-dom';
import { RegisteredTool } from '../../tools';
import { CATEGORIES } from '../../config/categories';
import { Clock, ArrowUpRight, Sparkles, Star } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

interface ToolCardProps {
  tool: RegisteredTool;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  const { config } = tool;
  const category = CATEGORIES[config.category];

  // Dynamically render icon from Lucide
  const IconComponent = (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[config.iconName] || LucideIcons.Wrench;

  return (
    <Link
      to={`/${category ? category.slug : config.category}/${config.slug}`}
      className="group relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 hover:border-blue-500/50 dark:hover:border-blue-400/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
            <IconComponent className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            {category ? category.name : config.category}
          </span>

          <div className="flex items-center gap-1">
            {config.isPopular && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 flex items-center gap-0.5">
                <Star className="w-3 h-3 fill-amber-500 text-amber-500" /> Popular
              </span>
            )}
            {config.isTrending && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 flex items-center gap-0.5">
                <Sparkles className="w-3 h-3 text-indigo-500" /> AI Ready
              </span>
            )}
          </div>
        </div>

        {/* Title & Arrow */}
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition flex items-center justify-between gap-2">
          <span>{config.name}</span>
          <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition shrink-0" />
        </h3>

        {/* Description */}
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
          {config.shortDescription}
        </p>
      </div>

      {/* Footer Info */}
      <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3 text-slate-400" /> {config.estimatedTime || 'Instant'}
        </span>

        <span className="font-mono text-slate-400 text-[10px]">
          v{config.version}
        </span>
      </div>
    </Link>
  );
};

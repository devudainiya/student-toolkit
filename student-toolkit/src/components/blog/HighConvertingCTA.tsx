import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, ArrowRight, Star } from 'lucide-react';
import { toolRegistry } from '../../registry/ToolRegistry';

interface HighConvertingCTAProps {
  toolId?: string;
  category?: string;
}

export const HighConvertingCTA: React.FC<HighConvertingCTAProps> = ({ toolId, category }) => {
  const targetTool = toolId
    ? toolRegistry.getTool(toolId)
    : toolRegistry.getPopularTools()[0];

  if (!targetTool) return null;

  const { config } = targetTool;

  return (
    <div className="p-6 rounded-3xl bg-linear-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border border-indigo-900/50 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
      <div className="space-y-2 max-w-xl relative z-10">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-amber-500 text-slate-950 flex items-center gap-1">
            <Zap className="w-3 h-3 fill-slate-950" /> Recommended Tool
          </span>
          <span className="text-[10px] text-indigo-300 font-bold flex items-center gap-1">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {config.seo?.ratingValue || 4.9} Rating
          </span>
        </div>

        <h3 className="text-lg sm:text-xl font-black text-white leading-tight">
          Ready to put this into practice? Try {config.name}
        </h3>

        <p className="text-xs text-slate-300 leading-relaxed">
          {config.shortDescription}
        </p>
      </div>

      <Link
        to={`/tool/${config.slug}`}
        className="px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-black transition flex items-center gap-2 shrink-0 shadow-lg shadow-blue-600/30 group"
      >
        <span>Launch Free Tool</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
      </Link>
    </div>
  );
};

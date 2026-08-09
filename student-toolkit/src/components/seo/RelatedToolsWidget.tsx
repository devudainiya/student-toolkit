import React from 'react';
import { ArrowRight, ExternalLink, Sparkles, Layers } from 'lucide-react';
import { RelatedToolSuggestion } from '../../types/seo';
import { getInternalLinkingStrategy } from '../../lib/seo/programmaticSeo';

export interface RelatedToolsWidgetProps {
  currentToolId: string;
  suggestions: RelatedToolSuggestion[];
  onSelectTool?: (slug: string) => void;
}

export const RelatedToolsWidget: React.FC<RelatedToolsWidgetProps> = ({
  currentToolId,
  suggestions,
  onSelectTool,
}) => {
  const linkingStrategy = getInternalLinkingStrategy(currentToolId);

  return (
    <section id="related-tools-seo-cluster-widget" className="mt-12 pt-8 border-t border-slate-800">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-1">
            <Layers className="w-3.5 h-3.5" />
            <span>Programmatic Internal Linking & Topic Cluster</span>
          </div>
          <h3 className="text-xl font-bold text-slate-100">Related Tools & Study Workflows</h3>
        </div>

        {linkingStrategy.topicCluster && (
          <a
            href={linkingStrategy.clusterHubUrl}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors self-start sm:self-auto"
          >
            <span>Hub: {linkingStrategy.clusterHubLabel}</span>
            <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
          </a>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {suggestions.map((item) => (
          <div
            key={item.toolId}
            className="group relative bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl p-4 transition-all duration-200"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <h4 className="font-semibold text-slate-200 group-hover:text-cyan-400 transition-colors">
                <a
                  href={`/${item.category}/${item.slug}`}
                  onClick={(e) => {
                    if (onSelectTool) {
                      e.preventDefault();
                      onSelectTool(item.slug);
                    }
                  }}
                  className="before:absolute before:inset-0 focus:outline-none"
                  title={item.suggestedAnchorText}
                >
                  {item.name}
                </a>
              </h4>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950/60 text-cyan-300 border border-cyan-800/50">
                {Math.round(item.relevanceScore * 100)}% Match
              </span>
            </div>

            <p className="text-xs text-slate-400 line-clamp-2 mb-3">{item.shortDescription}</p>

            <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-800/60">
              <span className="text-slate-400 font-medium group-hover:text-slate-300 transition-colors flex items-center gap-1">
                {item.suggestedAnchorText}
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-600 group-hover:text-cyan-400 transition-colors" />
            </div>
          </div>
        ))}
      </div>

      {/* Topic Cluster Anchor Cloud */}
      <div className="mt-6 p-4 rounded-xl bg-slate-900/40 border border-slate-800/60">
        <div className="text-xs font-medium text-slate-400 mb-2 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Semantic Keywords & Cluster Anchor Suggestions</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {linkingStrategy.suggestedAnchors.map((anchor, i) => (
            <span
              key={i}
              className="text-xs px-2.5 py-1 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60"
            >
              {anchor}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

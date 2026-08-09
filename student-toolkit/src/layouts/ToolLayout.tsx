import React from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { SearchModal } from '../components/common/SearchModal';
import { RegisteredTool, toolRegistry } from '../tools';
import { useAuth } from '../context/AuthContext';
import { GlobalToolBar } from '../components/common/GlobalToolBar';
import { Heart, Share2, Shield, Sparkles, CheckCircle, ArrowRight } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { Link } from 'react-router-dom';

export interface ToolLayoutProps {
  tool: RegisteredTool;
  children: React.ReactNode;
}

export const ToolLayout: React.FC<ToolLayoutProps> = ({ tool, children }) => {
  const { config } = tool;
  const { isFavorite, toggleFavorite } = useAuth();
  const favorited = isFavorite(config.id);

  const IconComp = (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[config.iconName] || LucideIcons.Wrench;

  // Find related tools in same category
  const relatedTools = toolRegistry
    .getToolsByCategory(config.category)
    .filter((t) => t.config.id !== config.id)
    .slice(0, 4);

  const handleCopyShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      alert('Tool link copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors">
      <Header showRibbon={true} />
      <SearchModal />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Breadcrumb Header */}
        <Breadcrumbs
          items={[
            { label: 'Home', path: '/' },
            { label: config.category.toUpperCase(), path: `/${config.category}` },
            { label: config.name },
          ]}
        />

        {/* Tool Header Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-linear-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/20 shrink-0">
                <IconComp className="w-7 h-7" />
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase font-extrabold bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                    {config.category}
                  </span>
                  {config.badges?.map((badge, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-400 border border-amber-300 dark:border-amber-800"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100">
                  {config.name}
                </h1>

                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
                  {config.shortDescription}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => toggleFavorite(config.id)}
                className={`p-2.5 rounded-xl border transition flex items-center gap-1.5 text-xs font-bold ${
                  favorited
                    ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
                }`}
                title="Save to Favorites"
              >
                <Heart className={`w-4 h-4 ${favorited ? 'fill-rose-500 text-rose-500' : ''}`} />
                <span className="hidden sm:inline">{favorited ? 'Saved' : 'Save'}</span>
              </button>

              <button
                onClick={handleCopyShare}
                className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 transition flex items-center gap-1.5 text-xs font-bold"
                title="Share Tool"
              >
                <Share2 className="w-4 h-4 text-blue-500" />
                <span className="hidden sm:inline">Share</span>
              </button>
            </div>

          </div>

          {/* Key Trust Signals */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-4 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
              <Shield className="w-3.5 h-3.5" /> 100% Private Client Calculation
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-blue-500" /> Instant Results
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Free Forever
            </span>
          </div>
        </div>

        {/* Universal Tool Capabilities Toolbar */}
        <GlobalToolBar toolId={config.id} toolName={config.name} category={config.category} />

        {/* Main Workspace Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">
            <ErrorBoundary>{children}</ErrorBoundary>
          </div>

          {/* Sidebar: Related Tools & Instructions */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Detailed Description & How-To */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
                About {config.name}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {config.longDescription}
              </p>

              {config.features && config.features.length > 0 && (
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  <span className="text-[11px] font-bold text-slate-500 block">Key Capabilities:</span>
                  <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                    {config.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Related Tools Cluster */}
            {relatedTools.length > 0 && (
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
                  Related {config.category.toUpperCase()} Tools
                </h3>
                <div className="space-y-2">
                  {relatedTools.map(({ config: relConfig }) => (
                    <Link
                      key={relConfig.id}
                      to={`/${relConfig.category}/${relConfig.slug}`}
                      className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center justify-between group text-xs font-semibold"
                    >
                      <div>
                        <div className="text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                          {relConfig.name}
                        </div>
                        <div className="text-[10px] text-slate-400 line-clamp-1">
                          {relConfig.shortDescription}
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

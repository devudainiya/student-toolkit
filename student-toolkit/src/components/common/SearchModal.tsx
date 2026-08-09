import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSearch } from '../../context/SearchContext';
import { CATEGORY_LIST } from '../../config/categories';
import { toolRegistry } from '../../tools';
import { Search, X, Command, Sparkles, ArrowRight, Clock, Trash2, Key } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

export const SearchModal: React.FC = () => {
  const {
    isOpen,
    closeSearch,
    query,
    setQuery,
    selectedCategory,
    setSelectedCategory,
    results,
    recentSearches,
    addRecentSearch,
  } = useSearch();

  const navigate = useNavigate();
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const resultsContainerRef = useRef<HTMLDivElement>(null);

  // Reset selected index when query or results change
  useEffect(() => {
    setSelectedIndex(0);
  }, [query, selectedCategory]);

  // Handle Keyboard Navigation within search modal
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev < results.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : results.length - 1));
      } else if (e.key === 'Enter') {
        if (results.length > 0 && results[selectedIndex]) {
          e.preventDefault();
          const { config } = results[selectedIndex];
          handleSelectTool(config.category, config.slug, config.name);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, results, selectedIndex]);

  if (!isOpen) return null;

  const handleSelectTool = (categorySlug: string, toolSlug: string, toolName: string) => {
    addRecentSearch(toolName);
    closeSearch();
    navigate(`/${categorySlug}/${toolSlug}`);
  };

  // Helper to highlight matching text query
  const renderHighlightedText = (text: string, highlight: string) => {
    if (!highlight.trim()) return text;
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return (
      <>
        {parts.map((part, i) =>
          part.toLowerCase() === highlight.toLowerCase() ? (
            <mark key={i} className="bg-amber-200 dark:bg-amber-900/80 text-slate-900 dark:text-amber-100 rounded px-0.5">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-blue-500 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 250+ student tools (e.g. GPA, word counter, essay outline, PDF)..."
            autoFocus
            className="w-full text-base bg-transparent border-none focus:outline-none text-slate-900 dark:text-slate-100 placeholder:text-slate-400 font-medium"
          />
          <div className="flex items-center gap-1.5 shrink-0">
            <kbd className="hidden sm:inline-flex items-center gap-0.5 text-[10px] font-mono px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700">
              <Command className="w-3 h-3" /> K
            </kbd>
            <button
              onClick={closeSearch}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Category Quick Filter Tabs */}
        <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-800/30 flex items-center gap-1.5 overflow-x-auto no-scrollbar text-xs">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-lg font-medium transition whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            All Categories
          </button>
          {CATEGORY_LIST.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg font-medium transition whitespace-nowrap ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Results Container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={resultsContainerRef}>
          {/* Query Results */}
          {query.trim().length > 0 ? (
            results.length > 0 ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2">
                  <span>Found {results.length} matching tools</span>
                  <span className="font-mono text-[10px] text-slate-400">Use ↑ ↓ to navigate, Enter to open</span>
                </div>

                {results.map(({ config }, index) => {
                  const IconComp = (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[config.iconName] || LucideIcons.Wrench;
                  const isSelected = index === selectedIndex;

                  return (
                    <button
                      key={config.id}
                      onClick={() => handleSelectTool(config.category, config.slug, config.name)}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`w-full text-left p-3.5 rounded-xl transition flex items-start justify-between gap-3 border ${
                        isSelected
                          ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-500/50 shadow-xs'
                          : 'border-transparent hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:border-slate-200 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${isSelected ? 'bg-blue-600 text-white' : 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400'}`}>
                          <IconComp className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug">
                            {renderHighlightedText(config.name, query)}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                            {renderHighlightedText(config.shortDescription, query)}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className={`w-4 h-4 shrink-0 mt-1 transition ${isSelected ? 'text-blue-600 translate-x-1' : 'text-slate-400'}`} />
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="py-12 text-center text-slate-500 space-y-2">
                <p className="text-sm font-semibold">No matching tools found for "{query}"</p>
                <p className="text-xs">Try searching for keywords like "GPA", "essay", "flashcard", "PDF", or "LaTeX".</p>
              </div>
            )
          ) : (
            /* Recent & Popular Default State */
            <div className="space-y-5">
              {recentSearches.length > 0 && (
                <div>
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-2">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-blue-500" /> Recent Searches
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((term, i) => (
                      <button
                        key={i}
                        onClick={() => setQuery(term)}
                        className="text-xs px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-2 block flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-500" /> Trending &amp; Popular Tools
                </span>
                <div className="space-y-1">
                  {toolRegistry.getPopularTools().map(({ config }) => (
                    <button
                      key={config.id}
                      onClick={() => handleSelectTool(config.category, config.slug, config.name)}
                      className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200"
                    >
                      <span>{config.name}</span>
                      <span className="text-[10px] font-mono text-blue-600 dark:text-blue-400 uppercase bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded">
                        {config.category}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Search Modal Footer */}
        <div className="p-3 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border text-[9px]">ESC</kbd> Close
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border text-[9px]">↵</kbd> Select
            </span>
          </div>
          <span className="font-mono text-[10px] text-blue-600 dark:text-blue-400 font-bold">
            250+ Indexed Tools
          </span>
        </div>

      </div>
    </div>
  );
};

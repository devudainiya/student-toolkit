import React from 'react';
import { Card, Badge } from './Card';
import { Button } from './Button';
import { Search, ArrowRight, Sparkles } from 'lucide-react';

export interface SearchResultItem {
  id: string;
  title: string;
  description: string;
  category: string;
  url: string;
  matchScore?: number;
}

export const SearchResults: React.FC<{
  query: string;
  results: SearchResultItem[];
  onResultClick?: (item: SearchResultItem) => void;
}> = ({ query, results, onResultClick }) => {
  return (
    <div className="space-y-4 max-w-3xl mx-auto">
      <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
        <div>
          Showing results for <span className="font-bold text-slate-900 dark:text-slate-100">"{query}"</span>
        </div>
        <div>{results.length} tools found</div>
      </div>

      <div className="space-y-3">
        {results.map((item) => (
          <Card
            key={item.id}
            variant="hoverable"
            className="p-5 flex items-start justify-between gap-4 cursor-pointer"
            onClick={() => onResultClick && onResultClick(item)}
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <Badge variant="purple">{item.category}</Badge>
                {item.matchScore && (
                  <span className="text-[10px] font-mono text-emerald-500 font-bold">
                    {Math.round(item.matchScore * 100)}% match
                  </span>
                )}
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                {item.title}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                {item.description}
              </p>
            </div>

            <Button variant="ghost" size="xs" iconRight={<ArrowRight className="w-3.5 h-3.5" />}>
              Open
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};

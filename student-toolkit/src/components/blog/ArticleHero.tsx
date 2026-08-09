import React from 'react';
import { Article } from '../../types';
import { Clock, Eye, Calendar, Sparkles, User } from 'lucide-react';
import { SocialShareButtons } from './SocialShareButtons';

interface ArticleHeroProps {
  article: Article;
}

export const ArticleHero: React.FC<ArticleHeroProps> = ({ article }) => {
  return (
    <header className="space-y-6 pb-6 border-b border-slate-200 dark:border-slate-800">
      {/* Article Badges */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
          {article.category}
        </span>
        <span className="px-3 py-1 rounded-lg text-xs font-extrabold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200/50 dark:border-indigo-800/50 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-indigo-500" /> {article.articleType}
        </span>
      </div>

      {/* Main Title & Subtitle */}
      <div className="space-y-3">
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
          {article.title}
        </h1>
        {article.subtitle && (
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
            {article.subtitle}
          </p>
        )}
      </div>

      {/* Author & Timestamp Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-4 px-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <img
            src={article.author.avatar}
            alt={article.author.name}
            className="w-10 h-10 rounded-xl object-cover ring-2 ring-blue-500/20"
          />
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1">
              <User className="w-3.5 h-3.5 text-blue-600" /> {article.author.name}
            </div>
            <div className="text-[10px] text-slate-500 font-medium line-clamp-1">
              {article.author.role}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-500 font-medium">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-slate-400" /> {article.publishDate}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" /> {article.readTime}
          </span>
          {article.views && (
            <span className="flex items-center gap-1 bg-slate-200/60 dark:bg-slate-800 px-2.5 py-1 rounded-md text-[10px] font-bold text-slate-700 dark:text-slate-300">
              <Eye className="w-3 h-3 text-slate-500" /> {article.views.toLocaleString()} reads
            </span>
          )}
        </div>

        <SocialShareButtons title={article.title} />
      </div>

      {/* Featured Cover Image */}
      {article.featuredImage && (
        <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-16/9 max-h-112 border border-slate-200 dark:border-slate-800">
          <img
            src={article.featuredImage}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
    </header>
  );
};

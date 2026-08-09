import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight } from 'lucide-react';
import { blogRegistry } from '../../../../registry/BlogRegistry';
import { BlogSuggestion } from '../../types';

interface BlogSuggestionsWidgetProps {
  customSuggestions?: BlogSuggestion[];
  category?: string;
  tags?: string[];
}

export const BlogSuggestionsWidget: React.FC<BlogSuggestionsWidgetProps> = ({
  customSuggestions,
  category,
  tags,
}) => {
  let articles = blogRegistry.getAllArticles();

  if (category) {
    const matched = articles.filter((a) => a.category === category);
    if (matched.length > 0) articles = matched;
  }

  const suggestedBlogs = customSuggestions || articles.slice(0, 3).map((a) => ({
    title: a.title,
    slug: a.slug,
    excerpt: a.excerpt,
    readTime: a.readTime,
  }));

  if (suggestedBlogs.length === 0) return null;

  return (
    <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-blue-600" /> Recommended Educational Guides
        </h3>
        <Link
          to="/blog"
          className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
        >
          View All <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {suggestedBlogs.map((blog, idx) => (
          <Link
            key={idx}
            to={`/blog/${blog.slug}`}
            className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-blue-500 hover:shadow-md transition group flex flex-col justify-between space-y-3"
          >
            <div className="space-y-1.5">
              <span className="text-[10px] font-extrabold uppercase text-blue-600 dark:text-blue-400 tracking-wider">
                Guide
              </span>
              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100 group-hover:text-blue-600 transition line-clamp-2">
                {blog.title}
              </h4>
              <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                {blog.excerpt}
              </p>
            </div>

            <div className="flex items-center justify-between text-[11px] font-bold text-blue-600 dark:text-blue-400 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span>Read Article</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

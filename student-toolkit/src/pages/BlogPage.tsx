import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { blogRegistry } from '../registry/BlogRegistry';
import { seoRegistry } from '../registry/SEORegistry';
import { ArticleType } from '../types';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SEOHead } from '../components/common/SEOHead';
import { NewsletterBox } from '../components/blog/NewsletterBox';
import { BookOpen, Clock, ArrowRight, Search, TrendingUp, Sparkles, Filter, User } from 'lucide-react';

export const BlogPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');

  const allArticles = blogRegistry.getAllArticles();
  const popularArticles = blogRegistry.getPopularArticles(3);
  const featuredArticle = popularArticles[0] || allArticles[0];

  const filteredArticles = allArticles.filter((a) => {
    const matchesSearch =
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesType = selectedType === 'all' || a.articleType === selectedType;

    return matchesSearch && matchesType;
  });

  const articleTypes: Array<{ type: ArticleType | 'all'; label: string }> = [
    { type: 'all', label: 'All Articles' },
    { type: 'tutorial', label: 'Tutorials' },
    { type: 'how-to', label: 'How-To Guides' },
    { type: 'comparison', label: 'Comparisons' },
    { type: 'educational', label: 'Educational' },
    { type: 'ai-guide', label: 'AI Guides' },
    { type: 'pdf-guide', label: 'PDF Guides' },
    { type: 'writing-guide', label: 'Writing Guides' },
    { type: 'study-tip', label: 'Study Tips' },
  ];

  const seoPackage = seoRegistry.generatePageSEOPackage(
    'Academic Guides, AI Study Tips & Student Productivity Blog',
    'In-depth tutorials, PDF guides, AI essay outlining advice, and study habit breakdowns engineered for student success.',
    '/blog'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <SEOHead metadata={seoPackage} />

      <Breadcrumbs items={[{ label: 'Study Guides & Articles' }]} />

      {/* Main Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 dark:border-slate-800 pb-8">
        <div className="space-y-3 max-w-2xl">
          <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 inline-flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" /> Editorial Content Engine
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-slate-100 tracking-tight">
            Academic Guides & Study Insights
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            In-depth guides, AI prompting strategies, PDF tutorials, and cognitive study methods written by university educators and software engineers.
          </p>
        </div>

        {/* Quick Nav Links */}
        <div className="flex items-center gap-2 text-xs font-bold">
          <Link to="/blog/trending" className="px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 hover:bg-amber-100 transition flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> Trending
          </Link>
          <Link to="/blog/popular" className="px-3 py-2 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 hover:bg-blue-100 transition flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Popular
          </Link>
          <Link to="/collections" className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition">
            Tool Collections
          </Link>
        </div>
      </div>

      {/* Featured Hero Article */}
      {featuredArticle && !searchQuery && selectedType === 'all' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-linear-to-r from-blue-900 via-indigo-950 to-slate-900 text-white shadow-2xl relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-indigo-900/50">
          <div className="lg:col-span-7 space-y-4 relative z-10">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-400 text-slate-950">
                Featured Guide
              </span>
              <span className="text-xs text-indigo-200 font-bold uppercase tracking-wider">
                {featuredArticle.category}
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
              {featuredArticle.title}
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 line-clamp-3 leading-relaxed">
              {featuredArticle.excerpt}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 pt-2">
              <span className="flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-blue-400" /> {featuredArticle.author.name}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-blue-400" /> {featuredArticle.readTime}
              </span>
            </div>

            <Link
              to={`/blog/${featuredArticle.slug}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-black transition shadow-lg shadow-blue-600/30 mt-2"
            >
              <span>Read Full Featured Article</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {featuredArticle.featuredImage && (
            <div className="lg:col-span-5 relative z-10 rounded-2xl overflow-hidden shadow-xl aspect-16/10 border border-white/10">
              <img
                src={featuredArticle.featuredImage}
                alt={featuredArticle.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles by title or keyword..."
              className="w-full pl-10 pr-4 py-2 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
            <span className="text-xs font-bold text-slate-400 shrink-0 mr-1 flex items-center gap-1">
              <Filter className="w-3 h-3" /> Format:
            </span>
            {articleTypes.map((item) => (
              <button
                key={item.type}
                onClick={() => setSelectedType(item.type)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition ${
                  selectedType === item.type
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
            Published Articles ({filteredArticles.length})
          </h3>
        </div>

        {filteredArticles.length === 0 ? (
          <div className="py-16 text-center space-y-2 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
            <p className="text-sm font-bold text-slate-600 dark:text-slate-400">
              No articles found matching "{searchQuery}".
            </p>
            <p className="text-xs text-slate-400">Try searching for "GPA", "AI", "PDF", or "Flashcards".</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <div
                key={article.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs hover:shadow-xl transition-all duration-200 flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  {article.featuredImage && (
                    <div className="rounded-2xl overflow-hidden aspect-16/9 bg-slate-100 dark:bg-slate-800">
                      <img
                        src={article.featuredImage}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 rounded-md">
                      {article.category}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">
                      {article.articleType}
                    </span>
                  </div>

                  <h4 className="text-base font-extrabold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 transition leading-snug line-clamp-2">
                    {article.title}
                  </h4>

                  <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1 font-medium">
                    <Clock className="w-3.5 h-3.5" /> {article.readTime}
                  </span>
                  <Link
                    to={`/blog/${article.slug}`}
                    className="text-blue-600 font-bold flex items-center gap-1 group-hover:translate-x-1 transition"
                  >
                    Read Guide <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Newsletter Box */}
      <NewsletterBox />
    </div>
  );
};

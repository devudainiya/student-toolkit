import React, { useState, useEffect } from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SearchModal } from '../components/common/SearchModal';
import { Clock, Calendar, User, Share2, BookOpen, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface BlogLayoutProps {
  title: string;
  category: string;
  readTime: string;
  publishDate: string;
  author: { name: string; role: string; avatar?: string };
  children: React.ReactNode;
}

export const BlogLayout: React.FC<BlogLayoutProps> = ({
  title,
  category,
  readTime,
  publishDate,
  author,
  children,
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors">
      <Header showRibbon={false} />
      <SearchModal />

      {/* Reading Progress Indicator Bar */}
      <div className="fixed top-16 left-0 right-0 h-1 bg-slate-200 dark:bg-slate-800 z-30">
        <div
          className="h-full bg-blue-600 transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <Breadcrumbs
          items={[
            { label: 'Home', path: '/' },
            { label: 'Study Guides', path: '/blog' },
            { label: title },
          ]}
        />

        {/* Article Header */}
        <header className="p-8 sm:p-12 rounded-3xl bg-linear-to-br from-blue-900 to-indigo-950 text-white shadow-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-800/60 border border-blue-600/60 text-blue-300 text-xs font-extrabold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" /> {category}
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight max-w-4xl">
            {title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 pt-4 text-xs text-blue-200 border-t border-blue-800/80">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-700 font-bold flex items-center justify-center text-white">
                {author.name.charAt(0)}
              </div>
              <div>
                <span className="font-bold text-white block">{author.name}</span>
                <span className="text-[10px] text-blue-300">{author.role}</span>
              </div>
            </div>

            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-blue-400" /> {publishDate}
            </span>

            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-400" /> {readTime} read
            </span>
          </div>
        </header>

        {/* Body Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Article Body */}
          <article className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6 prose dark:prose-invert max-w-none">
            {children}
          </article>

          {/* Article Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Author Card */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Written By
              </h4>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold text-lg flex items-center justify-center shadow-md">
                  {author.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-sm text-slate-900 dark:text-slate-100">{author.name}</div>
                  <div className="text-xs text-slate-500">{author.role}</div>
                </div>
              </div>
            </div>

            {/* Newsletter CTA */}
            <div className="p-6 rounded-3xl bg-linear-to-br from-blue-600 to-indigo-600 text-white space-y-3 shadow-xl shadow-blue-500/20">
              <Sparkles className="w-6 h-6 text-amber-300" />
              <h4 className="font-black text-lg">Never miss an academic guide</h4>
              <p className="text-xs text-blue-100 leading-relaxed">
                Get weekly study guides, formula cheatsheets, and exam prep breakdowns straight to your inbox.
              </p>
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-blue-900 text-xs font-extrabold hover:bg-blue-50 transition"
              >
                <span>Subscribe Free</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
};

import React, { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { toolRegistry } from '../tools';
import { CATEGORY_LIST } from '../config/categories';
import { ToolCard } from '../components/common/ToolCard';
import { AdPlaceholder } from '../components/common/AdPlaceholder';
import { FAQSection } from '../components/common/FAQSection';
import { SEOHead } from '../components/common/SEOHead';
import { SITE_CONFIG } from '../config/siteConfig';
import { useSearch } from '../context/SearchContext';
import {
  GraduationCap,
  Sparkles,
  Search,
  ArrowRight,
  ShieldCheck,
  Zap,
  TrendingUp,
  Star,
  Clock,
  BookOpen,
  CheckCircle2,
  Users,
  Grid,
} from 'lucide-react';
import * as LucideIcons from 'lucide-react';

const HeroScene = lazy(() => import('../components/home/HeroScene'));

export const HomePage: React.FC = () => {
  const { openSearch } = useSearch();
  const popularTools = toolRegistry.getPopularTools();
  const allTools = toolRegistry.getAllTools();

  const featuredTools = allTools.slice(0, 3);
  const recentlyAddedTools = allTools.slice(1, 4);
  const trendingTools = popularTools;
  const topRatedTools = allTools.slice(0, 4);

  const articles = [
    {
      id: 'gpa-calculation-guide',
      title: 'How to Calculate College GPA: Step-by-Step Guide with Quality Points',
      category: 'Calculators',
      readTime: '5 min read',
      excerpt: 'Understand how letter grades convert to 4.0 quality points and calculate cumulative semester GPAs.',
    },
    {
      id: 'ai-essay-outline-tips',
      title: 'How to Use Gemini AI for Academic Essay Outlines and Thesis Statements',
      category: 'AI Assistants',
      readTime: '6 min read',
      excerpt: 'Use Google Gemini safely as a structural brainstorming companion while maintaining academic integrity.',
    },
    {
      id: 'spaced-repetition-study-method',
      title: 'The Science of Spaced Repetition and Digital Flashcards for Exam Prep',
      category: 'Study Habits',
      readTime: '7 min read',
      excerpt: 'Boost long-term retention by 200% with scheduled flashcard testing intervals.',
    },
  ];

  const seoMetadata = {
    title: `PadhakuKit | Free Calculators, PDF, AI & Study Tools for Students`,
    metaDescription: `All-in-one free academic toolkit for students. Instant GPA calculators, PDF tools, AI essay outliners, word counters, and flashcard creators.`,
    keywords: `padhakukit, gpa calculator, pdf merge, ai essay outliner, word counter, flashcards, academic tools`,
    canonicalUrl: SITE_CONFIG.domain,
    ogTitle: `PadhakuKit - Free Academic SaaS Suite`,
    ogDescription: `Free CGPA calculators, PDF tools, AI writing helpers and study planners for students.`,
    ogUrl: SITE_CONFIG.domain,
    twitterTitle: `PadhakuKit`,
    twitterDescription: `Free tools for students: calculators, PDF, AI and study planners.`,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_CONFIG.siteName,
        url: SITE_CONFIG.domain,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_CONFIG.domain}/search?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };

  return (
    <div className="space-y-16 pb-16">
      <SEOHead metadata={seoMetadata} />

      {/* Hero Section */}
      <section className="relative isolate overflow-hidden rounded-3xl bg-[#15123A] text-[#F7F5FF] w-[calc(100%-2rem)] max-w-7xl mx-auto">
        {/* Fallback glow, visible even if WebGL is unavailable */}
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_80%_at_80%_40%,rgba(139,124,255,0.28),transparent_70%)]" />
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
        {/* Keeps the text readable over the animation */}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#15123A] via-[#15123A]/80 to-[#15123A]/10 lg:via-[#15123A]/50" />

        <div className="relative px-6 py-14 sm:px-12 sm:py-20 lg:py-28 max-w-2xl">
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.05]">
            Every tool a student needs, free and in one place.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#D8D3F5] max-w-xl leading-relaxed">
            CGPA calculators, PDF and image tools, AI writing helpers and study planners. Nothing to install, no sign-up.
          </p>

          <button
            onClick={openSearch}
            aria-label={`Search all ${allTools.length} tools`}
            className="mt-8 w-full max-w-xl flex items-center justify-between gap-3 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/25 hover:border-[#FFC42E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC42E] px-4 py-4 text-left text-sm sm:text-base text-[#D8D3F5] transition"
          >
            <span className="flex items-center gap-3 min-w-0">
              <Search className="w-5 h-5 shrink-0 text-[#FFC42E]" />
              <span className="truncate">Search {allTools.length} tools: CGPA, merge PDF, essay outline</span>
            </span>
            <kbd className="hidden sm:inline-flex shrink-0 text-xs font-mono px-2 py-1 rounded-md bg-white/10 border border-white/20">Ctrl K</kbd>
          </button>

          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Browse tools by category">
            {CATEGORY_LIST.slice(0, 5).map((cat) => (
              <li key={cat.id}>
                <Link
                  to={`/${cat.slug}`}
                  className="inline-flex items-center min-h-11 px-4 rounded-full border border-white/25 text-sm hover:bg-[#FFC42E] hover:text-[#15123A] hover:border-[#FFC42E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC42E] transition"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Leaderboard Ad Placeholder */}
      <div className="max-w-7xl mx-auto px-4">
        <AdPlaceholder placement="header" format="leaderboard" />
      </div>

      {/* Popular Categories */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              Popular Categories
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Select a category to explore specialized student productivity software.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {CATEGORY_LIST.map((cat) => {
            const IconComp = (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[cat.iconName] || LucideIcons.Wrench;
            return (
              <Link
                key={cat.id}
                to={`/${cat.slug}`}
                className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 hover:border-blue-500/60 transition shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                  <span>{cat.badge}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition shrink-0" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Tools */}
      <section className="max-w-7xl mx-auto px-4 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" /> Featured Tools
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">High-impact student utilities engineered for speed and precision.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredTools.map((tool) => (
            <ToolCard key={tool.config.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Recently Added & Trending Tools */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recently Added */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-500" /> Recently Added
            </h3>
            <span className="text-[10px] font-mono text-slate-400">Fresh Release</span>
          </div>
          <div className="space-y-3">
            {recentlyAddedTools.map(({ config }) => (
              <Link
                key={config.id}
                to={`/${config.category}/${config.slug}`}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center justify-between group"
              >
                <div>
                  <div className="font-bold text-xs text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                    {config.name}
                  </div>
                  <div className="text-[10px] text-slate-500 line-clamp-1">{config.shortDescription}</div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition shrink-0" />
              </Link>
            ))}
          </div>
        </div>

        {/* Trending Tools */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-indigo-500" /> Trending This Week
            </h3>
            <span className="text-[10px] font-mono text-indigo-500 font-bold">Most Active</span>
          </div>
          <div className="space-y-3">
            {trendingTools.map(({ config }) => (
              <Link
                key={config.id}
                to={`/${config.category}/${config.slug}`}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center justify-between group"
              >
                <div>
                  <div className="font-bold text-xs text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                    {config.name}
                  </div>
                  <div className="text-[10px] text-slate-500 line-clamp-1">{config.shortDescription}</div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Top Rated Tools Grid */}
      <section className="max-w-7xl mx-auto px-4 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-400 fill-amber-400" /> Top Rated Tools
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">Highest rated by students and university teaching assistants.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {topRatedTools.map(({ config }) => (
            <Link
              key={config.id}
              to={`/${config.category}/${config.slug}`}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition space-y-2 group"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded">
                  {config.category}
                </span>
                <div className="flex items-center gap-0.5 text-amber-400 text-xs font-bold">
                  <Star className="w-3 h-3 fill-amber-400" /> 4.9
                </div>
              </div>
              <div className="font-bold text-xs text-slate-900 dark:text-slate-100 group-hover:text-blue-600 transition">
                {config.name}
              </div>
              <div className="text-[10px] text-slate-500 line-clamp-2">{config.shortDescription}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Articles */}
      <section className="max-w-7xl mx-auto px-4 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" /> Study Guides &amp; Insights
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">In-depth guides for college and high school academic strategy.</p>
          </div>
          <Link to="/blog" className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1">
            <span>View All Guides</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((art) => (
            <div
              key={art.id}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 flex flex-col justify-between shadow-xs hover:shadow-md transition"
            >
              <div className="space-y-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2.5 py-1 rounded-md">
                  {art.category}
                </span>
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 leading-snug">
                  {art.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {art.excerpt}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {art.readTime}
                </span>
                <Link to="/blog" className="text-blue-600 font-bold flex items-center gap-1 text-[11px] hover:underline">
                  Read <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Global FAQ Section */}
      <section className="max-w-7xl mx-auto px-4">
        <FAQSection
          title="PadhakuKit FAQ"
          items={[
            {
              question: 'Are all 250+ tools completely free?',
              answer: 'Yes! PadhakuKit provides 100% free access to all academic calculators, PDF utilities, AI generators, and study tools without mandatory signups.',
            },
            {
              question: 'Are my PDF files and data uploaded to external servers?',
              answer: 'No. Our PDF merger, extractor, and calculator tools run 100% client-side inside your browser memory for total privacy.',
            },
            {
              question: 'How does the Gemini AI feature work?',
              answer: 'AI features use server-side proxy routes to Google Gemini 3.6 Flash without exposing API keys or requiring client tokens.',
            },
          ]}
        />
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="p-8 sm:p-12 rounded-3xl bg-linear-to-r from-blue-600 via-indigo-600 to-blue-700 text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              Ready to elevate your GPA &amp; study efficiency?
            </h2>
            <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
              Join thousands of students calculating GPAs, converting PDFs, and outlining essays instantly. No signups required.
            </p>
          </div>

          <button
            onClick={openSearch}
            className="px-6 py-3.5 rounded-2xl bg-white text-blue-900 font-extrabold text-xs shadow-lg hover:bg-blue-50 transition flex items-center gap-2 shrink-0"
          >
            <Search className="w-4 h-4 text-blue-600" />
            <span>Launch Tool Search (Ctrl+K)</span>
          </button>
        </div>
      </section>
    </div>
  );
};

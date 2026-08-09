import React from 'react';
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
    title: `Student Toolkit | 250+ Free Calculators, PDF, AI & Study Tools`,
    metaDescription: `All-in-one free academic toolkit for students. Instant GPA calculators, PDF tools, AI essay outliners, word counters, and flashcard creators.`,
    keywords: `student toolkit, gpa calculator, pdf merge, ai essay outliner, word counter, flashcards, academic tools`,
    canonicalUrl: SITE_CONFIG.domain,
    ogTitle: `Student Toolkit - Free Academic SaaS Suite`,
    ogDescription: `Access 250+ free academic tools engineered for high school and college students.`,
    ogUrl: SITE_CONFIG.domain,
    twitterTitle: `Student Toolkit`,
    twitterDescription: `250+ free tools for academic success.`,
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
      <section className="relative overflow-hidden pt-8 pb-12 sm:pt-16 sm:pb-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5 text-blue-500" />
            <span>Enterprise Academic Platform — 250+ Tools Architecture</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
            Supercharge Your <span className="text-blue-600 dark:text-blue-400">Academic Workflow</span>
          </h1>

          <p className="mt-4 text-base sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Instant, free access to college GPA planners, client-side PDF utilities, Gemini AI essay assistants, word analyzers, and study flashcards.
          </p>

          {/* Large Hero Search Launcher */}
          <div className="mt-8 max-w-2xl mx-auto">
            <button
              onClick={openSearch}
              className="w-full bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-400 rounded-2xl p-4 shadow-lg hover:shadow-xl transition flex items-center justify-between text-slate-400 text-sm sm:text-base group"
            >
              <span className="flex items-center gap-3">
                <Search className="w-5 h-5 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform" />
                <span>Search 250+ student tools (e.g. "GPA", "PDF", "AI")...</span>
              </span>
              <kbd className="hidden sm:inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                Cmd + K
              </kbd>
            </button>
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-10 grid grid-cols-3 max-w-lg mx-auto gap-4 text-center">
            <div>
              <div className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">250+</div>
              <div className="text-[11px] font-medium text-slate-500">Indexed Tools</div>
            </div>
            <div className="border-x border-slate-200 dark:border-slate-800">
              <div className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">100%</div>
              <div className="text-[11px] font-medium text-slate-500">Free &amp; Private</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">45k+</div>
              <div className="text-[11px] font-medium text-slate-500">Active Students</div>
            </div>
          </div>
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
          title="Student Toolkit FAQ"
          items={[
            {
              question: 'Are all 250+ tools completely free?',
              answer: 'Yes! Student Toolkit provides 100% free access to all academic calculators, PDF utilities, AI generators, and study tools without mandatory signups.',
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

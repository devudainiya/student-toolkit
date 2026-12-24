import React, { Suspense, lazy, useRef } from 'react';
import { Link } from 'react-router-dom';
import { MotionConfig, motion, useScroll, useTransform } from 'motion/react';
import { toolRegistry } from '../tools';
import { CATEGORY_LIST } from '../config/categories';
import { ToolCard } from '../components/common/ToolCard';
import { FAQSection } from '../components/common/FAQSection';
import { SEOHead } from '../components/common/SEOHead';
import { SITE_CONFIG } from '../config/siteConfig';
import { useSearch } from '../context/SearchContext';
import { Reveal, Stagger, StaggerItem, ScrollProgressBar, HorizontalShowcase } from '../components/home/motion';
import { AdSlot } from '../components/common/AdSlot';
import { MOCK_EXAM_PAGES } from '../data/mockExamPages';
import { Search, ArrowRight, Clock, BookOpen, Sparkles } from 'lucide-react';
import { LucideIcons } from '../lib/icons';

const HeroScene = lazy(() => import('../components/home/HeroScene'));

const SectionHeader: React.FC<{ title: string; hint: string; action?: React.ReactNode }> = ({ title, hint, action }) => (
  <div className="flex items-end justify-between gap-4">
    <div>
      <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">{title}</h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xl">{hint}</p>
    </div>
    {action}
  </div>
);

export const HomePage: React.FC = () => {
  const { openSearch } = useSearch();
  const popularTools = toolRegistry.getPopularTools();
  const allTools = toolRegistry.getAllTools();

  const showcaseTools = allTools.slice(0, 6);
  const newTools = allTools.slice(1, 5);

  // Hero scroll effects: text drifts and fades, the 3D scene reacts to the same progress value
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const textY = useTransform(heroProgress, [0, 1], [0, 90]);
  const textOpacity = useTransform(heroProgress, [0, 0.75], [1, 0]);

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
      excerpt: 'Learn how scheduled flashcard reviews help you remember more with less cramming.',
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
    <MotionConfig reducedMotion="user">
      <div className="space-y-20 pb-20">
        <SEOHead metadata={seoMetadata} />
        <ScrollProgressBar />

        {/* Hero Section */}
        <section ref={heroRef} className="relative isolate overflow-hidden rounded-3xl bg-[#15123A] text-[#F7F5FF] w-[calc(100%-2rem)] max-w-7xl mx-auto">
          {/* Fallback glow, visible even if WebGL is unavailable */}
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_80%_at_80%_40%,rgba(139,124,255,0.28),transparent_70%)]" />
          <Suspense fallback={null}>
            <HeroScene progress={heroProgress} />
          </Suspense>
          {/* Keeps the text readable over the animation */}
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#15123A] via-[#15123A]/80 to-[#15123A]/10 lg:via-[#15123A]/50" />

          <motion.div style={{ y: textY, opacity: textOpacity }} className="relative px-6 py-14 sm:px-12 sm:py-20 lg:py-28 max-w-2xl">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.05]"
            >
              Every tool a student needs, free and in one place.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-base sm:text-lg text-[#D8D3F5] max-w-xl leading-relaxed"
            >
              CGPA calculators, PDF and image tools, AI writing helpers and study planners. Nothing to install, no sign-up.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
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
            </motion.div>
          </motion.div>
        </section>

        {/* Flagship: AI mock tests */}
        <section className="max-w-7xl mx-auto px-4">
          <Reveal>
            <div className="rounded-3xl border border-[#8B7CFF]/40 bg-gradient-to-br from-[#15123A] to-[#221E5A] text-[#F7F5FF] p-6 sm:p-10 grid lg:grid-cols-[1.2fr_1fr] gap-8 items-center">
              <div className="space-y-4">
                <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-[#FFC42E] text-[#15123A]">Our most-used tool</span>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">Free AI mock tests for your exam</h2>
                <p className="text-sm sm:text-base text-[#D8D3F5] leading-relaxed max-w-xl">
                  Pick JEE, NEET, UPSC, SSC, banking or any exam. Take a timed test in an exam-style screen, see which topics are weak, then retry only your mistakes.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link to="/mock-test" className="inline-flex items-center gap-2 min-h-12 px-6 rounded-2xl bg-[#FFC42E] text-[#15123A] font-bold text-sm hover:brightness-110 transition">
                    Start a mock test <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
              <ul className="grid grid-cols-2 gap-2" aria-label="Popular mock tests">
                {MOCK_EXAM_PAGES.slice(0, 6).map((p) => (
                  <li key={p.slug}>
                    <Link to={`/mock-test/${p.slug}`} className="flex items-center justify-between gap-2 min-h-11 px-4 rounded-xl border border-white/20 hover:bg-white/10 hover:border-[#FFC42E] text-sm font-semibold transition">
                      {p.shortName} <ArrowRight className="w-3.5 h-3.5 opacity-70" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>

        <div className="max-w-7xl mx-auto px-4"><AdSlot name="top" /></div>

        {/* Categories */}
        <section className="max-w-7xl mx-auto px-4 space-y-8">
          <Reveal>
            <SectionHeader title="Browse by category" hint="Pick a category to see every tool in it." />
          </Reveal>
          <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CATEGORY_LIST.map((cat) => {
              const IconComp = (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[cat.iconName] || LucideIcons.Wrench;
              return (
                <StaggerItem key={cat.id}>
                  <motion.div whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} className="h-full">
                    <Link
                      to={`/${cat.slug}`}
                      className="group h-full block bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#8B7CFF] rounded-2xl p-5 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#15123A] text-[#FFC42E] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{cat.name}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">{cat.description}</p>
                    </Link>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </section>

        {/* Scroll-pinned showcase */}
        <HorizontalShowcase
          header={
            <SectionHeader
              title="Start with these"
              hint="A few of the tools students open most. Keep scrolling and the row slides along."
            />
          }
        >
          {showcaseTools.map((tool) => (
            <ToolCard key={tool.config.id} tool={tool} />
          ))}
        </HorizontalShowcase>

        {/* New + popular lists */}
        <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {[
            { title: 'New in the toolkit', icon: <Clock className="w-4 h-4 text-[#8B7CFF]" />, items: newTools },
            { title: 'Popular picks', icon: <Sparkles className="w-4 h-4 text-[#FFC42E]" />, items: popularTools },
          ].map((col) => (
            <Reveal key={col.title}>
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 h-full">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  {col.icon} {col.title}
                </h3>
                <div className="space-y-2">
                  {col.items.map(({ config }) => (
                    <Link
                      key={config.id}
                      to={`/${config.category}/${config.slug}`}
                      className="group p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="font-bold text-sm text-slate-900 dark:text-slate-100">{config.name}</div>
                        <div className="text-xs text-slate-500 line-clamp-1">{config.shortDescription}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#8B7CFF] group-hover:translate-x-1 transition shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </section>

        <div className="max-w-7xl mx-auto px-4"><AdSlot name="inline" /></div>

        {/* Study guides */}
        <section className="max-w-7xl mx-auto px-4 space-y-8">
          <Reveal>
            <SectionHeader
              title="Study guides"
              hint="Short guides on GPA, essays and exam prep."
              action={
                <Link to="/blog" className="text-sm font-bold text-[#5B4BDB] dark:text-[#B3A9FF] hover:underline flex items-center gap-1 shrink-0">
                  All guides <ArrowRight className="w-4 h-4" />
                </Link>
              }
            />
          </Reveal>
          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.map((art) => (
              <StaggerItem key={art.id} className="h-full">
                <Link
                  to="/blog"
                  className="group h-full p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#8B7CFF] transition-colors flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#5B4BDB] dark:text-[#B3A9FF]">{art.category}</span>
                    <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 leading-snug">{art.title}</h3>
                    <p className="text-sm text-slate-500 line-clamp-3 leading-relaxed">{art.excerpt}</p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> {art.readTime}</span>
                    <span className="font-bold text-[#5B4BDB] dark:text-[#B3A9FF] flex items-center gap-1">Read <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" /></span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        {/* FAQ */}
        <section className="max-w-7xl mx-auto px-4">
          <Reveal>
            <FAQSection
              title="Questions students ask"
              items={[
                {
                  question: 'Are the tools free?',
                  answer: 'Yes. Every tool is free to use right now and none of them needs an account.',
                },
                {
                  question: 'Are my PDF files uploaded to a server?',
                  answer: 'The PDF, image and calculator tools run in your browser, so your files stay on your device.',
                },
                {
                  question: 'How do the AI tools work?',
                  answer: 'The text you type is sent through our server to Google Gemini to generate the answer. Do not enter private or sensitive information. Our server keeps the API key secret.',
                },
              ]}
            />
          </Reveal>
        </section>

        <div className="max-w-7xl mx-auto px-4"><AdSlot name="bottom" /></div>

        {/* Closing call to action */}
        <section className="max-w-7xl mx-auto px-4">
          <Reveal>
            <div className="p-8 sm:p-12 rounded-3xl bg-[#15123A] text-[#F7F5FF] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="max-w-xl space-y-2">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">Know what you need? Search for it.</h2>
                <p className="text-sm sm:text-base text-[#D8D3F5]">Type a tool name or a task, like “CGPA” or “merge PDF”, and jump straight to it.</p>
              </div>
              <button
                onClick={openSearch}
                className="shrink-0 px-6 min-h-12 rounded-2xl bg-[#FFC42E] text-[#15123A] font-bold text-sm hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition flex items-center gap-2"
              >
                <Search className="w-4 h-4" /> Search tools
              </button>
            </div>
          </Reveal>
        </section>
      </div>
    </MotionConfig>
  );
};

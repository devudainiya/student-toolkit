import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, ArrowRight, X, Timer } from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { FAQSection } from '../components/common/FAQSection';
import { AdSlot } from '../components/common/AdSlot';
import { Reveal } from '../components/home/motion';
import { TestGeneratorComponent } from '../components/study/TestGeneratorComponent';
import { EXAMS_DATABASE } from '../data/examsData';
import { MOCK_EXAM_PAGES, getMockExamPage } from '../data/mockExamPages';
import { examPageMeta } from '../lib/mockSeo';
import { SITE_CONFIG } from '../config/siteConfig';

const Band: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    className="relative isolate overflow-hidden rounded-3xl bg-[#15123A] text-[#F7F5FF] px-6 py-8 sm:px-10 sm:py-10"
  >
    <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(139,124,255,0.35),transparent_68%)]" />
    <div className="relative max-w-3xl space-y-3">{children}</div>
  </motion.div>
);

const seoFor = (title: string, description: string, path: string) => ({
  title,
  metaDescription: description,
  keywords: '',
  canonicalUrl: `${SITE_CONFIG.domain}${path}`,
  ogTitle: title,
  ogDescription: description,
  ogUrl: `${SITE_CONFIG.domain}${path}`,
  twitterTitle: title,
  twitterDescription: description,
  schemas: [],
});

/** /mock-test/<exam>: the mock test, ready to start, for one exam. */
export const MockExamPage: React.FC = () => {
  const { examSlug } = useParams<{ examSlug: string }>();
  const page = getMockExamPage(examSlug || '');
  const exam = page ? EXAMS_DATABASE.find((e) => e.id === page.examId) : undefined;

  if (!page || !exam) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-slate-100">Mock test not found</h1>
        <Link to="/mock-test" className="inline-block px-5 py-2.5 bg-[#15123A] text-white rounded-xl text-sm font-semibold">See all mock tests</Link>
      </div>
    );
  }

  const meta = examPageMeta(page, exam);
  const others = MOCK_EXAM_PAGES.filter((p) => p.slug !== page.slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      <SEOHead metadata={seoFor(meta.title, meta.description, `/mock-test/${page.slug}`)} />
      <Breadcrumbs items={[{ label: 'Mock Tests', path: '/mock-test' }, { label: page.shortName }]} />

      <Band>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">{meta.h1}</h1>
        <p className="text-sm sm:text-base text-[#D8D3F5] leading-relaxed">{page.intro}</p>
        <p className="text-xs sm:text-sm text-[#BDB6EC] flex flex-wrap items-center gap-x-4 gap-y-1 pt-1">
          <span className="inline-flex items-center gap-1"><Timer className="w-4 h-4" /> {exam.defaultQuestions} questions · {exam.defaultTimeMins} min · {meta.marking} marking (you can change these)</span>
          <span>AI-written practice questions, not official past papers</span>
        </p>
      </Band>

      <section aria-label={`${page.shortName} mock test`} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-8 shadow-sm">
        <TestGeneratorComponent initialExamId={page.examId} />
      </section>

      <AdSlot name="inline" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-8">
          <Reveal>
            <section className="space-y-4">
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">What you can practise</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {page.areas.map((a) => (
                  <div key={a.subject} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-2">{a.subject}</h3>
                    <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1 list-disc pl-5">
                      {a.topics.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500">Type your own subjects in the topics box above to practise exactly what you are studying.</p>
            </section>
          </Reveal>

          <Reveal>
            <section className="space-y-4">
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">How to get the most from it</h2>
              <ol className="space-y-3">
                {page.tips.map((t, i) => (
                  <li key={i} className="flex gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <span className="w-8 h-8 shrink-0 rounded-full bg-[#15123A] text-[#FFC42E] font-display font-bold flex items-center justify-center">{i + 1}</span>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{t}</p>
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>

          <Reveal>
            <FAQSection title={`${page.shortName} mock test: common questions`} items={meta.faqs} />
          </Reveal>
        </div>

        <aside className="space-y-6">
          <AdSlot name="sidebar" />
          <Reveal>
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">Other mock tests</h2>
              <ul className="space-y-1.5">
                {others.map((p) => (
                  <li key={p.slug}>
                    <Link to={`/mock-test/${p.slug}`} className="group flex items-center justify-between gap-2 min-h-10 text-sm font-semibold text-[#5B4BDB] dark:text-[#B3A9FF] hover:underline">
                      {p.shortName} <ArrowRight className="w-4 h-4 opacity-60 group-hover:translate-x-1 transition" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </aside>
      </div>
    </div>
  );
};

/** /mock-test: every exam in one place. */
export const MockTestHubPage: React.FC = () => {
  const [q, setQ] = useState('');
  const exams = EXAMS_DATABASE.filter((e) => e.id !== 'custom-exam');
  const featured = MOCK_EXAM_PAGES;

  const grouped = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = needle ? exams.filter((e) => e.name.toLowerCase().includes(needle) || e.category.toLowerCase().includes(needle)) : exams;
    const map = new Map<string, typeof exams>();
    list.forEach((e) => map.set(e.category, [...(map.get(e.category) || []), e]));
    return Array.from(map.entries());
  }, [q, exams]);

  const title = 'Free AI Mock Tests for JEE, NEET, UPSC, SSC, Banking and More';
  const description = `Practise with free AI mock tests for ${exams.length} exams. Timed exam screen, negative marking, topic analysis and solutions. No sign-up.`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10">
      <SEOHead metadata={seoFor(title, description, '/mock-test')} />
      <Breadcrumbs items={[{ label: 'Mock Tests' }]} />

      <Band>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">Free AI mock tests for {exams.length} exams</h1>
        <p className="text-sm sm:text-base text-[#D8D3F5] leading-relaxed">
          Pick your exam, take a timed test in an exam-style screen, and see which topics need more work. Questions are written by AI for practice, and every test has a solution for each question.
        </p>
      </Band>

      <section className="space-y-4" aria-label="Popular mock tests">
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Popular mock tests</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {featured.map((p) => (
            <li key={p.slug}>
              <Link to={`/mock-test/${p.slug}`} className="group h-full flex items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#8B7CFF] transition-colors">
                <span className="text-sm font-bold text-slate-900 dark:text-slate-100">{p.shortName}</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#5B4BDB] group-hover:translate-x-1 transition" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <AdSlot name="inline" />

      <section className="space-y-5" aria-label="All exams">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">All exams</h2>
          <label className="relative block w-full sm:w-80">
            <span className="sr-only">Filter exams</span>
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={`Find your exam…`}
              className="w-full min-h-11 pl-10 pr-10 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-2 focus:outline-offset-2 focus:outline-[#8B7CFF]"
            />
            {q && (
              <button type="button" onClick={() => setQ('')} aria-label="Clear" className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700">
                <X className="w-4 h-4" />
              </button>
            )}
          </label>
        </div>

        {grouped.length === 0 && <p className="text-sm text-slate-500">No exam matches “{q}”. You can still type any exam name in the <Link className="underline" to="/study-tools/test-generator">test generator</Link>.</p>}

        {grouped.map(([category, list]) => (
          <div key={category} className="space-y-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">{category}</h3>
            <ul className="flex flex-wrap gap-2">
              {list.map((e) => {
                const featuredPage = MOCK_EXAM_PAGES.find((p) => p.examId === e.id);
                return (
                  <li key={e.id}>
                    <Link
                      to={featuredPage ? `/mock-test/${featuredPage.slug}` : `/study-tools/test-generator?exam=${e.id}`}
                      className="inline-flex items-center min-h-10 px-4 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-700 dark:text-slate-200 hover:border-[#8B7CFF] hover:text-[#5B4BDB] transition-colors"
                    >
                      {e.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
};

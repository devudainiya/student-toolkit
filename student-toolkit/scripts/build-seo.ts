/**
 * Runs after `vite build`. Writes dist/seo-manifest.json: for every public page, its own title, description,
 * structured data and a plain-HTML copy of its main content. The server puts these into the page it sends,
 * so Google, WhatsApp, Telegram etc. see real content immediately (before any JavaScript runs).
 *
 * "{{ORIGIN}}" is replaced with the real site address when a page is served, so nothing here needs changing
 * when you move from the onrender.com address to your own domain.
 */
import fs from 'fs';
import path from 'path';
import { toolRegistry } from '../src/tools';
import { CATEGORY_LIST } from '../src/config/categories';
import { seoRegistry } from '../src/registry/SEORegistry';
import { sampleArticles } from '../src/data/blogData';
import { MOCK_EXAM_PAGES } from '../src/data/mockExamPages';
import { EXAMS_DATABASE } from '../src/data/examsData';
import { examPageMeta } from '../src/lib/mockSeo';
import { TOOL_REDIRECTS } from '../src/config/redirects';
import { SITE_CONFIG } from '../src/config/siteConfig';

const ORIGIN = '{{ORIGIN}}';
const esc = (s: unknown) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string));
const tokenise = (v: unknown) => JSON.parse(JSON.stringify(v).split(SITE_CONFIG.domain).join(ORIGIN).split('https://studenttoolkit.app').join(ORIGIN));

interface Entry {
  title: string;
  description: string;
  h1: string;
  body: string;
  jsonLd: unknown[];
  index: boolean;
  ogType?: string;
}
const routes: Record<string, Entry> = {};
const redirects: Record<string, string> = { ...TOOL_REDIRECTS };

const page = (inner: string) =>
  `<div id="prerender" style="max-width:48rem;margin:0 auto;padding:1.5rem 1rem;font-family:system-ui,-apple-system,Segoe UI,sans-serif;color:#1e293b;line-height:1.6"><p><a href="/">PadhakuKit</a> &middot; <a href="/mock-test">AI Mock Tests</a></p>${inner}</div>`;
const list = (items: string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const link = (href: string, text: string) => `<a href="${esc(href)}">${esc(text)}</a>`;

const allTools = toolRegistry.getAllTools();
const examsOnly = EXAMS_DATABASE.filter((e) => e.id !== 'custom-exam');

// ---- Home
routes['/'] = {
  title: 'PadhakuKit | Free Calculators, PDF, AI & Study Tools for Students',
  description: 'Free CGPA calculators, PDF and image tools, an exam photo resizer, AI writing helpers and free AI mock tests for JEE, NEET, UPSC, SSC and more. No sign-up.',
  h1: 'Every tool a student needs, free and in one place.',
  index: true,
  jsonLd: [
    { '@context': 'https://schema.org', '@type': 'WebSite', name: 'PadhakuKit', url: ORIGIN + '/' },
    { '@context': 'https://schema.org', '@type': 'Organization', name: 'PadhakuKit', url: ORIGIN + '/' },
  ],
  body: page(
    `<h1>Every tool a student needs, free and in one place.</h1><p>CGPA calculators, PDF and image tools, an exam photo and signature resizer, AI writing helpers and free AI mock tests. Nothing to install, no sign-up.</p>` +
      `<h2>AI mock tests</h2>${list(MOCK_EXAM_PAGES.map((p) => link(`/mock-test/${p.slug}`, `${p.shortName} mock test`)))}` +
      CATEGORY_LIST.map((c) => `<h2>${esc(c.name)}</h2>${list(toolRegistry.getToolsByCategory(c.id).map((t) => link(`/${t.config.category}/${t.config.slug}`, t.config.name)))}`).join('')
  ),
};

// ---- Categories
for (const c of CATEGORY_LIST) {
  const tools = toolRegistry.getToolsByCategory(c.id);
  routes[`/${c.slug}`] = {
    title: `${c.name} | PadhakuKit Free Study Tools`,
    description: c.description,
    h1: c.name,
    index: true,
    jsonLd: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: c.name, description: c.description, url: `${ORIGIN}/${c.slug}` }],
    body: page(`<h1>${esc(c.name)}</h1><p>${esc(c.description)}</p>${list(tools.map((t) => link(`/${t.config.category}/${t.config.slug}`, t.config.name) + ` &ndash; ${esc(t.config.shortDescription)}`))}`),
  };
  redirects[`/category/${c.slug}`] = `/${c.slug}`;
}

// ---- Tools
for (const t of allTools) {
  const cfg: any = t.config;
  const pkg: any = (seoRegistry as any).generateToolSEOPackage(cfg);
  const cat = CATEGORY_LIST.find((c) => c.id === cfg.category);
  const same = toolRegistry.getToolsByCategory(cfg.category).filter((x) => x.config.id !== cfg.id).slice(0, 4);
  const p = `/${cfg.category}/${cfg.slug}`;
  routes[p] = {
    title: pkg.title,
    description: pkg.metaDescription,
    h1: cfg.name,
    index: true,
    jsonLd: tokenise(pkg.schemas || []),
    body: page(
      `<h1>${esc(cfg.name)}</h1><p>${esc(cfg.shortDescription)}</p><p>${esc(cfg.longDescription || '')}</p>` +
        (cfg.features?.length ? `<h2>Features</h2>${list(cfg.features.map(esc))}` : '') +
        (cfg.howToSteps?.length ? `<h2>How to use ${esc(cfg.name)}</h2><ol>${cfg.howToSteps.map((s: any) => `<li><strong>${esc(s.title)}.</strong> ${esc(s.text)}</li>`).join('')}</ol>` : '') +
        ((pkg.faqs || []).length ? `<h2>Frequently asked questions</h2>${(pkg.faqs as any[]).map((f) => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`).join('')}` : '') +
        `<h2>More tools</h2>${list([cat ? link(`/${cat.slug}`, `All ${cat.name}`) : '', ...same.map((x) => link(`/${x.config.category}/${x.config.slug}`, x.config.name))].filter(Boolean))}`
    ),
  };
  redirects[`/tool/${cfg.slug}`] = p;
  redirects[`/tools/${cfg.slug}`] = p;
}

// ---- Mock tests
routes['/mock-test'] = {
  title: 'Free AI Mock Tests for JEE, NEET, UPSC, SSC, Banking and More | PadhakuKit',
  description: `Practise with free AI mock tests for ${examsOnly.length} exams. Timed exam screen, negative marking, topic analysis and solutions. No sign-up.`,
  h1: `Free AI mock tests for ${examsOnly.length} exams`,
  index: true,
  jsonLd: [],
  body: page(
    `<h1>Free AI mock tests for ${examsOnly.length} exams</h1><p>Pick your exam, take a timed test, and see which topics need more work. Questions are written by AI for practice.</p>` +
      list(MOCK_EXAM_PAGES.map((p) => link(`/mock-test/${p.slug}`, `${p.shortName} mock test`))) +
      `<h2>All exams</h2>${list(examsOnly.map((e) => link(`/study-tools/test-generator?exam=${e.id}`, e.name)))}`
  ),
};
for (const pg of MOCK_EXAM_PAGES) {
  const exam = EXAMS_DATABASE.find((e) => e.id === pg.examId);
  if (!exam) continue;
  const m = examPageMeta(pg, exam);
  routes[`/mock-test/${pg.slug}`] = {
    title: m.title,
    description: m.description,
    h1: m.h1,
    index: true,
    jsonLd: [
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: m.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
    ],
    body: page(
      `<h1>${esc(m.h1)}</h1><p>${esc(pg.intro)}</p><p>Practice settings: ${exam.defaultQuestions} questions, ${exam.defaultTimeMins} minutes, ${esc(m.marking)} marking. You can change them.</p>` +
        `<h2>What you can practise</h2>${pg.areas.map((a) => `<h3>${esc(a.subject)}</h3>${list(a.topics.map(esc))}`).join('')}` +
        `<h2>How to get the most from it</h2>${list(pg.tips.map(esc))}` +
        `<h2>Common questions</h2>${m.faqs.map((f) => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`).join('')}`
    ),
  };
}

// ---- Static pages
const statics: [string, string, string, boolean][] = [
  ['/about', 'About PadhakuKit', 'PadhakuKit is an independent project that offers free study tools and AI mock tests for students in India.', true],
  ['/contact', 'Contact | PadhakuKit', 'How to reach PadhakuKit to report a mistake, suggest a tool or ask about your data.', true],
  ['/privacy', 'Privacy Policy | PadhakuKit', 'What PadhakuKit collects, what stays on your device, which services we use, and how to contact us about your data.', true],
  ['/terms', 'Terms of Use | PadhakuKit', 'The rules for using PadhakuKit, including important notes about AI-generated content and mock tests.', true],
  ['/cookie-settings', 'Cookie Settings | PadhakuKit', 'Choose whether PadhakuKit may use analytics and advertising cookies.', false],
];
for (const [p, title, description, index] of statics) {
  routes[p] = { title, description, h1: title.replace(' | PadhakuKit', ''), index, jsonLd: [], body: page(`<h1>${esc(title.replace(' | PadhakuKit', ''))}</h1><p>${esc(description)}</p>`) };
}

// ---- Blog: kept out of search results until the guides are real, original articles (see the report)
routes['/blog'] = { title: 'Study Guides | PadhakuKit', description: 'Study guides for students.', h1: 'Study Guides', index: false, jsonLd: [], body: page('<h1>Study Guides</h1>') };
for (const a of sampleArticles as any[]) {
  routes[`/blog/${a.slug}`] = { title: `${a.title} | PadhakuKit`, description: a.excerpt || a.title, h1: a.title, index: false, jsonLd: [], body: page(`<h1>${esc(a.title)}</h1><p>${esc(a.excerpt || '')}</p>`) };
}

const manifest = {
  generatedAt: new Date().toISOString(),
  routes,
  redirects,
  // Pages that work for visitors but should not appear in search results
  noindexPrefixes: ['/blog', '/best-tools', '/alternatives', '/how-to', '/glossary', '/compare', '/collections', '/templates', '/developer', '/api-access', '/seo-engine', '/seo-audit', '/design-system', '/html-sitemap', '/roadmap', '/admin', '/dashboard', '/search', '/maintenance', '/offline', '/404', '/500', '/production', '/cookie-settings'],
};

const out = path.resolve(process.cwd(), 'dist/seo-manifest.json');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(manifest));
const indexable = Object.values(routes).filter((r) => r.index).length;
console.log(`[seo] ${Object.keys(routes).length} pages (${indexable} indexable), ${Object.keys(redirects).length} redirects -> dist/seo-manifest.json`);

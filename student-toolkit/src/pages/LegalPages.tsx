import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/common/SEOHead';
import { SITE_CONFIG } from '../config/siteConfig';
import { CookiePreferences } from '../components/common/CookieBanner';

const UPDATED = '22 December 2026';
const EMAIL = SITE_CONFIG.supportEmail;

const Doc: React.FC<{ title: string; description: string; path: string; updated?: boolean; children: React.ReactNode }> = ({ title, description, path, updated = true, children }) => (
  <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
    <SEOHead
      metadata={{
        title: `${title} | PadhakuKit`,
        metaDescription: description,
        keywords: '',
        canonicalUrl: `${SITE_CONFIG.domain}${path}`,
        ogTitle: title,
        ogDescription: description,
        ogUrl: `${SITE_CONFIG.domain}${path}`,
        twitterTitle: title,
        twitterDescription: description,
        schemas: [],
      }}
    />
    <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">{title}</h1>
    {updated && <p className="text-sm text-slate-500 mt-2">Last updated: {UPDATED}</p>}
    <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-slate-900 dark:[&_h2]:text-slate-100 [&_h2]:mt-8 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5 [&_a]:text-[#5B4BDB] dark:[&_a]:text-[#B3A9FF] [&_a]:underline">
      {children}
    </div>
  </div>
);

export const PrivacyPage: React.FC = () => (
  <Doc title="Privacy Policy" description="What PadhakuKit collects, what stays on your device, which services we use, and how to contact us about your data." path="/privacy">
    <p>PadhakuKit offers free study tools. This page explains in plain language what happens to your information when you use the site.</p>

    <h2>What stays on your device</h2>
    <ul>
      <li>Most tools (calculators, PDF tools, image tools, text tools) run inside your browser. Your files and text are not uploaded to our server.</li>
      <li>Things you save, such as favourites, tool history, theme and your mock test results, are stored in your browser's local storage. We cannot see them. Clearing your browser data removes them.</li>
    </ul>

    <h2>What is sent to our server</h2>
    <ul>
      <li><strong>AI tools and the AI Mock Test Generator:</strong> the text you type (for example a topic, your notes or an essay) is sent from your browser to our server, and from there to Google's Gemini service to generate the answer. We do not save this text, but it is processed by Google. Please do not enter private or sensitive information.</li>
      <li><strong>Server logs:</strong> our hosting provider (Render) records technical details of each request, such as your IP address, the page requested and the time. This is used to run and protect the site.</li>
    </ul>

    <h2>Cookies and similar technologies</h2>
    <p>You choose in the cookie notice. You can change your choice at any time in <Link to="/cookie-settings">Cookie Settings</Link>.</p>
    <ul>
      <li><strong>Essential:</strong> remember your cookie choice and your preferences. Always on.</li>
      <li><strong>Analytics (only if you agree):</strong> Google Analytics collects anonymised information about pages viewed and tools used, so we can improve the site.</li>
      <li><strong>Advertising (only if you agree):</strong> Google AdSense may show ads and may use cookies to choose them. You can learn more and manage ad personalisation at Google's ad settings page.</li>
    </ul>

    <h2>Services we use</h2>
    <ul>
      <li>Render (website hosting)</li>
      <li>Google Gemini (AI text generation)</li>
      <li>Google Analytics and Google AdSense (only with your consent)</li>
      <li>Image providers such as Unsplash and DiceBear for some pictures. Your browser contacts them when those pictures load.</li>
    </ul>

    <h2>Your choices and rights</h2>
    <p>You can use the site without creating an account. You can clear stored data in your browser, reject analytics and advertising, and ask us what data we hold or ask us to delete it. We hold very little, mainly server logs. Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>

    <h2>Children</h2>
    <p>The site is meant for students. If you are under 18, please use the AI tools with the help of a parent or teacher, and do not enter personal details.</p>

    <h2>Changes</h2>
    <p>If we change this policy we will update the date at the top of this page.</p>
  </Doc>
);

export const TermsPage: React.FC = () => (
  <Doc title="Terms of Use" description="The rules for using PadhakuKit, including important notes about AI-generated content and mock tests." path="/terms">
    <p>By using PadhakuKit you agree to these terms. If you do not agree, please do not use the site.</p>

    <h2>Using the site</h2>
    <ul>
      <li>The tools are provided free, for personal and educational use.</li>
      <li>Do not misuse the site: no attacks, scraping at scale, attempts to bypass limits, or using the AI tools to produce harmful, illegal or abusive content.</li>
      <li>We may limit usage (for example, the number of AI requests per hour) to keep the service available for everyone.</li>
    </ul>

    <h2>AI-generated content and mock tests</h2>
    <ul>
      <li>Questions, answers, explanations and other AI output can contain mistakes. They are for practice and learning. Always check important facts, formulas and answers with your textbook, teacher or an official source.</li>
      <li>The mock tests are <strong>not official past papers</strong>. Exam patterns and marking schemes change, so check the official notification of your exam.</li>
      <li>We are not affiliated with, endorsed by or sponsored by any exam conducting body. Names such as JEE, NEET, UPSC, SSC, IBPS, CAT, GATE, CUET and UGC NET belong to their respective owners and are used only to describe what a practice test is meant for.</li>
    </ul>

    <h2>Your files and results</h2>
    <p>Calculators and file tools work in your browser. Check the result before you rely on it, for example before submitting a form, and keep a copy of your original files.</p>

    <h2>No warranty and limit of liability</h2>
    <p>The site and its tools are provided "as is", without promises of accuracy, availability or fitness for a particular purpose. To the extent allowed by law, we are not responsible for losses that come from using the site, including marks or opportunities lost because of an error in a tool or in AI output.</p>

    <h2>Links and advertising</h2>
    <p>The site may show advertisements and links to other websites. We do not control those sites and are not responsible for their content.</p>

    <h2>Changes and contact</h2>
    <p>We may update these terms and will change the date above when we do. Questions: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. These terms are governed by the laws of India.</p>
  </Doc>
);

export const AboutPage: React.FC = () => (
  <Doc title="About PadhakuKit" description="PadhakuKit is an independent project that offers free study tools and AI mock tests for students in India." path="/about" updated={false}>
    <p>PadhakuKit is an independent project that puts the tools students keep searching for in one place: CGPA and percentage calculators, PDF and image tools, a photo and signature resizer for application forms, and an AI mock test generator for entrance and competitive exams.</p>

    <h2>What we believe</h2>
    <ul>
      <li>Tools should open fast and do one job well, without forcing you to sign up.</li>
      <li>Files stay in your browser wherever that is possible.</li>
      <li>Where AI is used, we say so clearly, and we tell you when an answer should be double-checked.</li>
    </ul>

    <h2>How the site is paid for</h2>
    <p>Everything on the site is free. To cover hosting and the AI service, we may show advertisements (only with your consent for ad cookies) and, in the future, may add optional extras. We will not hide advertising inside tool results.</p>

    <h2>Found a mistake?</h2>
    <p>Tools and answer keys can be wrong. If you find a wrong result, a broken tool or have an idea for a new one, please write to us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Tell us the page address and what you expected to see.</p>
    <p><Link to="/mock-test">Try a mock test</Link> · <Link to="/contact">Contact</Link> · <Link to="/privacy">Privacy</Link> · <Link to="/terms">Terms</Link></p>
  </Doc>
);

export const ContactPage: React.FC = () => (
  <Doc title="Contact" description="How to reach PadhakuKit to report a mistake, suggest a tool or ask about your data." path="/contact" updated={false}>
    <p>We read every message. The best way to reach us is email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
    <h2>When you write, please include</h2>
    <ul>
      <li>the address (URL) of the page,</li>
      <li>what you did and what you expected,</li>
      <li>your device and browser, if something is broken.</li>
    </ul>
    <h2>Good reasons to write</h2>
    <ul>
      <li>A wrong answer or answer key in a mock test</li>
      <li>A tool that does not work or a bug</li>
      <li>A tool or an exam you would like us to add</li>
      <li>A question about your data or this site's privacy policy</li>
    </ul>
  </Doc>
);

export const CookieSettingsPage: React.FC = () => (
  <Doc title="Cookie Settings" description="Choose whether PadhakuKit may use analytics and advertising cookies." path="/cookie-settings" updated={false}>
    <p>Choose which optional cookies we may use. You can change this at any time. Your choice is saved in this browser.</p>
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
      <CookiePreferences />
    </div>
    <p className="text-sm">Read how we use data in the <Link to="/privacy">Privacy Policy</Link>.</p>
  </Doc>
);

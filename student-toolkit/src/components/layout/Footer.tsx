import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORY_LIST } from '../../config/categories';
import { toolRegistry } from '../../tools';
import {
  GraduationCap,
  Zap,
  Mail,
  CheckCircle2,
  ArrowRight,
  Github,
  Twitter,
  Linkedin,
  Lock,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const popularTools = toolRegistry.getPopularTools().slice(0, 5);
  const trendingTools = toolRegistry.getAllTools().slice(3, 8);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-t border-slate-200 dark:border-slate-800 transition-colors">
      
      {/* Newsletter & Value Prop Section */}
      <div className="border-b border-slate-200 dark:border-slate-800/80 bg-slate-200/50 dark:bg-slate-950/60 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          <div className="md:col-span-6 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-400 text-xs font-semibold">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              <span>Weekly Academic Digest</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Get new study calculators &amp; AI tools delivered weekly
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed">
              Join 45,000+ university students and researchers receiving free study guides, formula cheatsheets, and tool release updates. No spam ever.
            </p>
          </div>

          <div className="md:col-span-6">
            {subscribed ? (
              <div className="p-4 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800/80 text-emerald-800 dark:text-emerald-300 flex items-center gap-3 animate-in fade-in">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <div>
                  <div className="font-bold text-sm">You are officially subscribed!</div>
                  <div className="text-xs text-emerald-700 dark:text-emerald-400/80">Check your inbox for your free student productivity cheatsheet.</div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="Enter your student email..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700/80 rounded-xl text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/20 transition flex items-center justify-center gap-2 shrink-0"
                >
                  <span>Subscribe Free</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

        </div>
      </div>

      {/* Main Multi-Column Directory Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8">
        
        {/* Col 1: Brand Info & Privacy Badge */}
        <div className="md:col-span-4 space-y-4">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-linear-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-lg text-slate-900 dark:text-white tracking-tight block leading-none">
                Student<span className="text-blue-600 dark:text-blue-400">Toolkit</span>
              </span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mt-0.5">
                Enterprise SaaS Engine
              </span>
            </div>
          </Link>

          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            The all-in-one student productivity suite featuring 250+ GPA calculators, PDF processing utilities, study assistants, and AI academic writers.
          </p>

          <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5 shadow-xs">
            <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" /> 100% Client-Side Privacy
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
              Calculations and PDF manipulations run strictly inside your browser. No files or personal data are uploaded to external servers.
            </p>
          </div>
        </div>

        {/* Col 2: Popular Tools */}
        <div className="md:col-span-2 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200">
            Popular Tools
          </h4>
          <ul className="space-y-2 text-xs">
            {popularTools.map(({ config }) => (
              <li key={config.id}>
                <Link
                  to={`/${config.category}/${config.slug}`}
                  className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition block truncate"
                >
                  {config.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Trending Tools */}
        <div className="md:col-span-2 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200">
            Trending Tools
          </h4>
          <ul className="space-y-2 text-xs">
            {trendingTools.map(({ config }) => (
              <li key={config.id}>
                <Link
                  to={`/${config.category}/${config.slug}`}
                  className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition block truncate"
                >
                  {config.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4: Tool Categories */}
        <div className="md:col-span-2 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200">
            Categories
          </h4>
          <ul className="space-y-2 text-xs">
            {CATEGORY_LIST.map((cat) => (
              <li key={cat.id}>
                <Link
                  to={`/${cat.slug}`}
                  className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition block truncate"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 5: Platform & Programmatic SEO */}
        <div className="md:col-span-2 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200">
            Platform &amp; Growth
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link to="/pricing" className="text-amber-600 dark:text-amber-400 hover:underline font-bold transition flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-500" /> Student Plus Pro
              </Link>
            </li>
            <li>
              <Link to="/templates" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
                Digital Templates
              </Link>
            </li>
            <li>
              <Link to="/best-tools" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
                Best Tools Rankings
              </Link>
            </li>
            <li>
              <Link to="/alternatives" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
                Free Alternatives
              </Link>
            </li>
            <li>
              <Link to="/how-to" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
                How-To Tutorials
              </Link>
            </li>
            <li>
              <Link to="/glossary" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
                EdTech Glossary
              </Link>
            </li>
            <li>
              <Link to="/developer" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
                Developer API
              </Link>
            </li>
            <li>
              <Link to="/seo-engine" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
                SEO Dashboard
              </Link>
            </li>
            <li>
              <Link to="/html-sitemap" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
                HTML Sitemap
              </Link>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Legal & Social Bar */}
      <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-200/60 dark:bg-slate-950 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          
          <div className="flex items-center gap-2">
            <span>&copy; {new Date().getFullYear()} StudentToolkit SaaS Platform. All rights reserved.</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy" className="hover:text-slate-900 dark:hover:text-slate-300 transition">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-slate-900 dark:hover:text-slate-300 transition">Terms of Service</Link>
            <Link to="/security" className="hover:text-slate-900 dark:hover:text-slate-300 transition">Security</Link>
            <Link to="/cookie-settings" className="hover:text-slate-900 dark:hover:text-slate-300 transition">Cookie Settings</Link>
          </div>

          <div className="flex items-center gap-3">
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-1.5 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800 transition">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="p-1.5 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800 transition">
              <Github className="w-4 h-4" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-1.5 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800 transition">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>

        </div>
      </div>

    </footer>
  );
};

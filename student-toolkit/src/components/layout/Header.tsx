import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useSearch } from '../../context/SearchContext';
import { CATEGORY_LIST } from '../../config/categories';
import { MegaMenu } from './MegaMenu';
import { UserProfileMenu } from './UserProfileMenu';
import { NotificationCenter } from './NotificationCenter';
import { CategoryRibbon } from './CategoryRibbon';
import {
  GraduationCap,
  Search,
  Sun,
  Moon,
  ChevronDown,
  Shield,
  Menu,
  X,
  Command,
  Sparkles,
} from 'lucide-react';

export interface HeaderProps {
  showRibbon?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ showRibbon = true }) => {
  const { theme, toggleTheme } = useTheme();
  const { openSearch } = useSearch();
  const location = useLocation();

  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-9 h-9 rounded-xl bg-linear-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <span className="font-extrabold text-lg text-slate-900 dark:text-slate-100 tracking-tight block leading-none">
              Padhaku<span className="text-blue-600 dark:text-blue-400">Kit</span>
            </span>
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mt-0.5">
              Study tools
            </span>
          </div>
        </Link>

        {/* Desktop Primary Nav with Mega Menu */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-700 dark:text-slate-300">
          <Link
            to="/"
            className={`hover:text-blue-600 dark:hover:text-blue-400 transition ${
              location.pathname === '/' ? 'text-blue-600 dark:text-blue-400 font-bold' : ''
            }`}
          >
            All Tools
          </Link>

          {/* Mega Menu Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setMegaMenuOpen(true)}
          >
            <button
              onClick={() => setMegaMenuOpen(!megaMenuOpen)}
              className="flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400 py-4 transition"
            >
              <span>Categories</span>
              <ChevronDown className={`w-4 h-4 text-slate-400 dark:text-slate-500 transition-transform ${megaMenuOpen ? 'rotate-180 text-blue-500' : ''}`} />
            </button>

            {megaMenuOpen && <MegaMenu onClose={() => setMegaMenuOpen(false)} />}
          </div>

          <Link
            to="/blog"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition"
          >
            Study Guides
          </Link>

          <Link
            to="/pricing"
            className="px-3 py-1 bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30 rounded-lg text-xs font-bold transition flex items-center gap-1"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> Student Plus
          </Link>

          <Link
            to="/seo-engine"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition flex items-center gap-1"
          >
            SEO Engine
          </Link>

          <Link
            to="/admin"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition flex items-center gap-1"
          >
            <Shield className="w-3.5 h-3.5 text-indigo-500" /> Admin
          </Link>
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Quick Search Button (Command Palette Trigger) */}
          <button
            onClick={openSearch}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700/80 text-slate-600 dark:text-slate-300 text-xs font-medium transition border border-slate-200 dark:border-slate-700/60"
          >
            <Search className="w-3.5 h-3.5 text-slate-400 dark:text-slate-400" />
            <span className="hidden sm:inline">Search tools...</span>
            <kbd className="hidden lg:inline-flex items-center gap-0.5 text-[9px] font-mono px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
              <Command className="w-2.5 h-2.5" /> K
            </kbd>
          </button>

          {/* Notifications Center (hidden on very small phones so the header never overflows) */}
          <div className="hidden min-[420px]:block">
            <NotificationCenter />
          </div>

          {/* Dark / Light Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition"
            title="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>

          {/* User Profile */}
          <UserProfileMenu />

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Category Ribbon */}
      {showRibbon && <CategoryRibbon />}

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-2 duration-150 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-bold text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400"
          >
            All Tools
          </Link>
          <div className="space-y-1 pl-2">
            <span className="text-[10px] font-bold uppercase text-slate-400 dark:text-slate-500">Categories</span>
            {CATEGORY_LIST.map((cat) => (
              <Link
                key={cat.id}
                to={`/${cat.slug}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-1.5 text-xs text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium"
              >
                {cat.name}
              </Link>
            ))}
          </div>
          <Link
            to="/seo-engine"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-bold text-amber-600 dark:text-amber-400"
          >
            SEO Engine Dashboard
          </Link>
          <Link
            to="/admin"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-bold text-indigo-600 dark:text-indigo-400"
          >
            Admin Portal
          </Link>
        </div>
      )}
    </header>
  );
};

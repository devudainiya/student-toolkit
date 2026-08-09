import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { SearchModal } from '../components/common/SearchModal';
import {
  GraduationCap,
  LayoutDashboard,
  Bookmark,
  History,
  Settings,
  Shield,
  Search,
  Bell,
  Menu,
  X,
  Sparkles,
} from 'lucide-react';

export interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  title = 'Student Dashboard',
}) => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { label: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { label: 'SEO Engine', path: '/seo-engine', icon: Sparkles },
    { label: 'Design System', path: '/design-system', icon: Settings },
    { label: 'Admin Console', path: '/admin', icon: Shield },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <Header showRibbon={false} />
      <SearchModal />

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-8">
        {/* Desktop Left Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0 space-y-6">
          <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 shadow-sm">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 px-3 py-1">
              Navigation
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="p-4 rounded-3xl bg-linear-to-br from-indigo-900 to-blue-900 text-white space-y-2 shadow-xl">
            <div className="text-xs font-bold flex items-center gap-1.5 text-blue-200">
              <Sparkles className="w-4 h-4 text-amber-400" /> Enterprise Suite
            </div>
            <p className="text-[11px] text-blue-100 leading-relaxed">
              Managing 250+ tools, automatic SEO indexing, and real-time client calculations.
            </p>
          </div>
        </aside>

        {/* Main Content Workspace */}
        <div className="flex-1 space-y-6 min-w-0">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between gap-4">
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight">
              {title}
            </h1>
            <div className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/80 px-3 py-1.5 rounded-xl border border-blue-200 dark:border-blue-900">
              Platform Status: Operational
            </div>
          </div>

          <ErrorBoundary>{children}</ErrorBoundary>
        </div>
      </div>

      <Footer />
    </div>
  );
};

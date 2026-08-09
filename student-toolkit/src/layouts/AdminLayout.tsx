import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { SearchModal } from '../components/common/SearchModal';
import { Shield, Sparkles, Database, Activity, Settings, Users, BarChart3 } from 'lucide-react';

export interface AdminLayoutProps {
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const location = useLocation();

  const adminNav = [
    { label: 'Admin Overview', path: '/admin', icon: Activity },
    { label: 'SEO Engine', path: '/seo-engine', icon: Sparkles },
    { label: 'Sitemap Feed', path: '/sitemap.xml', icon: Database },
    { label: 'Design Tokens', path: '/design-system', icon: Settings },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans">
      <Header showRibbon={false} />
      <SearchModal />

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-8">
        {/* Left Admin Sidebar */}
        <aside className="w-full lg:w-64 shrink-0 space-y-4">
          <div className="p-4 rounded-3xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-400">
              <Shield className="w-4 h-4" /> Admin Console
            </div>
            {adminNav.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </aside>

        {/* Main Admin Workspace */}
        <main className="flex-1 space-y-6 min-w-0">
          <ErrorBoundary>{children}</ErrorBoundary>
        </main>
      </div>

      <Footer />
    </div>
  );
};

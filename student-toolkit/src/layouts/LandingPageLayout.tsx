import React from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { SearchModal } from '../components/common/SearchModal';

export interface LandingPageLayoutProps {
  children: React.ReactNode;
}

export const LandingPageLayout: React.FC<LandingPageLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-100 font-sans transition-colors overflow-x-hidden">
      <Header showRibbon={true} />
      <SearchModal />

      <main className="flex-1 w-full">
        <ErrorBoundary>{children}</ErrorBoundary>
      </main>

      <Footer />
    </div>
  );
};

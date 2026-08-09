import React from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { SearchModal } from '../components/common/SearchModal';
import { ExitIntentAdModal } from '../components/common/ExitIntentAdModal';
import { AdPlaceholder } from '../components/common/AdPlaceholder';

export interface DefaultLayoutProps {
  children: React.ReactNode;
  showCategoryRibbon?: boolean;
}

export const DefaultLayout: React.FC<DefaultLayoutProps> = ({
  children,
  showCategoryRibbon = true,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors relative pb-12">
      <Header showRibbon={showCategoryRibbon} />
      <SearchModal />
      <ExitIntentAdModal />

      <main className="flex-1 w-full">
        <ErrorBoundary>{children}</ErrorBoundary>
      </main>

      <AdPlaceholder placement="sticky_bottom" />
      <Footer />
    </div>
  );
};


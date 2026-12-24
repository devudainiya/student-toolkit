import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AdminProvider, useAdmin } from './context/AdminContext';
import { SearchProvider } from './context/SearchContext';
import { NotificationProvider } from './context/NotificationContext';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './components/ui';
import { DefaultLayout } from './layouts/DefaultLayout';
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
const UserDashboardPage = lazyPage(() => import('./pages/UserDashboardPage'), 'UserDashboardPage');
const AdminPage = lazyPage(() => import('./pages/AdminPage'), 'AdminPage');
const SearchPage = lazyPage(() => import('./pages/SearchPage'), 'SearchPage');
const BlogPage = lazyPage(() => import('./pages/BlogPage'), 'BlogPage');
const ArticleDetailPage = lazyPage(() => import('./pages/ArticleDetailPage'), 'ArticleDetailPage');
const BlogAuthorPage = lazyPage(() => import('./pages/BlogAuthorPage'), 'BlogAuthorPage');
const BlogTagPage = lazyPage(() => import('./pages/BlogTagPage'), 'BlogTagPage');
const TrendingArticlesPage = lazyPage(() => import('./pages/TrendingArticlesPage'), 'TrendingArticlesPage');
const PopularArticlesPage = lazyPage(() => import('./pages/PopularArticlesPage'), 'PopularArticlesPage');
const NewestArticlesPage = lazyPage(() => import('./pages/NewestArticlesPage'), 'NewestArticlesPage');
const ToolCollectionsPage = lazyPage(() => import('./pages/ToolCollectionsPage'), 'ToolCollectionsPage');
const CollectionDetailPage = lazyPage(() => import('./pages/CollectionDetailPage'), 'CollectionDetailPage');
const ToolComparisonsPage = lazyPage(() => import('./pages/ToolComparisonsPage'), 'ToolComparisonsPage');
const ComparisonDetailPage = lazyPage(() => import('./pages/ComparisonDetailPage'), 'ComparisonDetailPage');
const DesignSystemShowcasePage = lazyPage(() => import('./pages/DesignSystemShowcasePage'), 'DesignSystemShowcasePage');
const HTMLSitemapPage = lazyPage(() => import('./pages/HTMLSitemapPage'), 'HTMLSitemapPage');
const SEOEnginePage = lazyPage(() => import('./pages/SEOEnginePage'), 'SEOEnginePage');
const PricingPage = lazyPage(() => import('./pages/PricingPage'), 'PricingPage');
const TemplateMarketplacePage = lazyPage(() => import('./pages/TemplateMarketplacePage'), 'TemplateMarketplacePage');
const GlossaryPage = lazyPage(() => import('./pages/GlossaryPage'), 'GlossaryPage');
const HowToPage = lazyPage(() => import('./pages/HowToPage'), 'HowToPage');
const BestToolsPage = lazyPage(() => import('./pages/BestToolsPage'), 'BestToolsPage');
const AlternativesPage = lazyPage(() => import('./pages/AlternativesPage'), 'AlternativesPage');
const DeveloperPage = lazyPage(() => import('./pages/DeveloperPage'), 'DeveloperPage');
import { NotFoundPage } from './pages/NotFoundPage';
const ServerErrorPage = lazyPage(() => import('./pages/ServerErrorPage'), 'ServerErrorPage');
import { MaintenancePage } from './pages/MaintenancePage';
const OfflinePage = lazyPage(() => import('./pages/OfflinePage'), 'OfflinePage');

import { PageSkeleton } from './components/layout/PageSkeleton';
import { CookieBanner } from './components/common/CookieBanner';
import { trackPageView } from './lib/analytics';

// Import tool registry self-initialization
import './tools';

// Pages other than the home, category and tool pages are downloaded only when someone opens them (keeps the first load small)
function lazyPage<T extends Record<string, any>>(loader: () => Promise<T>, name: keyof T) {
  return lazy(async () => ({ default: (await loader())[name] as React.ComponentType }));
}
const PrivacyPage = lazyPage(() => import('./pages/LegalPages'), 'PrivacyPage');
const TermsPage = lazyPage(() => import('./pages/LegalPages'), 'TermsPage');
const AboutPage = lazyPage(() => import('./pages/LegalPages'), 'AboutPage');
const ContactPage = lazyPage(() => import('./pages/LegalPages'), 'ContactPage');
const CookieSettingsPage = lazyPage(() => import('./pages/LegalPages'), 'CookieSettingsPage');
const MockTestHubPage = lazyPage(() => import('./pages/MockTestPages'), 'MockTestHubPage');
const MockExamPage = lazyPage(() => import('./pages/MockTestPages'), 'MockExamPage');

/** On every page change: jump to the top and (only if the visitor agreed to analytics) record a page view. */
const RouteEffects: React.FC = () => {
  const { pathname, search, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
    trackPageView(pathname + search, document.title);
  }, [pathname, search, hash]);
  return null;
};

const AppContent: React.FC = () => {
  const { siteSettings } = useAdmin();

  if (siteSettings.maintenanceMode) {
    return <MaintenancePage />;
  }

  return (
    <DefaultLayout>
      <RouteEffects />
      <Suspense fallback={<PageSkeleton />}>
      <Routes>
        <Route path="/mock-test" element={<MockTestHubPage />} />
        <Route path="/mock-test/:examSlug" element={<MockExamPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/cookie-settings" element={<CookieSettingsPage />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchPage />} />

        {/* Monetization & Premium Routes */}
        <Route path="/pricing" element={<Navigate to="/" replace />} />
        <Route path="/premium" element={<Navigate to="/" replace />} />
        <Route path="/templates" element={<TemplateMarketplacePage />} />
        <Route path="/developer" element={<DeveloperPage />} />
        <Route path="/api-access" element={<DeveloperPage />} />

        {/* Programmatic SEO Directories */}
        <Route path="/best-tools" element={<BestToolsPage />} />
        <Route path="/best-tools/:categorySlug" element={<BestToolsPage />} />

        <Route path="/alternatives" element={<AlternativesPage />} />
        <Route path="/alternatives/:toolSlug" element={<AlternativesPage />} />

        <Route path="/how-to" element={<HowToPage />} />
        <Route path="/how-to/:slug" element={<HowToPage />} />

        <Route path="/glossary" element={<GlossaryPage />} />
        <Route path="/glossary/:termSlug" element={<GlossaryPage />} />

        {/* Blog & Content Engine Routes */}
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/trending" element={<TrendingArticlesPage />} />
        <Route path="/blog/popular" element={<PopularArticlesPage />} />
        <Route path="/blog/newest" element={<NewestArticlesPage />} />
        <Route path="/blog/author/:slug" element={<BlogAuthorPage />} />
        <Route path="/blog/tag/:tag" element={<BlogTagPage />} />
        <Route path="/blog/:slug" element={<ArticleDetailPage />} />

        {/* Collections & Comparisons */}
        <Route path="/collections" element={<ToolCollectionsPage />} />
        <Route path="/collections/:slug" element={<CollectionDetailPage />} />
        <Route path="/compare" element={<ToolComparisonsPage />} />
        <Route path="/compare/:slug" element={<ComparisonDetailPage />} />

        {/* User & Admin Dashboards */}
        <Route path="/dashboard" element={<UserDashboardPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/design-system" element={<DesignSystemShowcasePage />} />
        <Route path="/html-sitemap" element={<HTMLSitemapPage />} />
        <Route path="/seo-engine" element={<SEOEnginePage />} />
        <Route path="/seo-audit" element={<SEOEnginePage />} />

        {/* Direct Tool Routes */}
        <Route path="/tool/:slug" element={<ToolDetailPage />} />
        <Route path="/tools/:slug" element={<ToolDetailPage />} />

        {/* Category Archive */}
        <Route path="/category/:categorySlug" element={<CategoryPage />} />
        <Route path="/:categorySlug" element={<CategoryPage />} />
        <Route path="/:categorySlug/:toolSlug" element={<ToolDetailPage />} />

        {/* Error Pages */}
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="/500" element={<ServerErrorPage />} />
        <Route path="/maintenance" element={<MaintenancePage />} />
        <Route path="/offline" element={<OfflinePage />} />

        {/* Fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      </Suspense>
      <CookieBanner />
    </DefaultLayout>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <AdminProvider>
        <NotificationProvider>
          <AuthProvider>
            <SearchProvider>
              <ToastProvider>
                <BrowserRouter>
                  <AppContent />
                </BrowserRouter>
              </ToastProvider>
            </SearchProvider>
          </AuthProvider>
        </NotificationProvider>
      </AdminProvider>
    </ThemeProvider>
  );
}

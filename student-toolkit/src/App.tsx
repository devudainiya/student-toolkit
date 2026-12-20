import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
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
import { UserDashboardPage } from './pages/UserDashboardPage';
import { AdminPage } from './pages/AdminPage';
import { SearchPage } from './pages/SearchPage';
import { BlogPage } from './pages/BlogPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { BlogAuthorPage } from './pages/BlogAuthorPage';
import { BlogTagPage } from './pages/BlogTagPage';
import { TrendingArticlesPage } from './pages/TrendingArticlesPage';
import { PopularArticlesPage } from './pages/PopularArticlesPage';
import { NewestArticlesPage } from './pages/NewestArticlesPage';
import { ToolCollectionsPage } from './pages/ToolCollectionsPage';
import { CollectionDetailPage } from './pages/CollectionDetailPage';
import { ToolComparisonsPage } from './pages/ToolComparisonsPage';
import { ComparisonDetailPage } from './pages/ComparisonDetailPage';
import { DesignSystemShowcasePage } from './pages/DesignSystemShowcasePage';
import { HTMLSitemapPage } from './pages/HTMLSitemapPage';
import { SEOEnginePage } from './pages/SEOEnginePage';
import { PricingPage } from './pages/PricingPage';
import { TemplateMarketplacePage } from './pages/TemplateMarketplacePage';
import { GlossaryPage } from './pages/GlossaryPage';
import { HowToPage } from './pages/HowToPage';
import { BestToolsPage } from './pages/BestToolsPage';
import { AlternativesPage } from './pages/AlternativesPage';
import { DeveloperPage } from './pages/DeveloperPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ServerErrorPage } from './pages/ServerErrorPage';
import { MaintenancePage } from './pages/MaintenancePage';
import { OfflinePage } from './pages/OfflinePage';

// Import tool registry self-initialization
import './tools';

const AppContent: React.FC = () => {
  const { siteSettings } = useAdmin();

  if (siteSettings.maintenanceMode) {
    return <MaintenancePage />;
  }

  return (
    <DefaultLayout>
      <Routes>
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

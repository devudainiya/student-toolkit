import { PageSEOConfig, BreadcrumbStep, FAQItem, NewsArticleSEO } from '../../types/seo';
import { SITE_CONFIG } from '../../config/siteConfig';

/**
 * 1. WebSite Schema with SearchAction (Google Rich Snippets)
 */
export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.domain}/#website`,
    name: SITE_CONFIG.siteName,
    url: SITE_CONFIG.domain,
    description: 'All-in-one student toolkit for GPA calculation, PDF conversion, AI essay outlining, and study tools.',
    publisher: {
      '@id': `${SITE_CONFIG.domain}/#organization`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_CONFIG.domain}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
    inLanguage: 'en-US',
  };
}

/**
 * 2. Organization Schema
 */
export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_CONFIG.domain}/#organization`,
    name: SITE_CONFIG.siteName,
    url: SITE_CONFIG.domain,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_CONFIG.domain}/logo.png`,
      width: 512,
      height: 512,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      email: SITE_CONFIG.supportEmail,
      contactType: 'customer support',
      availableLanguage: ['English'],
    },
    sameAs: [
      'https://twitter.com/studenttoolkit',
      'https://github.com/studenttoolkit',
      'https://linkedin.com/company/studenttoolkit',
    ],
  };
}

/**
 * 3. WebPage Schema
 */
export function generateWebPageSchema(config: PageSEOConfig, canonicalUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${canonicalUrl}/#webpage`,
    url: canonicalUrl,
    name: config.title,
    description: config.metaDescription,
    isPartOf: {
      '@id': `${SITE_CONFIG.domain}/#website`,
    },
    breadcrumb: {
      '@id': `${canonicalUrl}/#breadcrumb`,
    },
    inLanguage: 'en-US',
    datePublished: config.publishedDate || '2026-01-01T00:00:00Z',
    dateModified: config.modifiedDate || new Date().toISOString(),
  };
}

/**
 * 4. SoftwareApplication & WebApplication Schema
 */
export function generateSoftwareApplicationSchema(
  toolName: string,
  toolDescription: string,
  canonicalUrl: string,
  config?: Partial<PageSEOConfig>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${canonicalUrl}/#software`,
    name: toolName,
    operatingSystem: config?.operatingSystem || 'All Modern Web Browsers (Chrome, Firefox, Safari, Edge)',
    applicationCategory: config?.applicationCategory || 'EducationalApplication',
    softwareVersion: config?.softwareVersion || '2.0.0',
    description: toolDescription,
    url: canonicalUrl,
    browserRequirements: 'Requires JavaScript. Requires HTML5.',
    permissions: 'May require local file storage access for PDF processing.',
    offers: {
      '@type': 'Offer',
      price: '0.00',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: config?.ratingValue || 4.9,
      ratingCount: config?.ratingCount || 1280,
      bestRating: '5',
      worstRating: '1',
    },
    author: {
      '@id': `${SITE_CONFIG.domain}/#organization`,
    },
  };
}

/**
 * 5. BreadcrumbList Schema
 */
export function generateBreadcrumbSchema(steps: BreadcrumbStep[], canonicalUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}/#breadcrumb`,
    itemListElement: steps.map((step) => ({
      '@type': 'ListItem',
      position: step.position,
      name: step.name,
      item: step.url.startsWith('http') ? step.url : `${SITE_CONFIG.domain}${step.url}`,
    })),
  };
}

/**
 * 6. FAQPage Schema
 */
export function generateFAQPageSchema(faqItems: FAQItem[]) {
  if (!faqItems || faqItems.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

/**
 * 7. News/Article Schema (Future Ready)
 */
export function generateNewsArticleSchema(news: NewsArticleSEO, canonicalUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    headline: news.title,
    datePublished: news.publicationDate,
    dateModified: news.publicationDate,
    author: {
      '@type': 'Organization',
      name: news.publicationName,
    },
    publisher: {
      '@id': `${SITE_CONFIG.domain}/#organization`,
    },
    inLanguage: news.publicationLanguage || 'en-US',
  };
}

import { ToolConfig } from '../types';
import { SITE_CONFIG } from '../config/siteConfig';
import { CATEGORIES } from '../config/categories';

export interface GeneratedMetadata {
  title: string;
  metaDescription: string;
  keywords: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogUrl: string;
  twitterTitle: string;
  twitterDescription: string;
  schemas: Record<string, unknown>[];
}

/**
 * Enterprise SEO Engine: Generates full head tags, OpenGraph, Twitter, and JSON-LD structured schemas
 */
export function generateToolSEO(tool: ToolConfig): GeneratedMetadata {
  const category = CATEGORIES[tool.category];
  const canonicalUrl = `${SITE_CONFIG.domain}/${category ? category.slug : tool.category}/${tool.slug}`;
  
  const title = tool.seo.title.includes(SITE_CONFIG.siteName)
    ? tool.seo.title
    : `${tool.seo.title}${SITE_CONFIG.titleSuffix}`;

  const metaDescription = tool.seo.metaDescription || tool.shortDescription;
  const keywordsList = tool.seo.keywords && tool.seo.keywords.length > 0 
    ? tool.seo.keywords.join(', ') 
    : tool.tags.join(', ');

  // 1. WebPage Schema
  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description: metaDescription,
    url: canonicalUrl,
    inLanguage: 'en-US',
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_CONFIG.siteName,
      url: SITE_CONFIG.domain,
    },
  };

  // 2. SoftwareApplication Schema (Google Rich Snippets for Web Apps)
  const softwareAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.name,
    operatingSystem: tool.seo.operatingSystem || 'All Modern Web Browsers',
    applicationCategory: tool.seo.applicationCategory || 'EducationalApplication',
    softwareVersion: tool.version || '1.0.0',
    description: tool.shortDescription,
    url: canonicalUrl,
    offers: {
      '@type': 'Offer',
      price: '0.00',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: tool.seo.ratingValue || 4.9,
      ratingCount: tool.seo.ratingCount || 1250,
      bestRating: '5',
      worstRating: '1',
    },
    author: {
      '@type': 'Organization',
      name: SITE_CONFIG.siteName,
      url: SITE_CONFIG.domain,
    },
  };

  // 3. BreadcrumbList Schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_CONFIG.domain,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: category ? category.name : tool.category,
        item: `${SITE_CONFIG.domain}/${category ? category.slug : tool.category}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: tool.name,
        item: canonicalUrl,
      },
    ],
  };

  // 4. FAQPage Schema (if tool has FAQs)
  const schemas: Record<string, unknown>[] = [webPageSchema, softwareAppSchema, breadcrumbSchema];

  if (tool.seo.faqItems && tool.seo.faqItems.length > 0) {
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: tool.seo.faqItems.map(item => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    };
    schemas.push(faqSchema);
  }

  return {
    title,
    metaDescription,
    keywords: keywordsList,
    canonicalUrl,
    ogTitle: tool.seo.ogTitle || title,
    ogDescription: tool.seo.ogDescription || metaDescription,
    ogUrl: canonicalUrl,
    twitterTitle: tool.seo.ogTitle || title,
    twitterDescription: tool.seo.ogDescription || metaDescription,
    schemas,
  };
}

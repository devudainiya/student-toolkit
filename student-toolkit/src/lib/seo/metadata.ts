import { PageSEOConfig, BreadcrumbStep } from '../../types/seo';
import { SITE_CONFIG } from '../../config/siteConfig';
import {
  generateWebSiteSchema,
  generateOrganizationSchema,
  generateWebPageSchema,
  generateSoftwareApplicationSchema,
  generateBreadcrumbSchema,
  generateFAQPageSchema,
} from './schemas';

export interface CompiledHeadMetadata {
  title: string;
  metaDescription: string;
  keywords: string;
  canonicalUrl: string;
  robots: string;
  ogTitle: string;
  ogDescription: string;
  ogUrl: string;
  ogImage: string;
  ogType: string;
  twitterCard: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  relPrev?: string;
  relNext?: string;
  schemas: Record<string, unknown>[];
}

/**
 * Normalizes path into an absolute canonical URL without trailing duplicate slashes or tracking parameters.
 */
export function buildCanonicalUrl(pathOrUrl: string, cleanParams = true): string {
  let url = pathOrUrl;
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    const cleanPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
    url = `${SITE_CONFIG.domain}${cleanPath}`;
  }

  try {
    const parsed = new URL(url);
    if (cleanParams) {
      // Strip tracking query parameters like utm_source, gclid, fbclid
      const trackingKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid', 'ref'];
      trackingKeys.forEach((key) => parsed.searchParams.delete(key));
    }
    // Standardize: no trailing slash except root domain
    let finalUrl = parsed.toString();
    if (finalUrl.endsWith('/') && parsed.pathname !== '/') {
      finalUrl = finalUrl.slice(0, -1);
    }
    return finalUrl;
  } catch {
    return url;
  }
}

/**
 * Builds dynamic metadata, social card properties, pagination links, and JSON-LD schemas
 */
export function buildPageSEO(config: PageSEOConfig, breadcrumbSteps?: BreadcrumbStep[]): CompiledHeadMetadata {
  // 1. Title formatting
  const title = config.title.includes(SITE_CONFIG.siteName)
    ? config.title
    : `${config.title}${SITE_CONFIG.titleSuffix}`;

  // 2. Meta description (bounded)
  const metaDescription = config.metaDescription.length > 160
    ? `${config.metaDescription.substring(0, 157)}...`
    : config.metaDescription;

  // 3. Keywords
  const keywords = config.keywords.join(', ');

  // 4. Canonical URL & Pagination
  const canonicalUrl = buildCanonicalUrl(config.canonicalUrl || window.location.pathname);

  let relPrev: string | undefined;
  let relNext: string | undefined;

  if (config.pageNumber && config.totalPages) {
    const baseUrl = config.baseUrlWithoutPagination || canonicalUrl;
    if (config.pageNumber > 1) {
      const prevPage = config.pageNumber - 1;
      relPrev = prevPage === 1 ? baseUrl : `${baseUrl}?page=${prevPage}`;
    }
    if (config.pageNumber < config.totalPages) {
      relNext = `${baseUrl}?page=${config.pageNumber + 1}`;
    }
  }

  // 5. Robots directive
  let robots = 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';
  if (config.noindex || config.nofollow) {
    const indexPart = config.noindex ? 'noindex' : 'index';
    const followPart = config.nofollow ? 'nofollow' : 'follow';
    robots = `${indexPart}, ${followPart}`;
  }

  // 6. OpenGraph & Twitter
  const ogTitle = config.ogTitle || title;
  const ogDescription = config.ogDescription || metaDescription;
  const ogImage = config.ogImage || `${SITE_CONFIG.domain}/og-default.png`;
  const ogType = config.ogType || 'website';
  const twitterCard = config.twitterCard || 'summary_large_image';

  // 7. Assemble Schemas
  const schemas: Record<string, unknown>[] = [
    generateWebSiteSchema(),
    generateOrganizationSchema(),
    generateWebPageSchema(config, canonicalUrl),
  ];

  // Software App Schema if app metadata is provided
  if (config.softwareVersion || config.operatingSystem || config.applicationCategory) {
    schemas.push(
      generateSoftwareApplicationSchema(config.title, config.metaDescription, canonicalUrl, config)
    );
  }

  // Breadcrumbs Schema
  if (breadcrumbSteps && breadcrumbSteps.length > 0) {
    schemas.push(generateBreadcrumbSchema(breadcrumbSteps, canonicalUrl));
  }

  // FAQ Schema
  if (config.faqItems && config.faqItems.length > 0) {
    const faqSchema = generateFAQPageSchema(config.faqItems);
    if (faqSchema) schemas.push(faqSchema);
  }

  return {
    title,
    metaDescription,
    keywords,
    canonicalUrl,
    robots,
    ogTitle,
    ogDescription,
    ogUrl: canonicalUrl,
    ogImage,
    ogType,
    twitterCard,
    twitterTitle: ogTitle,
    twitterDescription: ogDescription,
    twitterImage: ogImage,
    relPrev,
    relNext,
    schemas,
  };
}

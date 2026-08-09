import { SITE_CONFIG } from '../../config/siteConfig.ts';

/**
 * Enterprise Production Robots.txt Generator
 */
export function generateRobotsTxt(): string {
  return `# Production Robots.txt - ${SITE_CONFIG.siteName}
# Target Scale: 250+ Programmatic Pages

User-agent: *
Allow: /
Allow: /calculators/
Allow: /pdf-tools/
Allow: /ai-tools/
Allow: /writing-tools/
Allow: /study-tools/
Allow: /html-sitemap

# Restrict Admin & Internal API routes
Disallow: /api/
Disallow: /admin/
Disallow: /_next/
Disallow: /search?*
Disallow: /*?utm_*
Disallow: /*?fbclid=*

# Specific Crawler Directives
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

# AI Crawlers Controls
User-agent: GPTBot
Disallow: /api/

User-agent: CCBot
Disallow: /api/

# Sitemap Locations Index
Sitemap: ${SITE_CONFIG.domain}/sitemap.xml
Sitemap: ${SITE_CONFIG.domain}/sitemap-tools.xml
Sitemap: ${SITE_CONFIG.domain}/sitemap-categories.xml
Sitemap: ${SITE_CONFIG.domain}/sitemap-pages.xml
Sitemap: ${SITE_CONFIG.domain}/sitemap-images.xml
Sitemap: ${SITE_CONFIG.domain}/sitemap-news.xml
`;
}

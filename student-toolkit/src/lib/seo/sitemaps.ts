import { ToolConfig } from '../../types/index.ts';
import { SitemapItem, NewsArticleSEO } from '../../types/seo.ts';
import { SITE_CONFIG } from '../../config/siteConfig.ts';
import { CATEGORIES } from '../../config/categories';
import { buildCanonicalUrl } from './metadata';
import { TOPIC_CLUSTERS } from './programmaticSeo';

/**
 * Formats date into ISO 8601 string for XML sitemaps
 */
function getIsoDate(dateStr?: string): string {
  if (!dateStr) return new Date().toISOString().split('T')[0];
  try {
    return new Date(dateStr).toISOString().split('T')[0];
  } catch {
    return new Date().toISOString().split('T')[0];
  }
}

/**
 * 1. Generates Sitemap Index (sitemap.xml)
 */
export function generateSitemapIndexXML(): string {
  const lastMod = getIsoDate();
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_CONFIG.domain}/sitemap-pages.xml</loc>
    <lastmod>${lastMod}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_CONFIG.domain}/sitemap-categories.xml</loc>
    <lastmod>${lastMod}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_CONFIG.domain}/sitemap-tools.xml</loc>
    <lastmod>${lastMod}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_CONFIG.domain}/sitemap-images.xml</loc>
    <lastmod>${lastMod}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_CONFIG.domain}/sitemap-news.xml</loc>
    <lastmod>${lastMod}</lastmod>
  </sitemap>
</sitemapindex>`;
}

/**
 * 2. Generates Static Pages Sitemap (sitemap-pages.xml)
 */
export function generatePagesSitemapXML(): string {
  const pages: SitemapItem[] = [
    { url: '/', priority: 1.0, changefreq: 'daily' },
    { url: '/html-sitemap', priority: 0.8, changefreq: 'weekly' },
    { url: '/seo-audit', priority: 0.7, changefreq: 'weekly' },
  ];

  const itemsXml = pages
    .map(
      (p) => `  <url>
    <loc>${buildCanonicalUrl(p.url)}</loc>
    <lastmod>${getIsoDate()}</lastmod>
    <changefreq>${p.changefreq || 'weekly'}</changefreq>
    <priority>${p.priority?.toFixed(1) || '0.8'}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${itemsXml}
</urlset>`;
}

/**
 * 3. Generates Category & Cluster Sitemap (sitemap-categories.xml)
 */
export function generateCategorySitemapXML(): string {
  const categoryList = Object.values(CATEGORIES);
  const itemsXml = categoryList
    .map((cat) => {
      const canonical = buildCanonicalUrl(`/${cat.slug}`);
      return `  <url>
    <loc>${canonical}</loc>
    <lastmod>${getIsoDate()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${itemsXml}
</urlset>`;
}

/**
 * 4. Generates Tool Pages Sitemap (sitemap-tools.xml)
 */
export function generateToolsSitemapXML(tools: ToolConfig[]): string {
  const itemsXml = tools
    .filter((t) => t.status === 'active' || t.status === 'beta')
    .map((t) => {
      const category = CATEGORIES[t.category];
      const path = `/${category ? category.slug : t.category}/${t.slug}`;
      const canonical = buildCanonicalUrl(path);
      const priority = t.isPopular ? 1.0 : t.isTrending ? 0.9 : 0.8;
      return `  <url>
    <loc>${canonical}</loc>
    <lastmod>${getIsoDate()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority.toFixed(1)}</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${itemsXml}
</urlset>`;
}

/**
 * 5. Generates Image Sitemap (sitemap-images.xml)
 */
export function generateImageSitemapXML(tools: ToolConfig[]): string {
  const itemsXml = tools.map((t) => {
    const category = CATEGORIES[t.category];
    const canonical = buildCanonicalUrl(`/${category ? category.slug : t.category}/${t.slug}`);
    return `  <url>
    <loc>${canonical}</loc>
    <image:image>
      <image:loc>${SITE_CONFIG.domain}/og-${t.slug}.png</image:loc>
      <image:title>${t.name} Banner</image:title>
      <image:caption>${t.shortDescription}</image:caption>
    </image:image>
  </url>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${itemsXml}
</urlset>`;
}

/**
 * 6. Generates News Sitemap (sitemap-news.xml - Future Ready)
 */
export function generateNewsSitemapXML(): string {
  const sampleNews: NewsArticleSEO[] = [
    {
      title: 'Student Toolkit Launches 2026 High-Performance Technical SEO Engine for 250+ Pages',
      publicationName: 'Student Toolkit Press',
      publicationLanguage: 'en',
      publicationDate: new Date().toISOString(),
      keywords: ['SEO', 'EdTech', 'Student Calculators', 'Gemini AI'],
    },
  ];

  const itemsXml = sampleNews
    .map((article) => {
      const canonical = buildCanonicalUrl('/news/seo-engine-launch-2026');
      return `  <url>
    <loc>${canonical}</loc>
    <news:news>
      <news:publication>
        <news:name>${article.publicationName}</news:name>
        <news:language>${article.publicationLanguage}</news:language>
      </news:publication>
      <news:publication_date>${getIsoDate(article.publicationDate)}</news:publication_date>
      <news:title>${article.title}</news:title>
    </news:news>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${itemsXml}
</urlset>`;
}

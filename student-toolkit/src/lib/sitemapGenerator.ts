import { toolRegistry } from '../registry/ToolRegistry';
import { categoryRegistry } from '../registry/CategoryRegistry';
import { blogRegistry } from '../registry/BlogRegistry';
import { SITE_CONFIG } from '../config/siteConfig';

export interface SitemapURL {
  loc: string;
  lastmod: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: number;
}

export function generateSitemapURLList(): SitemapURL[] {
  const domain = SITE_CONFIG.domain.replace(/\/$/, '');
  const now = new Date().toISOString().split('T')[0];
  const urls: SitemapURL[] = [];

  // 1. Static Core Pages
  const staticRoutes = [
    { path: '/', priority: 1.0, changefreq: 'daily' as const },
    { path: '/blog', priority: 0.9, changefreq: 'daily' as const },
    { path: '/blog/trending', priority: 0.8, changefreq: 'daily' as const },
    { path: '/blog/popular', priority: 0.8, changefreq: 'daily' as const },
    { path: '/blog/newest', priority: 0.8, changefreq: 'daily' as const },
    { path: '/collections', priority: 0.8, changefreq: 'weekly' as const },
    { path: '/compare', priority: 0.8, changefreq: 'weekly' as const },
    { path: '/html-sitemap', priority: 0.5, changefreq: 'monthly' as const },
    { path: '/search', priority: 0.6, changefreq: 'weekly' as const },
  ];

  staticRoutes.forEach((route) => {
    urls.push({
      loc: `${domain}${route.path}`,
      lastmod: now,
      changefreq: route.changefreq,
      priority: route.priority,
    });
  });

  // 2. Categories
  categoryRegistry.getAllCategories().forEach((cat) => {
    urls.push({
      loc: `${domain}/category/${cat.slug}`,
      lastmod: now,
      changefreq: 'weekly',
      priority: 0.8,
    });
  });

  // 3. Interactive Tools
  toolRegistry.getAllConfigs().forEach((tool) => {
    urls.push({
      loc: `${domain}/tool/${tool.slug}`,
      lastmod: tool.updatedDate || tool.publishDate || now,
      changefreq: 'weekly',
      priority: 0.9,
    });
  });

  // 4. Blog Articles
  blogRegistry.getAllArticles().forEach((article) => {
    urls.push({
      loc: `${domain}/blog/${article.slug}`,
      lastmod: article.updatedDate || article.publishDate || now,
      changefreq: 'weekly',
      priority: 0.85,
    });
  });

  // 5. Tool Collections
  blogRegistry.getAllCollections().forEach((coll) => {
    urls.push({
      loc: `${domain}/collections/${coll.slug}`,
      lastmod: now,
      changefreq: 'weekly',
      priority: 0.75,
    });
  });

  // 6. Tool Comparisons
  blogRegistry.getAllComparisons().forEach((comp) => {
    urls.push({
      loc: `${domain}/compare/${comp.slug}`,
      lastmod: now,
      changefreq: 'weekly',
      priority: 0.75,
    });
  });

  // 7. Authors
  blogRegistry.getAllAuthors().forEach((auth) => {
    urls.push({
      loc: `${domain}/blog/author/${auth.slug}`,
      lastmod: now,
      changefreq: 'monthly',
      priority: 0.6,
    });
  });

  return urls;
}

export function generateXmlSitemap(): string {
  const urlList = generateSitemapURLList();

  const xmlEntries = urlList
    .map(
      (item) => `  <url>
    <loc>${item.loc}</loc>
    <lastmod>${item.lastmod}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority.toFixed(2)}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlEntries}
</urlset>`;
}

export function generateRssFeed(): string {
  const domain = SITE_CONFIG.domain.replace(/\/$/, '');
  const articles = blogRegistry.getNewestArticles(20);

  const itemsXml = articles
    .map(
      (article) => `    <item>
      <title><![CDATA[${article.title}]]></title>
      <link>${domain}/blog/${article.slug}</link>
      <guid isPermaLink="true">${domain}/blog/${article.slug}</guid>
      <description><![CDATA[${article.excerpt}]]></description>
      <pubDate>${new Date(article.publishDate).toUTCString()}</pubDate>
      <author><![CDATA[${article.author.name}]]></author>
      <category><![CDATA[${article.category}]]></category>
    </item>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Student Toolkit - Study & Productive Academic Blog</title>
    <link>${domain}/blog</link>
    <description>In-depth academic guides, AI study tips, PDF tutorials, and student productivity software updates.</description>
    <language>en-us</language>
    <atom:link href="${domain}/feed.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>`;
}

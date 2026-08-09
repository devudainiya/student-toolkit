import { SITE_CONFIG } from '../config/siteConfig';
import { ToolConfig, ToolMetadata, InternalLinkItem } from '../types';

export interface GeneratedSEOPackage {
  title: string;
  metaDescription: string;
  keywords: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogType: string;
  ogUrl: string;
  ogImage: string;
  twitterCard: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  breadcrumbs: Array<{ label: string; url: string }>;
  faqs: Array<{ question: string; answer: string }>;
  schemas: Record<string, any>[];
  internalLinks: InternalLinkItem[];
}

export class SEORegistryEngine {
  /**
   * Generates complete, enterprise-grade SEO package dynamically for any tool configuration or metadata
   */
  public generateToolSEOPackage(
    toolConfig: ToolConfig,
    customMetadata?: Partial<ToolMetadata>
  ): GeneratedSEOPackage {
    const domain = SITE_CONFIG.domain.replace(/\/$/, '');
    const categorySlug = toolConfig.category;
    const toolSlug = toolConfig.slug;
    const canonicalUrl = customMetadata?.canonicalUrl || `${domain}/${categorySlug}/${toolSlug}`;

    const title = toolConfig.seo?.title || `${toolConfig.name} - Free ${SITE_CONFIG.siteName}`;
    const metaDescription =
      toolConfig.seo?.metaDescription ||
      toolConfig.shortDescription ||
      `Use ${toolConfig.name} for free. Instant, secure, client-side student tool.`;

    const rawKeywords = [
      ...(toolConfig.seo?.keywords || []),
      ...(toolConfig.tags || []),
      toolConfig.name,
      toolConfig.category,
      'student toolkit',
      'free online tool',
    ];
    const keywords = Array.from(new Set(rawKeywords)).join(', ');

    const featuredImage =
      customMetadata?.featuredImage ||
      toolConfig.featuredImage ||
      `${domain}/assets/og-default.png`;

    const breadcrumbs = customMetadata?.breadcrumb || [
      { label: 'Home', url: '/' },
      { label: toolConfig.category.replace('-', ' ').toUpperCase(), url: `/${categorySlug}` },
      { label: toolConfig.name, url: `/${categorySlug}/${toolSlug}` },
    ];

    const faqs = customMetadata?.faqs || toolConfig.seo?.faqItems || [];

    // Construct SoftwareApplication Schema
    const softwareSchema = {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: toolConfig.name,
      operatingSystem: toolConfig.seo?.operatingSystem || 'All Web Browsers',
      applicationCategory: toolConfig.seo?.applicationCategory || 'EducationalApplication',
      softwareVersion: toolConfig.version || '1.0.0',
      offers: {
        '@type': 'Offer',
        price: '0.00',
        priceCurrency: 'USD',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: toolConfig.seo?.ratingValue || 4.9,
        ratingCount: toolConfig.seo?.ratingCount || 1250,
      },
      author: {
        '@type': 'Organization',
        name: toolConfig.author || SITE_CONFIG.siteName,
        url: domain,
      },
    };

    // Construct BreadcrumbList Schema
    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.label,
        item: b.url.startsWith('http') ? b.url : `${domain}${b.url}`,
      })),
    };

    const schemas: Record<string, any>[] = [softwareSchema, breadcrumbSchema];

    // FAQ Schema
    if (faqs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      });
    }

    // Default internal links if not set
    const internalLinks: InternalLinkItem[] = customMetadata?.internalLinks ||
      toolConfig.internalLinks || [
        {
          label: 'Academic Calculators',
          url: '/calculators',
          description: 'Explore GPA, grade estimation, and science calculators.',
        },
        {
          label: 'PDF Student Utilities',
          url: '/pdf-tools',
          description: 'Merge, compress, and extract textbook PDFs securely.',
        },
        {
          label: 'AI Writing Assistants',
          url: '/ai-tools',
          description: 'Outline essays and summarize study notes with Gemini AI.',
        },
      ];

    return {
      title,
      metaDescription,
      keywords,
      canonicalUrl,
      ogTitle: toolConfig.seo?.ogTitle || title,
      ogDescription: toolConfig.seo?.ogDescription || metaDescription,
      ogType: toolConfig.seo?.ogType || 'website',
      ogUrl: canonicalUrl,
      ogImage: featuredImage,
      twitterCard: toolConfig.seo?.twitterCard || 'summary_large_image',
      twitterTitle: title,
      twitterDescription: metaDescription,
      twitterImage: featuredImage,
      breadcrumbs,
      faqs,
      schemas,
      internalLinks,
    };
  }

  /**
   * Generates SEO package for Blog Articles
   */
  public generateArticleSEOPackage(article: any): GeneratedSEOPackage {
    const domain = SITE_CONFIG.domain.replace(/\/$/, '');
    const title = article.seoTitle || article.title || 'Blog Article';
    const metaDescription = article.metaDescription || article.excerpt || '';
    const canonicalUrl = `${domain}/blog/${article.slug || 'article'}`;

    return {
      title,
      metaDescription,
      keywords: article.tags?.join(', ') || 'blog, article, student toolkit',
      canonicalUrl,
      ogTitle: title,
      ogDescription: metaDescription,
      ogType: 'article',
      ogUrl: canonicalUrl,
      ogImage: article.featuredImage || `${domain}/assets/og-default.png`,
      twitterCard: 'summary_large_image',
      twitterTitle: title,
      twitterDescription: metaDescription,
      twitterImage: article.featuredImage || `${domain}/assets/og-default.png`,
      breadcrumbs: [
        { label: 'Home', url: '/' },
        { label: 'Blog', url: '/blog' },
        { label: title, url: `/blog/${article.slug}` },
      ],
      faqs: article.faqs || [],
      schemas: [],
      internalLinks: [],
    };
  }

  /**
   * Generates general SEO package for static pages
   */
  public generatePageSEOPackage(title: string, description: string, path: string): GeneratedSEOPackage {
    const domain = SITE_CONFIG.domain.replace(/\/$/, '');
    const canonicalUrl = `${domain}${path}`;

    return {
      title: `${title} | ${SITE_CONFIG.siteName}`,
      metaDescription: description,
      keywords: 'student toolkit, free online tools',
      canonicalUrl,
      ogTitle: title,
      ogDescription: description,
      ogType: 'website',
      ogUrl: canonicalUrl,
      ogImage: `${domain}/assets/og-default.png`,
      twitterCard: 'summary_large_image',
      twitterTitle: title,
      twitterDescription: description,
      twitterImage: `${domain}/assets/og-default.png`,
      breadcrumbs: [
        { label: 'Home', url: '/' },
        { label: title, url: path },
      ],
      faqs: [],
      schemas: [],
      internalLinks: [],
    };
  }
}

export const seoRegistry = new SEORegistryEngine();

import { CategoryId } from './index.ts';

export type SearchIntent = 'informational' | 'transactional' | 'navigational' | 'commercial';

export interface KeywordMap {
  primaryKeyword: string;
  secondaryKeywords: string[];
  lsiKeywords: string[];
  searchIntent: SearchIntent;
  targetSearchVolume?: string; // e.g. "10k-50k/mo"
  competition?: 'low' | 'medium' | 'high';
}

export interface TopicCluster {
  id: string;
  pillarName: string;
  pillarSlug: string;
  description: string;
  categoryId: CategoryId;
  primaryKeyword: string;
  subClusterToolIds: string[];
  longTailVariations: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ImageSEO {
  url: string;
  altText: string;
  caption?: string;
  title?: string;
  width?: number;
  height?: number;
}

export interface NewsArticleSEO {
  title: string;
  publicationName: string;
  publicationLanguage: string;
  publicationDate: string; // ISO 8601
  access?: 'Subscription' | 'Registration';
  genres?: string;
  keywords?: string[];
}

export interface PageSEOConfig {
  title: string;
  metaDescription: string;
  keywords: string[];
  canonicalUrl?: string;
  noindex?: boolean;
  nofollow?: boolean;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'product';
  twitterCard?: 'summary' | 'summary_large_image';
  faqItems?: FAQItem[];
  softwareVersion?: string;
  operatingSystem?: string;
  applicationCategory?: string;
  ratingValue?: number;
  ratingCount?: number;
  authorName?: string;
  publishedDate?: string;
  modifiedDate?: string;
  images?: ImageSEO[];
  pageNumber?: number;
  totalPages?: number;
  baseUrlWithoutPagination?: string;
  topicClusterId?: string;
  keywordMap?: KeywordMap;
}

export interface BreadcrumbStep {
  name: string;
  url: string;
  position: number;
}

export interface SEORuleResult {
  ruleId: string;
  label: string;
  status: 'pass' | 'warning' | 'fail';
  scoreImpact: number; // e.g. -10, +15
  message: string;
  recommendation?: string;
}

export interface SEOAuditReport {
  score: number; // 0 - 100
  grade: 'A+' | 'A' | 'B' | 'C' | 'D' | 'F';
  titleLength: number;
  descriptionLength: number;
  hasCanonical: boolean;
  hasJsonLd: boolean;
  hasOpenGraph: boolean;
  hasTwitterCard: boolean;
  hasFaqSchema: boolean;
  hasBreadcrumbSchema: boolean;
  hasAltText: boolean;
  keywordDensityScore: number;
  ruleResults: SEORuleResult[];
  rawSchemas: Record<string, unknown>[];
}

export interface RelatedToolSuggestion {
  toolId: string;
  slug: string;
  name: string;
  category: CategoryId;
  shortDescription: string;
  relevanceScore: number; // 0 to 1
  matchingTags: string[];
  suggestedAnchorText: string;
  clusterContext?: string;
}

export interface SitemapItem {
  url: string;
  lastmod?: string;
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
  images?: Array<{ loc: string; title?: string; caption?: string }>;
  news?: NewsArticleSEO;
}

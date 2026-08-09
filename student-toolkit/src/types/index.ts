import type { ComponentType } from 'react';
export * from './blog.ts';
export * from './seo.ts';

export type CategoryId = 
  | 'calculators'
  | 'pdf-tools'
  | 'image-tools'
  | 'ai-tools'
  | 'writing-tools'
  | 'study-tools';

export type ToolDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface ToolCategory {
  id: CategoryId;
  name: string;
  slug: string;
  description: string;
  iconName: string;
  badge?: string;
  color: string; // Tailwind color class or hex token
  gradient: string;
  toolCountEstimate: number; // e.g. 50
  popularKeywords: string[];
}

export interface InternalLinkItem {
  label: string;
  url: string;
  anchorText?: string;
  description?: string;
}

export interface ToolSEOData {
  title: string;
  metaDescription: string;
  keywords: string[];
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: 'website' | 'article' | 'product';
  twitterCard?: 'summary' | 'summary_large_image';
  faqItems?: Array<{ question: string; answer: string }>;
  softwareVersion?: string;
  operatingSystem?: string;
  applicationCategory?: string;
  ratingValue?: number;
  ratingCount?: number;
  featuredImage?: string;
  breadcrumb?: Array<{ label: string; url: string }>;
  jsonLd?: Record<string, any>;
  internalLinks?: InternalLinkItem[];
  searchIndex?: {
    weight?: number;
    boostedTerms?: string[];
    indexedContent?: string;
  };
}

export interface ToolMetadata {
  title: string;
  slug: string;
  description: string;
  keywords: string[];
  category: CategoryId;
  difficulty?: ToolDifficulty;
  featuredImage?: string;
  author: string;
  publishDate: string;
  updatedDate: string;
  faqs: Array<{ question: string; answer: string }>;
  relatedTools?: string[];
  tags: string[];
  jsonLd?: Record<string, any>;
  canonicalUrl?: string;
  breadcrumb?: Array<{ label: string; url: string }>;
  ads?: {
    enabled: boolean;
    placements?: Array<'header' | 'sidebar' | 'inline' | 'footer'>;
  };
  analytics?: {
    eventCategory: string;
    trackingId?: string;
    customMetrics?: Record<string, any>;
  };
  searchIndex?: {
    weight?: number;
    boostedTerms?: string[];
    indexedContent?: string;
  };
  internalLinks?: InternalLinkItem[];
}

export interface ToolConfig {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  longDescription?: string;
  category: CategoryId;
  difficulty?: ToolDifficulty;
  iconName: string;
  version: string;
  author: string;
  publishDate?: string;
  updatedDate?: string;
  status: 'active' | 'beta' | 'maintenance' | 'deprecated';
  featuredImage?: string;
  badges?: string[];
  isPopular?: boolean;
  isTrending?: boolean;
  isNew?: boolean;
  estimatedTime?: string; // e.g., 'Instant', '2 mins'
  seo: ToolSEOData;
  features: string[];
  howToSteps?: Array<{ step: number; title: string; text: string }>;
  relatedToolIds?: string[];
  tags: string[];
  adPlacements?: Array<'header' | 'sidebar' | 'inline' | 'footer'>;
  analyticsConfig?: {
    eventCategory: string;
    trackingId?: string;
  };
  searchIndexConfig?: {
    weight?: number;
    boostedTerms?: string[];
    indexedContent?: string;
  };
  internalLinks?: InternalLinkItem[];
}

export interface UniversalToolDefinition {
  config: ToolConfig;
  metadata: ToolMetadata;
  page: ComponentType<any> | (() => Promise<{ default: ComponentType<any> }>);
}

export interface ToolModule extends ToolConfig {
  Component: ComponentType;
}

export interface SearchFilter {
  query: string;
  category?: CategoryId | 'all';
  tag?: string;
  difficulty?: ToolDifficulty | 'all';
  sortBy?: 'relevance' | 'popular' | 'newest' | 'name' | 'rating';
}

export interface AdminFeatureToggle {
  key: string;
  label: string;
  description: string;
  isEnabled: boolean;
  category: 'system' | 'ads' | 'ai' | 'seo';
}

export interface AdUnitConfig {
  id: string;
  slotId: string;
  placement: 'header' | 'sidebar' | 'content_top' | 'content_bottom' | 'footer' | 'sticky_bottom';
  format: 'responsive' | 'rectangle' | 'banner' | 'leaderboard';
  isActive: boolean;
  label: string;
}

export interface SiteSettings {
  siteName: string;
  domain: string;
  titleSuffix: string;
  maintenanceMode: boolean;
  enableAds: boolean;
  enableAiFeatures: boolean;
  ga4TrackingId: string;
  googleAdsenseClient: string;
  supportEmail: string;
}

export interface UserBookmark {
  toolId: string;
  savedAt: string;
}

export interface RecentTool {
  toolId: string;
  accessedAt: string;
}

export interface UsageAnalyticsEvent {
  id: string;
  toolId: string;
  action: string;
  category: string;
  label?: string;
  value?: number;
  timestamp: number;
}

// Monetization & Affiliate Types
export interface AffiliateProduct {
  id: string;
  title: string;
  category: 'tool' | 'book' | 'software' | 'course';
  description: string;
  price: string;
  rating: number;
  reviewsCount: number;
  badge?: string;
  imageUrl: string;
  affiliateUrl: string;
  targetAudience: string[];
  discountCode?: string;
  vendorName: string;
}

export interface DigitalTemplate {
  id: string;
  title: string;
  slug: string;
  category: 'notion' | 'latex' | 'excel' | 'anki' | 'pdf';
  description: string;
  price: number; // 0 for free student templates
  fileType: string;
  downloadsCount: number;
  rating: number;
  previewImageUrl: string;
  downloadUrl: string;
  features: string[];
  tags: string[];
}

export interface GlossaryTerm {
  id: string;
  term: string;
  slug: string;
  category: CategoryId | 'academic' | 'edtech';
  shortDefinition: string;
  fullDefinition: string;
  formula?: string;
  exampleUsage: string;
  relatedToolIds: string[];
  relatedTermIds: string[];
  faqs?: Array<{ question: string; answer: string }>;
}

export interface HowToGuide {
  id: string;
  title: string;
  slug: string;
  targetOutcome: string;
  category: CategoryId;
  estimatedTime: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  steps: Array<{
    stepNumber: number;
    title: string;
    description: string;
    proTip?: string;
  }>;
  embeddedToolId?: string;
  relatedToolIds: string[];
  author: string;
  updatedDate: string;
}

export interface ToolAlternative {
  id: string;
  toolSlug: string;
  toolName: string;
  originalToolName: string;
  isFree: boolean;
  rating: number;
  keyFeatures: string[];
  pros: string[];
  cons: string[];
  verdict: string;
  comparisonPoints: Array<{ metric: string; targetValue: string; competitorValue: string }>;
}

export interface BestToolItem {
  rank: number;
  toolId: string;
  customTitle?: string;
  highlightBadge?: string;
  verdictSummary: string;
  pros: string[];
  cons: string[];
}

export interface BestToolsCollection {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: CategoryId | 'general';
  targetAudience: string;
  updatedYear: number;
  description: string;
  items: BestToolItem[];
  faqs: Array<{ question: string; answer: string }>;
}


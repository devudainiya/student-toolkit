import { SiteSettings, AdminFeatureToggle, AdUnitConfig } from '../types/index.ts';

export const SITE_CONFIG: SiteSettings = {
  siteName: 'PadhakuKit',
  // Fallback only. Pages use the address they are actually served from (see SEOHead and the server).
  domain: 'https://padhakukit.com',
  titleSuffix: ' | PadhakuKit SaaS',
  maintenanceMode: false,
  enableAds: true,
  enableAiFeatures: true,
  // Analytics and AdSense ids are set as Render environment variables (GA_MEASUREMENT_ID, ADSENSE_CLIENT), not here.
  ga4TrackingId: '',
  googleAdsenseClient: '',
  supportEmail: 'hello@padhakukit.com', // create this mailbox after you buy the domain, or change it here
};

export const INITIAL_FEATURE_TOGGLES: AdminFeatureToggle[] = [
  {
    key: 'enable_ai_tools',
    label: 'Gemini AI Integration',
    description: 'Enable server-side Gemini 3.6 Flash AI generation for all AI student tools.',
    isEnabled: true,
    category: 'ai',
  },
  {
    key: 'enable_adsense',
    label: 'Google AdSense Banners',
    description: 'Display programmatic advertisement placeholders across tool sidebar and top banners.',
    isEnabled: true,
    category: 'ads',
  },
  {
    key: 'enable_instant_search',
    label: 'Instant Search & Hotkeys',
    description: 'Enable global Cmd+K quick search modal with client-side indexing.',
    isEnabled: true,
    category: 'system',
  },
  {
    key: 'enable_schema_ld',
    label: 'Dynamic JSON-LD Schema',
    description: 'Inject structured SoftwareApplication, FAQPage, and BreadcrumbList schemas into HTML head.',
    isEnabled: true,
    category: 'seo',
  },
  {
    key: 'enable_user_history',
    label: 'Local History & Bookmarks',
    description: 'Store recently used tools and user favorites in localStorage.',
    isEnabled: true,
    category: 'system',
  },
];

export const INITIAL_AD_UNITS: AdUnitConfig[] = [
  {
    id: 'ad-header-top',
    slotId: '1001234',
    placement: 'header',
    format: 'leaderboard',
    isActive: true,
    label: 'Top Header Banner (728x90 / Responsive)',
  },
  {
    id: 'ad-sidebar-rect',
    slotId: '1005678',
    placement: 'sidebar',
    format: 'rectangle',
    isActive: true,
    label: 'Sidebar Sticky Rectangle (300x250)',
  },
  {
    id: 'ad-content-bottom',
    slotId: '1009012',
    placement: 'content_bottom',
    format: 'responsive',
    isActive: true,
    label: 'Tool Result Bottom Unit',
  },
];

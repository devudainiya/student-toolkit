import { analyticsRegistry } from '../registry/AnalyticsRegistry';

export interface AnalyticsEventPayload {
  eventName: string;
  category: string;
  label?: string;
  value?: number;
  params?: Record<string, any>;
  timestamp?: number;
}

export interface CoreWebVitalMetric {
  name: 'LCP' | 'FID' | 'CLS' | 'TTFB' | 'INP';
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
}

class UniversalAnalyticsEngine {
  private ga4Id: string = 'G-STK2026APP';
  private clarityId: string = 'clarity_stk_2026';
  private isInitialized: boolean = false;

  constructor() {
    this.initProviders();
  }

  private initProviders() {
    if (typeof window === 'undefined') return;

    // Initialize mock GA4 / gtag if not present
    if (!window.gtag) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function (...args: any[]) {
        window.dataLayer.push(args);
      };
    }

    // Initialize mock Clarity if not present
    if (!window.clarity) {
      window.clarity = function (...args: any[]) {
        (window.clarity as any).q = (window.clarity as any).q || [];
(window.clarity as any).q.push(args);
      };
    }

    this.isInitialized = true;
  }

  /**
   * Primary dispatch endpoint for all analytics events across connected providers
   */
  public dispatch(payload: AnalyticsEventPayload): void {
    const timestamp = payload.timestamp || Date.now();
    const eventData = { ...payload, timestamp };

    // 1. Log to local Analytics Registry Engine
    analyticsRegistry.track(
      payload.eventName,
      payload.params?.toolId || 'platform',
      payload.category,
      payload.label,
      payload.value
    );

    // 2. Dispatch to Google Analytics 4 (gtag)
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', payload.eventName, {
        event_category: payload.category,
        event_label: payload.label,
        value: payload.value,
        ...payload.params,
      });
    }

    // 3. Dispatch to Microsoft Clarity
    if (typeof window !== 'undefined' && window.clarity) {
      window.clarity('event', payload.eventName, {
        category: payload.category,
        label: payload.label,
      });
    }

    // Dev mode debug logging
    if (typeof process !== 'undefined' && process.env?.NODE_ENV !== 'production') {
      console.log(`📊 [AnalyticsEngine] Dispatched: ${payload.eventName}`, eventData);
    }
  }

  // Specialized Helper Trackers
  public trackToolUsage(toolId: string, action: string, category: string, label?: string, value?: number) {
    this.dispatch({
      eventName: 'tool_execution',
      category: `tool_${category}`,
      label: label || `${toolId}:${action}`,
      value,
      params: { toolId, action, category },
    });
  }

  public trackSearchQuery(query: string, resultCount: number) {
    this.dispatch({
      eventName: 'site_search',
      category: 'search',
      label: query,
      value: resultCount,
      params: { search_term: query, result_count: resultCount },
    });
  }

  public trackCategoryView(categoryName: string) {
    this.dispatch({
      eventName: 'category_view',
      category: 'navigation',
      label: categoryName,
      params: { category: categoryName },
    });
  }

  public trackDownload(fileName: string, toolId: string, fileType: string) {
    this.dispatch({
      eventName: 'file_download',
      category: 'conversion',
      label: `${toolId}_${fileType}`,
      params: { fileName, toolId, fileType },
    });
  }

  public trackShare(platform: string, toolId: string, url: string) {
    this.dispatch({
      eventName: 'social_share',
      category: 'engagement',
      label: `${platform}:${toolId}`,
      params: { platform, toolId, url },
    });
  }

  public trackScrollDepth(percentage: number) {
    this.dispatch({
      eventName: 'scroll_depth',
      category: 'user_engagement',
      label: `${percentage}%`,
      value: percentage,
      params: { depth: percentage },
    });
  }

  public trackTimeOnPage(seconds: number, pageUrl: string) {
    this.dispatch({
      eventName: 'time_on_page',
      category: 'user_engagement',
      label: pageUrl,
      value: seconds,
      params: { duration_seconds: seconds, url: pageUrl },
    });
  }

  public trackBounceRate(isBounce: boolean, pageUrl: string) {
    this.dispatch({
      eventName: isBounce ? 'session_bounce' : 'session_engaged',
      category: 'engagement_quality',
      label: pageUrl,
      params: { is_bounce: isBounce, page: pageUrl },
    });
  }

  public trackConversion(conversionType: string, value?: number) {
    this.dispatch({
      eventName: 'conversion',
      category: 'monetization',
      label: conversionType,
      value: value || 1,
      params: { conversion_type: conversionType },
    });
  }

  public trackAdClick(adPlacement: string, adId: string) {
    this.dispatch({
      eventName: 'ad_click',
      category: 'adsense',
      label: `${adPlacement}:${adId}`,
      params: { adPlacement, adId },
    });
  }

  public trackAffiliateClick(vendorName: string, itemTitle: string) {
    this.dispatch({
      eventName: 'affiliate_click',
      category: 'affiliate',
      label: `${vendorName}:${itemTitle}`,
      params: { vendorName, itemTitle },
    });
  }

  public trackPremiumUpgrade(planName: string, price: number) {
    this.dispatch({
      eventName: 'purchase',
      category: 'ecommerce',
      label: planName,
      value: price,
      params: { currency: 'USD', value: price, plan: planName },
    });
  }

  public trackCoreWebVital(metric: CoreWebVitalMetric) {
    this.dispatch({
      eventName: 'core_web_vital',
      category: 'performance',
      label: `${metric.name}:${metric.rating}`,
      value: Math.round(metric.value),
      params: { metric_name: metric.name, metric_value: metric.value, rating: metric.rating },
    });
  }
}

export const analyticsEngine = new UniversalAnalyticsEngine();

// Declare global types for gtag & clarity
declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    clarity?: ((...args: any[]) => void) & { q?: any[] };
    dataLayer?: any[];
  }
}

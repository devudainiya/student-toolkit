/**
 * Universal Analytics & Event Tracker Module (GA4, Google Search Console & Firebase Ready)
 */

export interface AnalyticsEvent {
  action: string;
  category: 'tool_usage' | 'search' | 'admin' | 'navigation' | 'ad_click';
  label?: string;
  value?: number;
  params?: Record<string, unknown>;
}

export function trackEvent({ action, category, label, value, params }: AnalyticsEvent) {
  if (typeof window !== 'undefined') {
    // 1. Log to browser console in dev mode
    console.log(`[Analytics Event] [${category}] ${action}`, { label, value, params });

    // 2. GA4 Window gtag call if present
    const windowWithGtag = window as unknown as { gtag?: (...args: unknown[]) => void };
    if (typeof windowWithGtag.gtag === 'function') {
      windowWithGtag.gtag('event', action, {
        event_category: category,
        event_label: label,
        value,
        ...params,
      });
    }
  }
}

export function trackPageView(path: string, title: string) {
  trackEvent({
    action: 'page_view',
    category: 'navigation',
    label: title,
    params: { page_path: path, page_title: title },
  });
}

export function trackToolUse(toolId: string, actionType: string) {
  trackEvent({
    action: 'use_tool',
    category: 'tool_usage',
    label: toolId,
    params: { action_type: actionType },
  });
}

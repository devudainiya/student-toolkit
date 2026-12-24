/**
 * Analytics (Google Analytics 4) and ads loading, both ONLY after the visitor agrees.
 * The ids come from the server (see runtimeConfig.ts), never from the code.
 */
import { getConsent, onConsentChange } from './consent';
import { getGaId, getAdsenseClient } from './runtimeConfig';

export interface AnalyticsEvent {
  action: string;
  category: 'tool_usage' | 'search' | 'admin' | 'navigation' | 'ad_click' | 'mock_test';
  label?: string;
  value?: number;
  params?: Record<string, unknown>;
}

type Gtag = (...args: unknown[]) => void;
const w = () => window as unknown as { gtag?: Gtag; dataLayer?: unknown[] };

let gaLoaded = false;
let adsLoaded = false;

function addScript(src: string, attrs: Record<string, string> = {}) {
  const el = document.createElement('script');
  el.src = src;
  el.async = true;
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  document.head.appendChild(el);
}

function loadGoogleAnalytics(id: string) {
  if (gaLoaded) return;
  gaLoaded = true;
  w().dataLayer = w().dataLayer || [];
  w().gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    (w().dataLayer as unknown[]).push(arguments);
  };
  addScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`);
  w().gtag!('js', new Date());
  w().gtag!('config', id, { send_page_view: false, anonymize_ip: true });
  trackPageView(location.pathname + location.search, document.title);
}

function loadAdsense(client: string) {
  if (adsLoaded) return;
  adsLoaded = true;
  addScript(`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`, { crossorigin: 'anonymous' });
}

/** Call once at start-up. Loads Analytics / AdSense as soon as consent exists, and again whenever it changes. */
export function initTracking() {
  const apply = () => {
    const c = getConsent();
    const ga = getGaId();
    const ad = getAdsenseClient();
    if (c.analytics && ga) loadGoogleAnalytics(ga);
    if (c.ads && ad) loadAdsense(ad);
  };
  apply();
  onConsentChange(apply);
}

export function trackEvent({ action, category, label, value, params }: AnalyticsEvent) {
  if (typeof window === 'undefined' || !gaLoaded || !w().gtag) return;
  w().gtag!('event', action, { event_category: category, event_label: label, value, ...params });
}

export function trackPageView(path: string, title: string) {
  if (typeof window === 'undefined' || !gaLoaded || !w().gtag) return;
  w().gtag!('event', 'page_view', { page_path: path, page_title: title, page_location: location.origin + path });
}

export function trackToolUse(toolId: string, actionType: string) {
  trackEvent({ action: 'use_tool', category: 'tool_usage', label: toolId, params: { action_type: actionType } });
}

export function adsReady(): boolean {
  return adsLoaded;
}

/**
 * Settings that the SERVER puts into the page (as <meta> tags) from Render environment variables,
 * so you can turn analytics and ads on without rebuilding the site:
 *   GA_MEASUREMENT_ID   -> <meta name="x-ga-id">
 *   ADSENSE_CLIENT      -> <meta name="x-adsense-client">   (looks like ca-pub-1234567890123456)
 *   ADSENSE_SLOT_TOP / _INLINE / _SIDEBAR / _BOTTOM -> <meta name="x-adsense-slots"> (JSON)
 */
const meta = (name: string): string => {
  if (typeof document === 'undefined') return '';
  return document.querySelector(`meta[name="${name}"]`)?.getAttribute('content')?.trim() || '';
};

export const getGaId = (): string => {
  const id = meta('x-ga-id');
  return /^G-[A-Z0-9]{6,}$/.test(id) ? id : '';
};

export const getAdsenseClient = (): string => {
  const c = meta('x-adsense-client');
  return /^ca-pub-\d{10,}$/.test(c) ? c : '';
};

export type AdSlotName = 'top' | 'inline' | 'sidebar' | 'bottom';

export const getAdSlotId = (name: AdSlotName): string => {
  try {
    const slots = JSON.parse(meta('x-adsense-slots') || '{}') as Record<string, string>;
    const id = String(slots[name] || '');
    return /^\d{6,}$/.test(id) ? id : '';
  } catch {
    return '';
  }
};

/** Cookie / tracking consent, stored only in this visitor's browser. */
export interface Consent {
  decided: boolean;
  analytics: boolean;
  ads: boolean;
}

const KEY = 'st_consent_v1';
const EVENT = 'st:consent-changed';
export const OPEN_SETTINGS_EVENT = 'st:open-cookie-settings';

export function getConsent(): Consent {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (raw && typeof raw === 'object') return { decided: true, analytics: !!raw.analytics, ads: !!raw.ads };
  } catch {
    /* ignore */
  }
  return { decided: false, analytics: false, ads: false };
}

export function setConsent(c: { analytics: boolean; ads: boolean }) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ analytics: c.analytics, ads: c.ads, at: Date.now() }));
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent(EVENT));
}

export function onConsentChange(fn: () => void): () => void {
  window.addEventListener(EVENT, fn);
  return () => window.removeEventListener(EVENT, fn);
}

export function openCookieSettings() {
  window.dispatchEvent(new CustomEvent(OPEN_SETTINGS_EVENT));
}

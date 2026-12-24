import React, { useEffect, useRef, useState } from 'react';
import { getAdsenseClient, getAdSlotId, type AdSlotName } from '../../lib/runtimeConfig';
import { getConsent, onConsentChange } from '../../lib/consent';

/**
 * An advertisement area. It shows NOTHING (no gap, no placeholder) until ads are switched on, so visitors never
 * see an empty box. Ads switch on when ALL of these are true:
 *   - ADSENSE_CLIENT and the slot id (ADSENSE_SLOT_TOP / _INLINE / _SIDEBAR / _BOTTOM) are set on Render
 *   - the visitor agreed to advertising cookies
 * To SEE where the ad areas are without ads, open any page with ?adpreview=1 (it is remembered in your browser).
 */
const PREVIEW_KEY = 'st_adpreview';
const isPreview = () => {
  try {
    if (new URLSearchParams(window.location.search).get('adpreview') === '1') localStorage.setItem(PREVIEW_KEY, '1');
    if (new URLSearchParams(window.location.search).get('adpreview') === '0') localStorage.removeItem(PREVIEW_KEY);
    return localStorage.getItem(PREVIEW_KEY) === '1';
  } catch {
    return false;
  }
};

const SIZES: Record<AdSlotName, string> = {
  top: 'min-h-[90px]',
  inline: 'min-h-[250px]',
  sidebar: 'min-h-[250px]',
  bottom: 'min-h-[90px]',
};

export const AdSlot: React.FC<{ name: AdSlotName; className?: string }> = ({ name, className = '' }) => {
  const [adsOn, setAdsOn] = useState(false);
  const [preview, setPreview] = useState(false);
  const pushed = useRef(false);
  const slotId = getAdSlotId(name);
  const client = getAdsenseClient();

  useEffect(() => {
    setPreview(isPreview());
    const update = () => setAdsOn(!!client && !!slotId && getConsent().ads);
    update();
    return onConsentChange(update);
  }, [client, slotId]);

  useEffect(() => {
    if (adsOn && !pushed.current) {
      pushed.current = true;
      try {
        ((window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle = (window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle || []).push({});
      } catch {
        /* ad blockers may stop this: ignore */
      }
    }
  }, [adsOn]);

  if (adsOn) {
    return (
      <aside aria-label="Advertisement" className={`w-full ${className}`}>
        <p className="text-[10px] uppercase tracking-wider text-slate-400 mb-1 text-center">Advertisement</p>
        <ins className={`adsbygoogle block ${SIZES[name]}`} style={{ display: 'block' }} data-ad-client={client} data-ad-slot={slotId} data-ad-format="auto" data-full-width-responsive="true" />
      </aside>
    );
  }

  if (preview) {
    return (
      <aside aria-label="Ad area preview" className={`w-full ${className}`}>
        <div className={`${SIZES[name]} rounded-xl border-2 border-dashed border-amber-400 bg-amber-50 text-amber-800 text-xs font-semibold flex items-center justify-center text-center p-3`}>
          Ad area: {name}. Visible only in preview mode (?adpreview=0 to turn off).
        </div>
      </aside>
    );
  }

  return null;
};

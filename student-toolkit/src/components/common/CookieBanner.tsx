import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getConsent, setConsent, OPEN_SETTINGS_EVENT } from '../../lib/consent';

/** Toggle panel, used in the banner and on the /cookie-settings page. */
export const CookiePreferences: React.FC<{ onSaved?: () => void }> = ({ onSaved }) => {
  const initial = getConsent();
  const [analytics, setAnalytics] = useState(initial.analytics);
  const [ads, setAds] = useState(initial.ads);

  const Row: React.FC<{ id: string; title: string; text: string; checked: boolean; onChange: (v: boolean) => void; locked?: boolean }> = ({ id, title, text, checked, onChange, locked }) => (
    <div className="flex items-start justify-between gap-4 py-3">
      <div>
        <label htmlFor={id} className="text-sm font-bold text-slate-900 dark:text-slate-100">{title}</label>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed max-w-md">{text}</p>
      </div>
      <input
        id={id}
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={locked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 w-5 h-5 shrink-0 accent-[#5B4BDB]"
      />
    </div>
  );

  return (
    <div>
      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        <Row id="ck-essential" title="Essential" text="Remembers your choices here, your theme and your saved tool history on this device. Always on." checked locked onChange={() => {}} />
        <Row id="ck-analytics" title="Analytics" text="Google Analytics tells us which tools are used so we can improve them. No names or emails are collected." checked={analytics} onChange={setAnalytics} />
        <Row id="ck-ads" title="Advertising" text="Google AdSense shows ads that help keep the tools free. Google may use cookies to choose ads." checked={ads} onChange={setAds} />
      </div>
      <button
        onClick={() => {
          setConsent({ analytics, ads });
          onSaved?.();
        }}
        className="mt-3 min-h-11 px-5 rounded-xl bg-[#15123A] text-white text-sm font-bold hover:bg-[#221E5A] transition"
      >
        Save my choices
      </button>
    </div>
  );
};

export const CookieBanner: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    setOpen(!getConsent().decided);
    const reopen = () => {
      setShowSettings(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, reopen);
  }, []);

  if (!open) return null;

  const close = () => {
    setOpen(false);
    setShowSettings(false);
  };

  return (
    <div role="dialog" aria-label="Cookie choices" className="fixed inset-x-0 bottom-0 z-[70] p-3 sm:p-4 pointer-events-none">
      <div className="pointer-events-auto max-w-3xl mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl p-4 sm:p-5">
        {showSettings ? (
          <>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100 mb-1">Your cookie choices</h2>
            <CookiePreferences onSaved={close} />
          </>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
              We use cookies for analytics and to show ads that keep the tools free. You choose. See our <Link to="/privacy" className="font-semibold text-[#5B4BDB] dark:text-[#B3A9FF] underline">Privacy Policy</Link>.
            </p>
            <div className="flex flex-wrap gap-2 shrink-0">
              <button onClick={() => setShowSettings(true)} className="min-h-11 px-4 rounded-xl border border-slate-300 dark:border-slate-600 text-sm font-bold text-slate-800 dark:text-slate-100 hover:border-[#8B7CFF] transition">
                Choose
              </button>
              <button
                onClick={() => {
                  setConsent({ analytics: false, ads: false });
                  close();
                }}
                className="min-h-11 px-4 rounded-xl border border-slate-300 dark:border-slate-600 text-sm font-bold text-slate-800 dark:text-slate-100 hover:border-[#8B7CFF] transition"
              >
                Reject all
              </button>
              <button
                onClick={() => {
                  setConsent({ analytics: true, ads: true });
                  close();
                }}
                className="min-h-11 px-5 rounded-xl bg-[#15123A] text-white text-sm font-bold hover:bg-[#221E5A] transition"
              >
                Accept all
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

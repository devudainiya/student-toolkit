import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { useAuth } from '../../context/AuthContext';
import { Megaphone, X, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AdPlaceholderProps {
  placement: 'header' | 'sidebar' | 'content_top' | 'content_bottom' | 'footer' | 'sticky_bottom' | 'inline';
  format?: 'responsive' | 'rectangle' | 'banner' | 'leaderboard';
  className?: string;
}

export const AdPlaceholder: React.FC<AdPlaceholderProps> = ({
  placement,
  format = 'responsive',
  className = '',
}) => {
  const { adUnits, siteSettings } = useAdmin();
  const { user } = useAuth();
  const [isDismissed, setIsDismissed] = useState(() => {
    try {
      return sessionStorage.getItem(`st_ad_dismissed_${placement}`) === 'true';
    } catch {
      return false;
    }
  });

  const handleDismiss = () => {
    setIsDismissed(true);
    try {
      sessionStorage.setItem(`st_ad_dismissed_${placement}`, 'true');
    } catch {
      // ignore
    }
  };

  // Premium Architecture: Automatically suppress all ads for Premium subscribers
  if (user?.role === 'premium') return null;

  // Global settings toggle
  if (!siteSettings.enableAds || isDismissed) return null;

  const adUnit = adUnits.find((ad) => ad.placement === placement && ad.isActive);
  if (!adUnit) return null;

  if (placement === 'sticky_bottom') {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white p-3 shadow-2xl flex items-center justify-between px-4 sm:px-8 transition-colors">
        <div className="flex items-center gap-3 truncate">
          <div className="p-1.5 bg-amber-500/20 text-amber-500 rounded-lg shrink-0">
            <Megaphone className="w-4 h-4" />
          </div>
          <div className="truncate">
            <div className="text-xs font-semibold tracking-wide text-slate-700 dark:text-slate-300 truncate">
              Sponsored Student Offer | Google AdSense Slot #{adUnit.slotId}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block truncate">
              Upgrade to Student Plus to permanently disable all advertisements across 250+ tools.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/pricing"
            className="px-3 py-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-xs rounded-lg transition-all flex items-center gap-1 shadow-md"
          >
            <Sparkles className="w-3.5 h-3.5" /> Remove Ads
          </Link>
          <button
            onClick={handleDismiss}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Dismiss Ad"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`my-4 bg-slate-100/80 dark:bg-slate-900/60 border border-dashed border-slate-300 dark:border-slate-800 rounded-2xl p-4 relative group transition-all ${className}`}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-slate-400 dark:text-slate-500 uppercase">
          <Megaphone className="w-3 h-3 text-amber-500" /> Advertisement ({placement})
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/pricing"
            className="text-[10px] font-medium text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
          >
            <Sparkles className="w-3 h-3 text-amber-500" /> Hide Ads with Premium
          </Link>
        </div>
      </div>

      <div className="py-3 flex flex-col items-center justify-center text-center">
        <div className="text-xs font-mono text-slate-600 dark:text-slate-400 font-semibold mb-1">
          Google AdSense Slot #{adUnit.slotId} [{format}]
        </div>
        <p className="text-[11px] text-slate-400 dark:text-slate-500 max-w-sm">
          Targeted student computing &amp; textbook software banners render dynamically via AdSense script injection.
        </p>
      </div>
    </div>
  );
};

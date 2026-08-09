import React, { useState, useEffect } from 'react';
import { WifiOff, RefreshCw, CheckCircle2, Shield, Zap } from 'lucide-react';

export const OfflinePage: React.FC = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-16 px-4 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-lg w-full text-center space-y-6">
        
        <div className={`w-16 h-16 rounded-3xl flex items-center justify-center mx-auto shadow-xl ${
          isOnline
            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600'
            : 'bg-amber-100 dark:bg-amber-950 text-amber-600'
        }`}>
          {isOnline ? <CheckCircle2 className="w-8 h-8" /> : <WifiOff className="w-8 h-8" />}
        </div>

        <div className="space-y-2">
          <div className="text-xs font-mono font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
            {isOnline ? 'Connection Restored' : 'Offline Mode Active'}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            {isOnline ? 'You are back online!' : 'No Internet Connection'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-md mx-auto">
            {isOnline
              ? 'Your network connection has been re-established. You can now access online features.'
              : 'Don\'t worry — all client-side GPA calculators, word counters, and PDF converters work 100% offline in your browser cache.'}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-left space-y-2 shadow-xs">
          <div className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-amber-500" /> Fully Functional Offline Tools:
          </div>
          <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1 list-disc list-inside">
            <li>College &amp; High School GPA Calculators</li>
            <li>Client-Side PDF Merger &amp; Page Extractor</li>
            <li>Word &amp; Character Counter with Readability Index</li>
            <li>Pomodoro Study Timer &amp; Flashcard Decks</li>
          </ul>
        </div>

        <button
          onClick={() => window.location.reload()}
          className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition flex items-center justify-center gap-2 mx-auto shadow-lg shadow-blue-500/20"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Check Connection Again</span>
        </button>

      </div>
    </div>
  );
};

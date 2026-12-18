import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Sparkles, X, Gift, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

// Module-level guard to ensure the premium offer modal appears AT MOST once per browser session
let hasTriggeredInSession = false;

export const ExitIntentAdModal: React.FC = () => {
  const { user } = useAuth();
  const [isVisible, setIsVisible] = useState(false);
  const listenerActiveRef = useRef(true);

  const handleDismiss = useCallback(() => {
    setIsVisible(false);
    hasTriggeredInSession = true;
    listenerActiveRef.current = false;
    try {
      sessionStorage.setItem('st_exit_intent_shown', 'true');
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    // Hide exit intent for premium users or if already shown in this session
    if (user?.role === 'premium') return;
    if (hasTriggeredInSession) return;
    try {
      if (sessionStorage.getItem('st_exit_intent_shown') === 'true') {
        hasTriggeredInSession = true;
        return;
      }
    } catch {
      // ignore storage errors
    }

    // Cooldown timer: prevent accidental trigger during initial 10 seconds of interaction
    let isCooldownActive = true;
    const cooldownTimer = setTimeout(() => {
      isCooldownActive = false;
    }, 10000);

    const handleMouseLeave = (e: MouseEvent) => {
      if (!listenerActiveRef.current || hasTriggeredInSession) return;
      if (isCooldownActive) return;

      try {
        if (sessionStorage.getItem('st_exit_intent_shown') === 'true') {
          hasTriggeredInSession = true;
          listenerActiveRef.current = false;
          document.removeEventListener('mouseleave', handleMouseLeave);
          return;
        }
      } catch {
        // ignore
      }

      // Check if mouse actually exited through the top of the browser window
      if (e.clientY <= 0 && (!e.relatedTarget || e.relatedTarget === null)) {
        hasTriggeredInSession = true;
        listenerActiveRef.current = false;
        setIsVisible(true);
        try {
          sessionStorage.setItem('st_exit_intent_shown', 'true');
        } catch {
          // ignore
        }
        document.removeEventListener('mouseleave', handleMouseLeave);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      clearTimeout(cooldownTimer);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [user]);

  // Handle escape key to dismiss
  useEffect(() => {
    if (!isVisible) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleDismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVisible, handleDismiss]);

  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleDismiss();
        }
      }}
    >
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl relative p-6 space-y-6">
        <button
          onClick={handleDismiss}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-full bg-slate-100 dark:bg-slate-800 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-3 text-center pt-2">
          <div className="inline-flex p-3 bg-amber-500/10 text-amber-500 rounded-2xl">
            <Gift className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
            Before You Leave!
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Get <span className="font-bold text-amber-500">Student Plus Premium</span> for $2.49/mo (50% Off Student Pass) and permanently remove all ads, unlock unlimited Gemini AI usage, and saved cloud history.
          </p>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 space-y-2.5 text-xs">
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" /> 100% Ad-Free Experience across 250+ Tools
          </div>
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" /> Unlimited AI Essay Outlines & Math Solvers
          </div>
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" /> Priority Processing & Unlimited PDF Downloads
          </div>
        </div>

        <div className="space-y-2">
          <Link
            to="/pricing"
            onClick={handleDismiss}
            className="w-full py-3.5 px-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-sm rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer"
          >
            <Sparkles className="w-4 h-4" /> Claim 50% Off Student Pass
          </Link>
          <button
            onClick={handleDismiss}
            className="w-full py-2 text-xs font-semibold text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors cursor-pointer"
          >
            No thanks, continue with free ads
          </button>
        </div>
      </div>
    </div>
  );
};

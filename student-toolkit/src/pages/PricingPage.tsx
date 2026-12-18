import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/ui';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { seoRegistry } from '../registry/SEORegistry';
import { Check, Sparkles, Zap, Shield, HelpCircle, Star } from 'lucide-react';

export const PricingPage: React.FC = () => {
  const { user, upgradeRole } = useAuth();
  const { toast } = useToast();

  const handleUpgrade = (role: 'premium') => {
    upgradeRole(role); // no-op until real billing exists
    toast.info('Premium is coming soon', 'Paid plans are not available yet. All tools stay free for now.');
  };

  const seoPackage = seoRegistry.generatePageSEOPackage(
    'Student Plus Premium - Ad-Free, Unlimited AI & Priority Tools',
    'Upgrade your academic workflow with Student Plus. Zero ads, unlimited Gemini 3.6 AI usage, unlimited PDF downloads, and cloud saved history.',
    '/pricing'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <SEOHead metadata={seoPackage} />

      <Breadcrumbs items={[{ label: 'Pricing & Premium Pass' }]} />

      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" /> 50% Off Verified Student Discount
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          Supercharge Your Academic Performance
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          Unlock unlimited AI study assistants, zero advertisements, priority PDF processing, and cloud transcript history across 250+ student tools.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
        {/* Free Plan */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 space-y-6 flex flex-col justify-between shadow-sm">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Free Student</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Essential tools for quick calculations and PDF edits.</p>
            <div className="text-4xl font-black text-slate-900 dark:text-white">
              $0 <span className="text-xs font-normal text-slate-500">/ forever</span>
            </div>
            <ul className="space-y-3 text-xs text-slate-600 dark:text-slate-400 pt-2">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500" /> Access to all 250+ standard calculators
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500" /> 10 Free AI Requests per day
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500" /> Standard PDF & image processing
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <span className="w-4 text-center font-bold">•</span> Supported by non-intrusive ads
              </li>
            </ul>
          </div>
          <button
            disabled={user?.role === 'free' || user?.role === 'registered'}
            className="w-full py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl cursor-default"
          >
            {user?.role === 'registered' || user?.role === 'free' ? 'Current Active Plan' : 'Free Tier'}
          </button>
        </div>

        {/* Student Plus Premium - Featured */}
        <div className="bg-slate-900 text-white border-2 border-amber-500 rounded-3xl p-8 space-y-6 flex flex-col justify-between shadow-2xl relative">
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-950 text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest shadow-lg">
            Most Popular
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              Student Plus Pro <Sparkles className="w-5 h-5 text-amber-400" />
            </h3>
            <p className="text-xs text-slate-400">For serious high school, undergrad, and grad students.</p>
            <div className="text-4xl font-black text-white flex items-baseline gap-2">
              $2.49 <span className="text-xs font-normal text-slate-400">/ month ($29/yr billed annually)</span>
            </div>
            <ul className="space-y-3 text-xs text-slate-300 pt-2">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-400" /> <span className="font-bold text-white">100% Ad-Free Experience</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-400" /> <span className="font-bold text-white">Unlimited Gemini 3.6 AI Usage</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-400" /> Unlimited PDF Exports & Cloud History
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-400" /> Priority Processing Speed (10x Faster)
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-400" /> Full Access to Digital Template Marketplace
              </li>
            </ul>
          </div>
          <button
            onClick={() => handleUpgrade('premium')}
            disabled={user?.role === 'premium'}
            className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
          >
            {user?.role === 'premium' ? (
              <><Star className="w-4 h-4 fill-slate-950" /> You Are Already Premium!</>
            ) : (
              <><Zap className="w-4 h-4" /> Instant 1-Click Upgrade</>
            )}
          </button>
        </div>

        {/* Campus Pass */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 space-y-6 flex flex-col justify-between shadow-sm">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Campus Pass</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">For university student clubs & research labs.</p>
            <div className="text-4xl font-black text-slate-900 dark:text-white">
              $19 <span className="text-xs font-normal text-slate-500">/ year</span>
            </div>
            <ul className="space-y-3 text-xs text-slate-600 dark:text-slate-400 pt-2">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500" /> Up to 10 Student Seats included
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500" /> API Access Key & Custom Webhooks
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500" /> Custom University Branding
              </li>
            </ul>
          </div>
          <a
            href="mailto:support@studenttoolkit.app?subject=Campus%20Pass%20Inquiry"
            className="w-full py-3 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-white font-bold text-xs rounded-xl transition-colors text-center block"
          >
            Contact Campus Sales
          </a>
        </div>
      </div>
    </div>
  );
};

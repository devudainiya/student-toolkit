import React, { useState } from 'react';
import { Button } from './Button';
import { Card, Badge } from './Card';
import { Heading2, LeadText } from './Typography';
import { Check, Sparkles } from 'lucide-react';

export interface PricingTier {
  id: string;
  name: string;
  priceMonthly: number;
  priceAnnual: number;
  description: string;
  features: string[];
  isPopular?: boolean;
  ctaText?: string;
  onSelect?: () => void;
}

const DEFAULT_TIERS: PricingTier[] = [
  {
    id: 'free',
    name: 'Starter Student',
    priceMonthly: 0,
    priceAnnual: 0,
    description: 'Essential tools for every high school and university student.',
    features: ['50 Basic Calculators', '10 PDF Conversions/day', 'Standard AI Writing Help', 'Local Storage Save'],
    ctaText: 'Get Started Free',
  },
  {
    id: 'pro',
    name: 'Pro Scholar',
    priceMonthly: 9,
    priceAnnual: 7,
    isPopular: true,
    description: 'Unlimited AI study synthesis, priority processing, and export options.',
    features: [
      'All 250+ Tools Unlocked',
      'Unlimited AI Flashcards & Summaries',
      'PDF Merge, Compress & OCR',
      'Cloud Sync Across Devices',
      'No Ads & Priority Processing',
    ],
    ctaText: 'Start 14-Day Free Trial',
  },
  {
    id: 'team',
    name: 'Campus Group',
    priceMonthly: 29,
    priceAnnual: 24,
    description: 'Collaborative workspaces for study groups and student organizations.',
    features: [
      'Includes 5 Pro Scholar Seats',
      'Shared Study Folder Libraries',
      'Custom GPA & Course Tracking',
      'Dedicated Support',
    ],
    ctaText: 'Contact Campus Sales',
  },
];

export const Pricing: React.FC<{ tiers?: PricingTier[] }> = ({
  tiers = DEFAULT_TIERS,
}) => {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section className="py-12 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <Heading2>Transparent, Student-Friendly Pricing</Heading2>
        <LeadText>Start for free. Upgrade when you need unlimited AI processing power.</LeadText>

        {/* Toggle Switch */}
        <div className="pt-4 flex items-center justify-center gap-3">
          <span className={`text-xs font-bold ${!isAnnual ? 'text-slate-900 dark:text-slate-100' : 'text-slate-400'}`}>
            Monthly Billing
          </span>
          <button
            onClick={() => setIsAnnual(!isAnnual)}
            className={`relative w-12 h-6 rounded-full p-0.5 transition-colors ${
              isAnnual ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white transition-transform ${
                isAnnual ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
          <div className="flex items-center gap-1.5">
            <span className={`text-xs font-bold ${isAnnual ? 'text-slate-900 dark:text-slate-100' : 'text-slate-400'}`}>
              Annual Billing
            </span>
            <Badge variant="success">Save 25%</Badge>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tiers.map((tier) => {
          const price = isAnnual ? tier.priceAnnual : tier.priceMonthly;
          return (
            <Card
              key={tier.id}
              variant={tier.isPopular ? 'gradient' : 'default'}
              className={`relative p-6 flex flex-col justify-between ${
                tier.isPopular ? 'border-2 border-indigo-500 shadow-2xl scale-105 z-10' : ''
              }`}
            >
              {tier.isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Most Popular
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold">{tier.name}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{tier.description}</p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-3xl sm:text-4xl font-extrabold font-mono">${price}</span>
                  <span className="text-xs text-slate-400">/ month</span>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800/80 pt-4 space-y-2.5">
                  {tier.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs font-medium">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6">
                <Button
                  variant={tier.isPopular ? 'glow' : 'secondary'}
                  size="md"
                  className="w-full"
                  onClick={tier.onSelect}
                >
                  {tier.ctaText}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
};

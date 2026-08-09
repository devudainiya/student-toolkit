import React from 'react';
import { Button } from './Button';
import { ArrowRight, Sparkles } from 'lucide-react';

export interface CTAProps {
  title?: string;
  description?: string;
  buttonText?: string;
  onButtonClick?: () => void;
}

export const CTASection: React.FC<CTAProps> = ({
  title = 'Ready to Supercharge Your Academic Output?',
  description = 'Join thousands of students who complete assignments 3x faster with Student Toolkit.',
  buttonText = 'Explore All 250+ Tools',
  onButtonClick,
}) => {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 p-8 sm:p-12 text-center text-white shadow-2xl">
      <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-2xl mx-auto space-y-6 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
          <Sparkles className="w-3.5 h-3.5" /> Unlimited Access
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-snug">{title}</h2>
        <p className="text-xs sm:text-base text-indigo-200/80 leading-relaxed max-w-xl mx-auto">{description}</p>
        <div className="pt-2">
          <Button variant="glow" size="lg" iconRight={<ArrowRight className="w-4 h-4" />} onClick={onButtonClick}>
            {buttonText}
          </Button>
        </div>
      </div>
    </div>
  );
};

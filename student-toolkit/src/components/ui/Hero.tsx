import React from 'react';
import { motion } from 'motion/react';
import { Button } from './Button';
import { Eyebrow, GradientText } from './Typography';
import { ArrowRight, Sparkles, CheckCircle2, Play } from 'lucide-react';

export interface HeroProps {
  badgeText?: string;
  titlePrefix?: string;
  titleHighlight?: string;
  titleSuffix?: string;
  description?: string;
  primaryCtaText?: string;
  onPrimaryCtaClick?: () => void;
  secondaryCtaText?: string;
  onSecondaryCtaClick?: () => void;
  metrics?: { value: string; label: string }[];
}

export const Hero: React.FC<HeroProps> = ({
  badgeText = 'SaaS UI Design System 2.0',
  titlePrefix = 'Engineered for ',
  titleHighlight = 'Maximum Conversion',
  titleSuffix = ' & Fluid Interaction',
  description = 'A unified high-performance design system with micro-interactions, dark mode, responsive glass components, and accessible form controls.',
  primaryCtaText = 'Get Started Now',
  onPrimaryCtaClick,
  secondaryCtaText = 'Watch Interactive Demo',
  onSecondaryCtaClick,
  metrics = [
    { value: '100+', label: 'Design Primitives' },
    { value: '60fps', label: 'Motion Performance' },
    { value: '100%', label: 'Accessible Tokens' },
  ],
}) => {
  return (
    <div className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28 text-center">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-linear-to-tr from-blue-500/15 to-indigo-500/15 blur-3xl rounded-full pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 space-y-8">
        {/* Glass Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-block"
        >
          <Eyebrow className="shadow-xs backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            <span>{badgeText}</span>
          </Eyebrow>
        </motion.div>

        {/* Display Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-[1.1]"
        >
          {titlePrefix}
          <GradientText>{titleHighlight}</GradientText>
          {titleSuffix}
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed"
        >
          {description}
        </motion.p>

        {/* CTA Button Group */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Button variant="glow" size="lg" iconRight={<ArrowRight className="w-4 h-4" />} onClick={onPrimaryCtaClick}>
            {primaryCtaText}
          </Button>
          <Button variant="outline" size="lg" iconLeft={<Play className="w-4 h-4 text-blue-600 fill-blue-600" />} onClick={onSecondaryCtaClick}>
            {secondaryCtaText}
          </Button>
        </motion.div>

        {/* Metric Bar */}
        {metrics.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="pt-10 grid grid-cols-3 max-w-lg mx-auto border-t border-slate-200 dark:border-slate-800/80 text-center"
          >
            {metrics.map((m, i) => (
              <div key={i} className={i === 1 ? 'border-x border-slate-200 dark:border-slate-800/80 px-2' : ''}>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 font-mono">
                  {m.value}
                </div>
                <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                  {m.label}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

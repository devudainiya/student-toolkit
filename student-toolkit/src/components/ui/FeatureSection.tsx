import React from 'react';
import { motion } from 'motion/react';
import { Card, Badge } from './Card';
import { Heading2, LeadText } from './Typography';
import { Zap, ShieldCheck, Layers, Sparkles, Sliders, Cpu } from 'lucide-react';

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  badge?: string;
  colSpan?: 'single' | 'double' | 'full';
}

export const FeatureSection: React.FC<{
  eyebrow?: string;
  title?: string;
  description?: string;
  features?: FeatureItem[];
}> = ({
  eyebrow = 'Core Primitives',
  title = 'Built for Speed & Pixel Precision',
  description = 'Every component is built with exact mathematical baseline spacing, accessible contrast, and dark mode support.',
  features = [
    {
      id: 'f1',
      title: 'Micro-Interactions & Motion',
      description: 'Spring-physics animations via Motion/React for natural, responsive touch and mouse feedback.',
      icon: <Zap className="w-5 h-5 text-amber-500" />,
      badge: 'Framer Motion',
      colSpan: 'double',
    },
    {
      id: 'f2',
      title: 'Adaptive Light/Dark Theme',
      description: 'Seamless CSS variable theme switches with zero contrast degradation.',
      icon: <ShieldCheck className="w-5 h-5 text-emerald-500" />,
      badge: 'WCAG AA Compliant',
      colSpan: 'single',
    },
    {
      id: 'f3',
      title: 'Command Palette Integration',
      description: 'Instant global keyboard shortcuts (Cmd+K) and context actions.',
      icon: <Sparkles className="w-5 h-5 text-blue-500" />,
      badge: 'Keyboard First',
      colSpan: 'single',
    },
    {
      id: 'f4',
      title: 'Responsive Data Grids & SVG Charts',
      description: 'Interactive sortable tables, area charts, and animated progress rings without external heavy chart bloat.',
      icon: <Sliders className="w-5 h-5 text-indigo-500" />,
      badge: 'High Density',
      colSpan: 'double',
    },
  ],
}) => {
  return (
    <section className="py-12 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 px-3 py-1 rounded-full">
          {eyebrow}
        </span>
        <Heading2>{title}</Heading2>
        <LeadText>{description}</LeadText>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feat) => {
          const colClass = feat.colSpan === 'double' ? 'md:col-span-2' : 'md:col-span-1';
          return (
            <motion.div
              key={feat.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className={colClass}
            >
              <Card variant="hoverable" className="h-full p-6 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                      {feat.icon}
                    </div>
                    {feat.badge && <Badge variant="purple">{feat.badge}</Badge>}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{feat.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

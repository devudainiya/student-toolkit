import React from 'react';
import { PrimaryOutput, SecondaryOutput } from '../../types';

interface ResultsCardProps {
  primaryOutput: PrimaryOutput;
  secondaryOutputs?: SecondaryOutput[];
  explanation?: string;
}

const BADGE_COLOR_MAP = {
  emerald: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
  amber: 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border-amber-200 dark:border-amber-800',
  rose: 'bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300 border-rose-200 dark:border-rose-800',
  blue: 'bg-blue-100 text-blue-800 dark:bg-blue-950/80 dark:text-blue-300 border-blue-200 dark:border-blue-800',
  purple: 'bg-purple-100 text-purple-800 dark:bg-purple-950/80 dark:text-purple-300 border-purple-200 dark:border-purple-800',
  indigo: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/80 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800',
  slate: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700',
};

export const ResultsCard: React.FC<ResultsCardProps> = ({
  primaryOutput,
  secondaryOutputs,
  explanation,
}) => {
  const badgeStyle = primaryOutput.badge
    ? BADGE_COLOR_MAP[primaryOutput.badge.color] || BADGE_COLOR_MAP.blue
    : '';

  return (
    <div className="bg-linear-to-br from-blue-600 to-indigo-700 text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-6 relative overflow-hidden">
      {/* Background Accent Glow */}
      <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />

      {/* Main Result Header */}
      <div className="space-y-2 relative z-10">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-200">
            {primaryOutput.label}
          </span>
          {primaryOutput.badge && (
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold border ${badgeStyle}`}
            >
              {primaryOutput.badge.text}
            </span>
          )}
        </div>

        <div className="flex items-baseline gap-2">
          <span className="text-4xl sm:text-5xl font-black tracking-tight">
            {primaryOutput.formattedValue}
          </span>
          {primaryOutput.unit && (
            <span className="text-lg font-bold text-blue-200">{primaryOutput.unit}</span>
          )}
        </div>

        {primaryOutput.subtitle && (
          <p className="text-xs font-medium text-blue-100/90">{primaryOutput.subtitle}</p>
        )}
      </div>

      {/* Explanation Banner if provided */}
      {explanation && (
        <div className="p-3.5 bg-white/10 backdrop-blur-md rounded-2xl text-xs text-blue-50 leading-relaxed border border-white/15 relative z-10">
          {explanation}
        </div>
      )}

      {/* Secondary Metrics Grid */}
      {secondaryOutputs && secondaryOutputs.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-white/15 relative z-10">
          {secondaryOutputs.map((sec) => (
            <div
              key={sec.id}
              className={`p-3 rounded-2xl backdrop-blur-xs border ${
                sec.highlight
                  ? 'bg-white/20 border-white/30'
                  : 'bg-white/10 border-white/10'
              }`}
            >
              <div className="text-[10px] uppercase tracking-wider text-blue-200 font-bold">
                {sec.label}
              </div>
              <div className="text-base font-extrabold text-white mt-0.5">
                {sec.formattedValue} {sec.unit || ''}
              </div>
              {sec.description && (
                <div className="text-[10px] text-blue-200 mt-0.5 line-clamp-1">
                  {sec.description}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

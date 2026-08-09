import React from 'react';
import { Loader2, Sparkles, CheckCircle } from 'lucide-react';

export interface ProgressBarProps {
  percent: number;
  message: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ percent, message }) => {
  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4 max-w-xl mx-auto">
      <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2">
          <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
          <span>Processing Document</span>
        </div>
        <span className="text-blue-600 dark:text-blue-400 font-mono text-sm">{percent}%</span>
      </div>

      {/* Progress Bar Track */}
      <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-200 dark:border-slate-700">
        <div
          style={{ width: `${Math.min(100, Math.max(0, percent))}%` }}
          className="h-full bg-linear-to-r from-blue-600 to-indigo-600 rounded-full transition-all duration-300 ease-out shadow-xs"
        />
      </div>

      <p className="text-xs text-center text-slate-500 dark:text-slate-400 font-medium animate-pulse">
        {message || 'Executing PDF processing pipeline...'}
      </p>
    </div>
  );
};

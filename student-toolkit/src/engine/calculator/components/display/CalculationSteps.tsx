import React from 'react';
import { ListOrdered, ArrowRight } from 'lucide-react';
import { CalculationStep } from '../../types';

interface CalculationStepsProps {
  steps: CalculationStep[];
}

export const CalculationSteps: React.FC<CalculationStepsProps> = ({ steps }) => {
  if (!steps || steps.length === 0) return null;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4">
      <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
        <ListOrdered className="w-4 h-4 text-blue-600 dark:text-blue-400" />
        Step-by-Step Calculation Solution
      </h3>

      <div className="space-y-3">
        {steps.map((step) => (
          <div
            key={step.stepNumber}
            className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800/80 space-y-1.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                Step {step.stepNumber}
              </span>
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">
                {step.title}
              </h4>
            </div>

            <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl font-mono text-xs font-semibold text-blue-900 dark:text-blue-200 border border-slate-100 dark:border-slate-800 flex items-center gap-2">
              <ArrowRight className="w-3.5 h-3.5 text-blue-500 shrink-0" />
              <span>{step.expression}</span>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed pl-1">
              {step.explanation}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

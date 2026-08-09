import React, { useState } from 'react';
import { Copy, Check, FunctionSquare } from 'lucide-react';
import { FormulaDefinition } from '../../types';

interface FormulaDisplayProps {
  formula: FormulaDefinition;
}

export const FormulaDisplay: React.FC<FormulaDisplayProps> = ({ formula }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyFormula = () => {
    navigator.clipboard.writeText(formula.formula);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <FunctionSquare className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          {formula.title || 'Mathematical Formula'}
        </h3>
        <button
          type="button"
          onClick={handleCopyFormula}
          className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 flex items-center gap-1.5 px-3 py-1 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer shadow-2xs transition"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-500" /> Copied
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-slate-400" /> Copy Formula
            </>
          )}
        </button>
      </div>

      {/* Formula Highlight Box */}
      <div className="p-4 bg-white dark:bg-slate-950 rounded-2xl border border-blue-100 dark:border-blue-900/40 text-center font-mono text-base sm:text-lg font-bold text-blue-700 dark:text-blue-300 shadow-inner overflow-x-auto">
        {formula.formula}
      </div>

      {/* Variable Definitions */}
      {formula.variables && formula.variables.length > 0 && (
        <div className="space-y-1.5 pt-1">
          <div className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
            Where:
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {formula.variables.map((v) => (
              <div
                key={v.symbol}
                className="flex items-start gap-2 p-2 bg-white dark:bg-slate-950 rounded-xl border border-slate-200/80 dark:border-slate-800"
              >
                <span className="font-mono font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/80 px-2 py-0.5 rounded-lg shrink-0">
                  {v.symbol}
                </span>
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    {v.name}:
                  </span>{' '}
                  <span className="text-slate-500">{v.description}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {formula.explanation && (
        <p className="text-xs text-slate-500 leading-relaxed pt-1">
          {formula.explanation}
        </p>
      )}
    </div>
  );
};

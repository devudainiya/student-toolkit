import React from 'react';
import { HelpCircle } from 'lucide-react';
import { InputFieldConfig } from '../../types';

interface CheckboxInputProps {
  config: InputFieldConfig;
  value: boolean;
  onChange: (val: boolean) => void;
  error?: string | null;
}

export const CheckboxInput: React.FC<CheckboxInputProps> = ({
  config,
  value,
  onChange,
  error,
}) => {
  return (
    <div className="space-y-1">
      <label className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-slate-200/80 dark:border-slate-800 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800/80 transition">
        <input
          type="checkbox"
          checked={Boolean(value)}
          onChange={(e) => onChange(e.target.checked)}
          className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
        />
        <div className="flex-1">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-100">
            {config.label}
            {config.tooltip && (
              <span className="group relative inline-block cursor-help">
                <HelpCircle className="w-3.5 h-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300" />
                <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 hidden group-hover:block w-48 p-2 bg-slate-900 text-white text-[11px] font-normal rounded-lg shadow-xl z-20">
                  {config.tooltip}
                </span>
              </span>
            )}
          </div>
          {config.helpText && (
            <p className="text-[11px] text-slate-500 mt-0.5">{config.helpText}</p>
          )}
        </div>
      </label>
      {error && <p className="text-[11px] font-semibold text-rose-500 mt-1">{error}</p>}
    </div>
  );
};

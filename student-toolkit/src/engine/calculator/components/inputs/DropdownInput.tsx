import React from 'react';
import { HelpCircle } from 'lucide-react';
import { InputFieldConfig } from '../../types';

interface DropdownInputProps {
  config: InputFieldConfig;
  value: any;
  onChange: (val: any) => void;
  error?: string | null;
}

export const DropdownInput: React.FC<DropdownInputProps> = ({
  config,
  value,
  onChange,
  error,
}) => {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
          {config.label}
          {config.tooltip && (
            <span className="group relative inline-block cursor-help">
              <HelpCircle className="w-3.5 h-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300" />
              <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 hidden group-hover:block w-48 p-2 bg-slate-900 text-white text-[11px] font-normal rounded-lg shadow-xl z-20">
                {config.tooltip}
              </span>
            </span>
          )}
        </label>
        {config.helpText && (
          <span className="text-[11px] text-slate-500 font-medium">{config.helpText}</span>
        )}
      </div>

      <select
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-xl border ${
          error
            ? 'border-rose-500'
            : 'border-slate-200 dark:border-slate-800 focus:border-blue-500 focus:ring-blue-500'
        } bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm font-semibold py-2.5 px-3.5 transition shadow-2xs focus:outline-hidden focus:ring-2 cursor-pointer`}
      >
        {config.options?.map((opt) => (
          <option key={String(opt.value)} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {error && <p className="text-[11px] font-semibold text-rose-500 mt-1">{error}</p>}
    </div>
  );
};

import React from 'react';
import { HelpCircle } from 'lucide-react';
import { InputFieldConfig } from '../../types';

interface RadioInputProps {
  config: InputFieldConfig;
  value: any;
  onChange: (val: any) => void;
  error?: string | null;
}

export const RadioInput: React.FC<RadioInputProps> = ({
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
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {config.options?.map((opt) => {
          const isSelected = String(value) === String(opt.value);
          return (
            <button
              key={String(opt.value)}
              type="button"
              onClick={() => onChange(opt.value)}
              className={`p-2.5 rounded-xl border text-xs font-semibold text-center transition flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                isSelected
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20'
                  : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-blue-400'
              }`}
            >
              <span>{opt.label}</span>
              {opt.description && (
                <span
                  className={`text-[10px] ${
                    isSelected ? 'text-blue-100' : 'text-slate-400'
                  }`}
                >
                  {opt.description}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {error && <p className="text-[11px] font-semibold text-rose-500 mt-1">{error}</p>}
    </div>
  );
};

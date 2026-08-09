import React from 'react';
import { HelpCircle, Calendar } from 'lucide-react';
import { InputFieldConfig } from '../../types';

interface DatePickerInputProps {
  config: InputFieldConfig;
  value: string;
  onChange: (val: string) => void;
  error?: string | null;
}

export const DatePickerInput: React.FC<DatePickerInputProps> = ({
  config,
  value,
  onChange,
  error,
}) => {
  const setToday = () => {
    const today = new Date().toISOString().split('T')[0];
    onChange(today);
  };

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
        <button
          type="button"
          onClick={setToday}
          className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
        >
          <Calendar className="w-3 h-3" /> Set Today
        </button>
      </div>

      <div className="relative">
        <input
          type="date"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full rounded-xl border ${
            error
              ? 'border-rose-500'
              : 'border-slate-200 dark:border-slate-800 focus:border-blue-500 focus:ring-blue-500'
          } bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm font-semibold py-2.5 px-3.5 transition shadow-2xs focus:outline-hidden focus:ring-2 cursor-pointer`}
        />
      </div>

      {error && <p className="text-[11px] font-semibold text-rose-500 mt-1">{error}</p>}
    </div>
  );
};

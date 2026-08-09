import React from 'react';
import { HelpCircle } from 'lucide-react';
import { InputFieldConfig } from '../../types';

interface NumberInputProps {
  config: InputFieldConfig;
  value: number | string;
  onChange: (val: number | string) => void;
  error?: string | null;
}

export const NumberInput: React.FC<NumberInputProps> = ({
  config,
  value,
  onChange,
  error,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value;
    if (rawVal === '') {
      onChange('');
      return;
    }
    const numVal = parseFloat(rawVal);
    onChange(isNaN(numVal) ? rawVal : numVal);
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
        {config.helpText && (
          <span className="text-[11px] text-slate-500 font-medium">{config.helpText}</span>
        )}
      </div>

      <div className="relative rounded-xl shadow-xs">
        {config.prefix && (
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500 dark:text-slate-400 font-bold text-xs">
            {config.prefix}
          </div>
        )}
        <input
          type="number"
          value={value ?? ''}
          min={config.min}
          max={config.max}
          step={config.step || 'any'}
          placeholder={config.placeholder || 'Enter value'}
          onChange={handleChange}
          className={`w-full rounded-xl border ${
            error
              ? 'border-rose-500 focus:ring-rose-500'
              : 'border-slate-200 dark:border-slate-800 focus:border-blue-500 focus:ring-blue-500'
          } bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm font-semibold py-2.5 ${
            config.prefix ? 'pl-8' : 'pl-3.5'
          } ${config.suffix ? 'pr-12' : 'pr-3.5'} transition shadow-2xs focus:outline-hidden focus:ring-2`}
        />
        {config.suffix && (
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 font-bold text-xs">
            {config.suffix}
          </div>
        )}
      </div>

      {error && <p className="text-[11px] font-semibold text-rose-500 mt-1">{error}</p>}
    </div>
  );
};

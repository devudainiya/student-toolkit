import React from 'react';
import { HelpCircle } from 'lucide-react';
import { InputFieldConfig } from '../../types';

interface SliderInputProps {
  config: InputFieldConfig;
  value: number;
  onChange: (val: number) => void;
  error?: string | null;
}

export const SliderInput: React.FC<SliderInputProps> = ({
  config,
  value,
  onChange,
  error,
}) => {
  const min = config.min ?? 0;
  const max = config.max ?? 100;
  const step = config.step ?? 1;
  const currentVal = typeof value === 'number' ? value : min;

  const percentage = Math.max(0, Math.min(100, ((currentVal - min) / (max - min)) * 100));

  return (
    <div className="space-y-2">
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
        <div className="flex items-center gap-1.5 bg-blue-50 dark:bg-blue-950/80 px-2.5 py-1 rounded-lg border border-blue-100 dark:border-blue-900/50">
          <span className="text-xs font-extrabold text-blue-700 dark:text-blue-300">
            {config.prefix}
            {currentVal}
            {config.suffix}
          </span>
        </div>
      </div>

      <div className="space-y-1">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={currentVal}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-hidden"
          style={{
            background: `linear-gradient(to right, #2563eb 0%, #2563eb ${percentage}%, #e2e8f0 ${percentage}%, #e2e8f0 100%)`,
          }}
        />
        <div className="flex justify-between text-[10px] font-medium text-slate-400">
          <span>
            {config.prefix}
            {min}
            {config.suffix}
          </span>
          <span>
            {config.prefix}
            {max}
            {config.suffix}
          </span>
        </div>
      </div>

      {error && <p className="text-[11px] font-semibold text-rose-500 mt-1">{error}</p>}
    </div>
  );
};

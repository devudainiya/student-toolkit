import React from 'react';
import { HelpCircle } from 'lucide-react';
import { InputFieldConfig, UnitOption } from '../../types';

interface UnitSelectorInputProps {
  config: InputFieldConfig;
  value: { val: number | string; unit: string; secondaryVal?: number | string };
  onChange: (val: { val: number | string; unit: string; secondaryVal?: number | string }) => void;
  error?: string | null;
}

export const UnitSelectorInput: React.FC<UnitSelectorInputProps> = ({
  config,
  value,
  onChange,
  error,
}) => {
  const currentUnit = value?.unit || config.defaultUnit || config.units?.[0]?.value || '';
  const val = value?.val ?? '';
  const secondaryVal = value?.secondaryVal ?? '';

  const handleUnitChange = (newUnit: string) => {
    onChange({ ...value, unit: newUnit });
  };

  const handlePrimaryValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const num = raw === '' ? '' : parseFloat(raw);
    onChange({ ...value, val: isNaN(num as number) ? raw : num, unit: currentUnit });
  };

  const handleSecondaryValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const num = raw === '' ? '' : parseFloat(raw);
    onChange({ ...value, secondaryVal: isNaN(num as number) ? raw : num, unit: currentUnit });
  };

  const isFeetInches = currentUnit === 'ft_in';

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

        {/* Unit Selector Pills / Dropdown */}
        {config.units && config.units.length > 0 && (
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg">
            {config.units.map((u: UnitOption) => (
              <button
                key={u.value}
                type="button"
                onClick={() => handleUnitChange(u.value)}
                className={`px-2 py-0.5 text-[10px] font-bold rounded-md transition cursor-pointer ${
                  currentUnit === u.value
                    ? 'bg-blue-600 text-white shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {u.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        {isFeetInches ? (
          <div className="grid grid-cols-2 gap-2 w-full">
            <div className="relative">
              <input
                type="number"
                value={val}
                placeholder="Feet"
                onChange={handlePrimaryValueChange}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm font-semibold py-2.5 pl-3.5 pr-8 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
              <span className="absolute right-3 top-3 text-xs font-bold text-slate-400">ft</span>
            </div>
            <div className="relative">
              <input
                type="number"
                value={secondaryVal}
                placeholder="Inches"
                onChange={handleSecondaryValueChange}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm font-semibold py-2.5 pl-3.5 pr-8 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
              <span className="absolute right-3 top-3 text-xs font-bold text-slate-400">in</span>
            </div>
          </div>
        ) : (
          <div className="relative w-full">
            <input
              type="number"
              value={val}
              placeholder={config.placeholder || 'Enter value'}
              onChange={handlePrimaryValueChange}
              className={`w-full rounded-xl border ${
                error ? 'border-rose-500' : 'border-slate-200 dark:border-slate-800'
              } bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm font-semibold py-2.5 pl-3.5 pr-14 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-hidden`}
            />
            <span className="absolute right-3 top-3 text-xs font-bold text-slate-400 uppercase">
              {currentUnit}
            </span>
          </div>
        )}
      </div>

      {error && <p className="text-[11px] font-semibold text-rose-500 mt-1">{error}</p>}
    </div>
  );
};

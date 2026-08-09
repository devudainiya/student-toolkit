import React from 'react';
import { RefreshCw, CheckCircle, FileType } from 'lucide-react';
import { ImageConvertOptions, SupportedImageFormat } from '../../engine/image/types';

interface ConversionPanelProps {
  options: ImageConvertOptions;
  onChange: (options: ImageConvertOptions) => void;
  currentFormat?: string;
}

export const ConversionPanel: React.FC<ConversionPanelProps> = ({
  options,
  onChange,
  currentFormat = 'png',
}) => {
  const FORMATS: Array<{ id: SupportedImageFormat; label: string; desc: string; badge?: string }> = [
    { id: 'png', label: 'PNG', desc: 'Lossless quality, full alpha transparency', badge: 'Best Quality' },
    { id: 'jpg', label: 'JPG / JPEG', desc: 'High compression, ideal for web photos', badge: 'Smallest File' },
    { id: 'webp', label: 'WEBP', desc: 'Modern web standard, high efficiency', badge: 'Recommended' },
    { id: 'svg', label: 'SVG', desc: 'Vector format wrapper for responsive scaling' },
    { id: 'gif', label: 'GIF', desc: 'Universal graphic image format' },
    { id: 'avif', label: 'AVIF', desc: 'Next-gen ultra efficient compression', badge: 'Next-Gen' },
  ];

  return (
    <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <RefreshCw className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Format Converter</h3>
        </div>

        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={options.enabled}
            onChange={(e) => onChange({ ...options, enabled: e.target.checked })}
            className="sr-only peer"
          />
          <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600" />
        </label>
      </div>

      {options.enabled && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
          {FORMATS.map((fmt) => {
            const isSelected = options.targetFormat === fmt.id;
            return (
              <button
                key={fmt.id}
                type="button"
                onClick={() => onChange({ enabled: true, targetFormat: fmt.id })}
                className={`p-3 rounded-2xl border text-left transition flex items-start justify-between ${
                  isSelected
                    ? 'bg-indigo-50 dark:bg-indigo-950/80 border-indigo-300 dark:border-indigo-800 shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-black text-slate-900 dark:text-slate-100">{fmt.label}</span>
                    {fmt.badge && (
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300">
                        {fmt.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1">{fmt.desc}</p>
                </div>

                {isSelected && <CheckCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

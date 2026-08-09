import React from 'react';
import { Sliders, Zap, ShieldCheck } from 'lucide-react';
import { ImageCompressionOptions } from '../../engine/image/types';

interface CompressionSliderProps {
  options: ImageCompressionOptions;
  onChange: (options: ImageCompressionOptions) => void;
  originalSizeBytes?: number;
}

export const CompressionSlider: React.FC<CompressionSliderProps> = ({
  options,
  onChange,
  originalSizeBytes = 1000000,
}) => {
  const qualityPercent = Math.round(options.quality * 100);

  // Estimate output file size
  const estimatedSavingsPct = Math.max(0, Math.min(90, Math.round((1 - options.quality) * 75)));
  const estimatedSizeBytes = Math.round(originalSizeBytes * (1 - estimatedSavingsPct / 100));

  const formatBytes = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sliders className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Image Compression</h3>
        </div>

        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={options.enabled}
            onChange={(e) => onChange({ ...options, enabled: e.target.checked })}
            className="sr-only peer"
          />
          <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600" />
        </label>
      </div>

      {options.enabled && (
        <div className="space-y-4 pt-2">
          {/* Compression Mode */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onChange({ ...options, mode: 'lossy' })}
              className={`p-2.5 rounded-xl text-xs font-bold border transition text-center ${
                options.mode === 'lossy'
                  ? 'bg-emerald-50 dark:bg-emerald-950/80 border-emerald-300 text-emerald-700 dark:text-emerald-300'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
              }`}
            >
              Maximum Shrink (Lossy)
            </button>
            <button
              type="button"
              onClick={() => onChange({ ...options, mode: 'lossless', quality: 0.95 })}
              className={`p-2.5 rounded-xl text-xs font-bold border transition text-center ${
                options.mode === 'lossless'
                  ? 'bg-emerald-50 dark:bg-emerald-950/80 border-emerald-300 text-emerald-700 dark:text-emerald-300'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
              }`}
            >
              Best Visual Quality
            </button>
          </div>

          {/* Quality Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold">
              <span className="text-slate-500">Compression Quality</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-mono text-sm">{qualityPercent}%</span>
            </div>
            <input
              type="range"
              min="5"
              max="100"
              value={qualityPercent}
              onChange={(e) => onChange({ ...options, quality: Number(e.target.value) / 100 })}
              className="w-full accent-emerald-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>Smallest File</span>
              <span>Balanced</span>
              <span>Highest Quality</span>
            </div>
          </div>

          {/* Size Reduction Meter */}
          <div className="p-3 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/50 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-medium">
              <Zap className="w-4 h-4 text-emerald-600" />
              <span>Est. Size: <strong>{formatBytes(estimatedSizeBytes)}</strong></span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white font-mono font-bold text-[10px]">
              ~{estimatedSavingsPct}% Saved
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

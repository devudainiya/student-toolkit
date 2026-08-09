import React from 'react';
import { Maximize, Lock, Unlock, Monitor, Smartphone, Share2 } from 'lucide-react';
import { ImageResizeOptions } from '../../engine/image/types';

interface ResizePanelProps {
  options: ImageResizeOptions;
  onChange: (options: ImageResizeOptions) => void;
  originalWidth?: number;
  originalHeight?: number;
}

export const ResizePanel: React.FC<ResizePanelProps> = ({
  options,
  onChange,
  originalWidth = 1920,
  originalHeight = 1080,
}) => {
  const PRESETS: Array<{ label: string; width: number; height: number; icon: React.ReactNode }> = [
    { label: 'Full HD (1080p)', width: 1920, height: 1080, icon: <Monitor className="w-3.5 h-3.5" /> },
    { label: '4K Ultra HD', width: 3840, height: 2160, icon: <Monitor className="w-3.5 h-3.5" /> },
    { label: 'Instagram Square', width: 1080, height: 1080, icon: <Share2 className="w-3.5 h-3.5" /> },
    { label: 'Instagram Story', width: 1080, height: 1920, icon: <Smartphone className="w-3.5 h-3.5" /> },
    { label: 'Twitter Header', width: 1500, height: 500, icon: <Share2 className="w-3.5 h-3.5" /> },
    { label: 'LinkedIn Banner', width: 1584, height: 396, icon: <Share2 className="w-3.5 h-3.5" /> },
  ];

  const handleWidthChange = (val: number) => {
    if (val <= 0) return;
    let newH = options.height;
    if (options.maintainAspectRatio && originalWidth > 0) {
      newH = Math.round((originalHeight / originalWidth) * val);
    }
    onChange({
      ...options,
      enabled: true,
      width: val,
      height: newH,
      scalePercent: undefined,
    });
  };

  const handleHeightChange = (val: number) => {
    if (val <= 0) return;
    let newW = options.width;
    if (options.maintainAspectRatio && originalHeight > 0) {
      newW = Math.round((originalWidth / originalHeight) * val);
    }
    onChange({
      ...options,
      enabled: true,
      height: val,
      width: newW,
      scalePercent: undefined,
    });
  };

  const handleScalePercentChange = (pct: number) => {
    onChange({
      ...options,
      enabled: true,
      scalePercent: pct,
      width: Math.round(originalWidth * (pct / 100)),
      height: Math.round(originalHeight * (pct / 100)),
    });
  };

  return (
    <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Maximize className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Resize Dimensions</h3>
        </div>

        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={options.enabled}
            onChange={(e) => onChange({ ...options, enabled: e.target.checked })}
            className="sr-only peer"
          />
          <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600" />
        </label>
      </div>

      {options.enabled && (
        <div className="space-y-4 pt-2">
          {/* Quick Resolution Presets */}
          <div>
            <label className="text-xs font-bold text-slate-500 block mb-2">Preset Standards</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    onChange({
                      ...options,
                      enabled: true,
                      width: p.width,
                      height: p.height,
                      scalePercent: undefined,
                    });
                  }}
                  className="p-2 rounded-xl text-xs font-semibold border bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-100 flex items-center gap-1.5"
                >
                  {p.icon}
                  <span className="truncate">{p.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Width / Height Input with Lock Aspect Ratio */}
          <div className="grid grid-cols-12 gap-3 items-center">
            <div className="col-span-5 space-y-1">
              <label className="text-[11px] font-bold text-slate-500 block">Width (px)</label>
              <input
                type="number"
                min="1"
                max="10000"
                value={options.width || originalWidth}
                onChange={(e) => handleWidthChange(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-bold"
              />
            </div>

            <div className="col-span-2 flex justify-center pt-5">
              <button
                type="button"
                onClick={() => onChange({ ...options, maintainAspectRatio: !options.maintainAspectRatio })}
                className={`p-2 rounded-xl border transition ${
                  options.maintainAspectRatio
                    ? 'bg-blue-100 dark:bg-blue-950 text-blue-600 border-blue-300'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-400 border-slate-200'
                }`}
                title={options.maintainAspectRatio ? 'Aspect Ratio Locked' : 'Aspect Ratio Unlocked'}
              >
                {options.maintainAspectRatio ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
              </button>
            </div>

            <div className="col-span-5 space-y-1">
              <label className="text-[11px] font-bold text-slate-500 block">Height (px)</label>
              <input
                type="number"
                min="1"
                max="10000"
                value={options.height || originalHeight}
                onChange={(e) => handleHeightChange(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-bold"
              />
            </div>
          </div>

          {/* Scale Percentage Slider */}
          <div className="space-y-1 pt-2">
            <div className="flex justify-between text-xs font-bold text-slate-500">
              <span>Scale Percentage</span>
              <span>{options.scalePercent || 100}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="200"
              step="5"
              value={options.scalePercent || 100}
              onChange={(e) => handleScalePercentChange(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>
        </div>
      )}
    </div>
  );
};

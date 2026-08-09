import React from 'react';
import { Crop, RotateCcw } from 'lucide-react';
import { ImageCropOptions } from '../../engine/image/types';

interface CropToolProps {
  options: ImageCropOptions;
  onChange: (options: ImageCropOptions) => void;
}

export const CropTool: React.FC<CropToolProps> = ({ options, onChange }) => {
  const PRESETS: Array<{ label: string; value: ImageCropOptions['aspectRatioPreset']; ratio: number | null }> = [
    { label: 'Freeform', value: 'free', ratio: null },
    { label: '1:1 Square', value: '1:1', ratio: 1 },
    { label: '16:9 Landscape', value: '16:9', ratio: 16 / 9 },
    { label: '4:3 Standard', value: '4:3', ratio: 4 / 3 },
    { label: '9:16 Story / Reel', value: '9:16', ratio: 9 / 16 },
    { label: '3:2 Photo', value: '3:2', ratio: 3 / 2 },
  ];

  const handlePresetSelect = (preset: ImageCropOptions['aspectRatioPreset'], ratio: number | null) => {
    let w = options.width;
    let h = options.height;

    if (ratio) {
      if (ratio >= 1) {
        w = 80;
        h = Math.round(80 / ratio);
      } else {
        h = 80;
        w = Math.round(80 * ratio);
      }
    } else {
      w = 100;
      h = 100;
    }

    onChange({
      ...options,
      enabled: true,
      x: Math.round((100 - w) / 2),
      y: Math.round((100 - h) / 2),
      width: w,
      height: h,
      aspectRatioPreset: preset,
    });
  };

  return (
    <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Crop className="w-5 h-5 text-purple-600 dark:text-purple-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Crop Image</h3>
        </div>

        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={options.enabled}
            onChange={(e) => onChange({ ...options, enabled: e.target.checked })}
            className="sr-only peer"
          />
          <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-600" />
        </label>
      </div>

      {options.enabled && (
        <div className="space-y-4 pt-2">
          {/* Preset Aspect Ratios */}
          <div>
            <label className="text-xs font-bold text-slate-500 block mb-2">Aspect Ratio Presets</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => handlePresetSelect(p.value, p.ratio)}
                  className={`p-2 rounded-xl text-xs font-semibold border text-left transition ${
                    options.aspectRatioPreset === p.value
                      ? 'bg-purple-50 dark:bg-purple-950/80 border-purple-300 text-purple-700 dark:text-purple-300 font-bold'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Coordinate Sliders */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div>
              <label className="text-[11px] font-bold text-slate-500 block mb-1">
                Width Area ({options.width}%)
              </label>
              <input
                type="range"
                min="10"
                max="100"
                value={options.width}
                onChange={(e) => onChange({ ...options, width: Number(e.target.value) })}
                className="w-full accent-purple-600"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-500 block mb-1">
                Height Area ({options.height}%)
              </label>
              <input
                type="range"
                min="10"
                max="100"
                value={options.height}
                onChange={(e) => onChange({ ...options, height: Number(e.target.value) })}
                className="w-full accent-purple-600"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

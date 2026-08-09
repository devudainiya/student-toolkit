import React from 'react';
import { Type, Grid, Droplet } from 'lucide-react';
import { ImageWatermarkOptions } from '../../engine/image/types';

interface WatermarkPanelProps {
  options: ImageWatermarkOptions;
  onChange: (options: ImageWatermarkOptions) => void;
}

export const WatermarkPanel: React.FC<WatermarkPanelProps> = ({ options, onChange }) => {
  const POSITIONS: Array<{ id: ImageWatermarkOptions['position']; label: string }> = [
    { id: 'top-left', label: 'Top Left' },
    { id: 'center', label: 'Center' },
    { id: 'top-right', label: 'Top Right' },
    { id: 'bottom-left', label: 'Bottom Left' },
    { id: 'bottom-right', label: 'Bottom Right' },
  ];

  return (
    <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Type className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Add Watermark</h3>
        </div>

        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={options.enabled}
            onChange={(e) => onChange({ ...options, enabled: e.target.checked })}
            className="sr-only peer"
          />
          <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-amber-600" />
        </label>
      </div>

      {options.enabled && (
        <div className="space-y-4 pt-2">
          {/* Watermark Text Input */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-500 block">Watermark Text</label>
            <input
              type="text"
              value={options.text || ''}
              onChange={(e) => onChange({ ...options, text: e.target.value })}
              placeholder="e.g. Confidential / © Student Toolkit"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
            />
          </div>

          {/* Position Selector */}
          <div>
            <label className="text-[11px] font-bold text-slate-500 block mb-1">Anchor Position</label>
            <div className="grid grid-cols-3 gap-2">
              {POSITIONS.map((pos) => (
                <button
                  key={pos.id}
                  type="button"
                  onClick={() => onChange({ ...options, position: pos.id })}
                  className={`p-2 rounded-xl text-[11px] font-semibold border text-center transition ${
                    options.position === pos.id
                      ? 'bg-amber-50 dark:bg-amber-950/80 border-amber-300 text-amber-700 dark:text-amber-300 font-bold'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {pos.label}
                </button>
              ))}
            </div>
          </div>

          {/* Opacity Slider & Text Color */}
          <div className="grid grid-cols-2 gap-3 items-center">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-500 block">
                Opacity ({Math.round(options.opacity * 100)}%)
              </label>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.05"
                value={options.opacity}
                onChange={(e) => onChange({ ...options, opacity: Number(e.target.value) })}
                className="w-full accent-amber-600"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-500 block">Font Color</label>
              <input
                type="color"
                value={options.color || '#ffffff'}
                onChange={(e) => onChange({ ...options, color: e.target.value })}
                className="w-full h-8 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer bg-slate-50 dark:bg-slate-800"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { Layers, Download, CheckCircle, AlertCircle, RefreshCw, Archive } from 'lucide-react';
import { BatchProcessingItem } from '../../engine/image/types';

interface BatchProcessBarProps {
  items: BatchProcessingItem[];
  onProcessAll: () => void;
  onDownloadZip: () => void;
  onClearAll: () => void;
  isProcessing: boolean;
}

export const BatchProcessBar: React.FC<BatchProcessBarProps> = ({
  items,
  onProcessAll,
  onDownloadZip,
  onClearAll,
  isProcessing,
}) => {
  if (items.length === 0) return null;

  const completedCount = items.filter((i) => i.status === 'done').length;
  const totalCount = items.length;
  const progressPct = Math.round((completedCount / totalCount) * 100);

  const formatBytes = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 text-white space-y-4 shadow-2xl">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-purple-600/30 border border-purple-500/30 text-purple-400 flex items-center justify-center font-bold">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold flex items-center gap-2">
              Batch Processing Queue ({items.length} Files)
            </h4>
            <p className="text-xs text-slate-400">
              Apply settings across all images in bulk and export as ZIP
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={onClearAll}
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition"
          >
            Clear Queue
          </button>

          {completedCount === totalCount ? (
            <button
              type="button"
              onClick={onDownloadZip}
              className="px-4 py-2 rounded-xl bg-linear-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-lg shadow-emerald-600/20"
            >
              <Archive className="w-4 h-4" /> Download ZIP ({completedCount})
            </button>
          ) : (
            <button
              type="button"
              disabled={isProcessing}
              onClick={onProcessAll}
              className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-lg shadow-purple-600/20 disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" /> Processing ({completedCount}/{totalCount})
                </>
              ) : (
                <>Process All Batch</>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      {isProcessing && (
        <div className="space-y-1">
          <div className="flex justify-between text-[11px] font-mono text-slate-400">
            <span>Progress: {progressPct}%</span>
            <span>{completedCount} / {totalCount} completed</span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-purple-500 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      )}

      {/* Queue File Chips */}
      <div className="flex flex-wrap gap-2 max-h-36 overflow-y-auto pr-1">
        {items.map((item) => (
          <div
            key={item.id}
            className="px-3 py-1.5 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center gap-2 text-xs font-medium text-slate-200"
          >
            <img src={item.previewUrl} alt="thumb" className="w-5 h-5 rounded object-cover" />
            <span className="truncate max-w-[120px]">{item.fileName}</span>
            <span className="text-[10px] text-slate-400 font-mono">({formatBytes(item.originalSize)})</span>

            {item.status === 'done' && <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
            {item.status === 'processing' && <RefreshCw className="w-3.5 h-3.5 text-purple-400 animate-spin shrink-0" />}
            {item.status === 'error' && <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />}
          </div>
        ))}
      </div>
    </div>
  );
};

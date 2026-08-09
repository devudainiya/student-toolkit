import React, { useState } from 'react';
import { PdfProcessResult } from '../types';
import { Download, CheckCircle2, Share2, RefreshCw, FileArchive, ArrowDown, Sparkles, Copy, Check } from 'lucide-react';

export interface DownloadCardProps {
  result: PdfProcessResult;
  onReset: () => void;
  toolName: string;
}

export const DownloadCard: React.FC<DownloadCardProps> = ({ result, onReset, toolName }) => {
  const [copied, setCopied] = useState(false);

  const formatSize = (bytes?: number) => {
    if (!bytes) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleDownloadSingle = (fileUrl: string, fileName: string) => {
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const primaryOutput = result.outputs[0];

  return (
    <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 max-w-2xl mx-auto text-center animate-in fade-in zoom-in-95 duration-300">
      {/* Success Badge Icon */}
      <div className="w-16 h-16 rounded-3xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-inner">
        <CheckCircle2 className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400">
          Ready for Download
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-100 tracking-tight">
          Your file is ready!
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Processed using our 100% private client-side engine.
        </p>
      </div>

      {/* File Size & Savings Stats Bar */}
      {result.stats && (result.stats.originalSize || result.stats.newSize) ? (
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 grid grid-cols-3 gap-2 text-center">
          <div className="space-y-0.5">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Original Size</span>
            <p className="text-xs font-extrabold text-slate-700 dark:text-slate-300">
              {formatSize(result.stats.originalSize)}
            </p>
          </div>
          <div className="space-y-0.5 border-x border-slate-200 dark:border-slate-700 px-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase">New Size</span>
            <p className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
              {formatSize(result.stats.newSize || primaryOutput?.size)}
            </p>
          </div>
          <div className="space-y-0.5">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Savings</span>
            <p className="text-xs font-extrabold text-blue-600 dark:text-blue-400">
              {result.stats.savingsPercent ? `-${result.stats.savingsPercent.toFixed(1)}%` : 'Optimized'}
            </p>
          </div>
        </div>
      ) : null}

      {/* Primary Output Download Action */}
      {primaryOutput && (
        <div className="space-y-3 pt-2">
          <button
            type="button"
            onClick={() => handleDownloadSingle(primaryOutput.url, result.downloadName || primaryOutput.name)}
            className="w-full py-4 px-6 rounded-2xl bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold text-base shadow-xl shadow-blue-500/25 flex items-center justify-center gap-3 transition transform hover:-translate-y-0.5"
          >
            <Download className="w-5 h-5 animate-bounce" />
            <span>Download {result.downloadName || primaryOutput.name}</span>
          </button>

          {/* If multiple outputs exist, allow individual downloads */}
          {result.outputs.length > 1 && (
            <div className="pt-3 space-y-2 text-left">
              <span className="text-xs font-bold text-slate-500 uppercase">
                Generated Files ({result.outputs.length}):
              </span>
              <div className="max-h-40 overflow-y-auto space-y-1.5 pr-1">
                {result.outputs.map((out, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="font-bold text-slate-700 dark:text-slate-300 truncate">{out.name}</span>
                    <button
                      type="button"
                      onClick={() => handleDownloadSingle(out.url, out.name)}
                      className="px-3 py-1 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-700 transition flex items-center gap-1 text-[11px]"
                    >
                      <Download className="w-3 h-3" /> Download
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Secondary Utilities Bar */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleCopyLink}
          className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold transition flex items-center gap-2"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4 text-slate-500" />}
          <span>{copied ? 'Link Copied!' : 'Share Tool'}</span>
        </button>

        <button
          type="button"
          onClick={onReset}
          className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold transition flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4 text-slate-500" />
          <span>Process Another File</span>
        </button>
      </div>
    </div>
  );
};

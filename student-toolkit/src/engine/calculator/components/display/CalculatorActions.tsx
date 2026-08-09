import React, { useState } from 'react';
import { Copy, Check, Share2, Printer, Download, Sparkles } from 'lucide-react';
import { CalculationResult } from '../../types';

interface CalculatorActionsProps {
  calculatorName: string;
  result: CalculationResult | null;
}

export const CalculatorActions: React.FC<CalculatorActionsProps> = ({
  calculatorName,
  result,
}) => {
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  if (!result) return null;

  const summaryText =
    result.summaryText ||
    `${calculatorName} Result: ${result.primaryOutput.label} = ${result.primaryOutput.formattedValue} ${result.primaryOutput.unit || ''}`;

  const handleCopyResult = () => {
    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: calculatorName,
          text: summaryText,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    // PDF download triggers print stylesheet configured for clean PDF printing
    window.print();
  };

  return (
    <div className="flex flex-wrap items-center gap-2 p-3 bg-slate-50 dark:bg-slate-900/80 rounded-2xl border border-slate-200/80 dark:border-slate-800">
      <span className="text-xs font-bold text-slate-500 mr-2 flex items-center gap-1">
        <Sparkles className="w-3.5 h-3.5 text-blue-500" /> Actions:
      </span>

      {/* Copy Result */}
      <button
        type="button"
        onClick={handleCopyResult}
        className="px-3.5 py-2 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition shadow-2xs flex items-center gap-1.5 cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-500" /> Copied!
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5 text-slate-400" /> Copy Result
          </>
        )}
      </button>

      {/* Share */}
      <button
        type="button"
        onClick={handleShare}
        className="px-3.5 py-2 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition shadow-2xs flex items-center gap-1.5 cursor-pointer"
      >
        {shared ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-500" /> Link Copied!
          </>
        ) : (
          <>
            <Share2 className="w-3.5 h-3.5 text-slate-400" /> Share
          </>
        )}
      </button>

      {/* Print */}
      <button
        type="button"
        onClick={handlePrint}
        className="px-3.5 py-2 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition shadow-2xs flex items-center gap-1.5 cursor-pointer"
      >
        <Printer className="w-3.5 h-3.5 text-slate-400" /> Print
      </button>

      {/* Download PDF */}
      <button
        type="button"
        onClick={handleDownloadPDF}
        className="px-3.5 py-2 bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 rounded-xl text-xs font-bold border border-blue-100 dark:border-blue-900/60 hover:bg-blue-100 transition shadow-2xs flex items-center gap-1.5 cursor-pointer"
      >
        <Download className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" /> Download PDF Report
      </button>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { History, RotateCcw, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { CalculationHistoryItem } from '../../types';

interface CalculationHistoryProps {
  calculatorId: string;
  onRestore: (inputs: Record<string, any>) => void;
  currentTriggerSignal?: number; // to notify when a new calculation is run
}

export const CalculationHistory: React.FC<CalculationHistoryProps> = ({
  calculatorId,
  onRestore,
  currentTriggerSignal,
}) => {
  const [history, setHistory] = useState<CalculationHistoryItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const storageKey = `calc_history_${calculatorId}`;

  const loadHistory = () => {
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        setHistory(JSON.parse(stored));
      } else {
        setHistory([]);
      }
    } catch (e) {
      console.error('Failed to load history', e);
    }
  };

  useEffect(() => {
    loadHistory();
  }, [calculatorId, currentTriggerSignal]);

  const clearAllHistory = () => {
    try {
      localStorage.removeItem(storageKey);
      setHistory([]);
    } catch (e) {
      console.error(e);
    }
  };

  const deleteItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = history.filter((item) => item.id !== id);
    setHistory(updated);
    try {
      localStorage.setItem(storageKey, JSON.stringify(updated));
    } catch (err) {
      console.error(err);
    }
  };

  if (history.length === 0) return null;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100 hover:text-blue-600 transition cursor-pointer"
        >
          <History className="w-4 h-4 text-blue-600" />
          <span>Recent Calculations ({history.length})</span>
          {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        {isOpen && (
          <button
            type="button"
            onClick={clearAllHistory}
            className="text-xs font-semibold text-rose-500 hover:text-rose-600 flex items-center gap-1 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear History
          </button>
        )}
      </div>

      {isOpen && (
        <div className="space-y-2 pt-1 max-h-60 overflow-y-auto pr-1">
          {history.map((item) => (
            <div
              key={item.id}
              onClick={() => onRestore(item.inputs)}
              className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 hover:bg-blue-50 dark:hover:bg-blue-950/40 border border-slate-200/80 dark:border-slate-800 transition cursor-pointer flex items-center justify-between gap-3 group"
            >
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 flex items-center gap-2">
                  <span>{item.primaryResult.label}:</span>
                  <span className="font-mono text-sm font-black text-blue-600 dark:text-blue-400">
                    {item.primaryResult.formattedValue} {item.primaryResult.unit || ''}
                  </span>
                </div>
                <div className="text-[10px] text-slate-400">
                  {new Date(item.timestamp).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 group-hover:underline flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                  <RotateCcw className="w-3 h-3" /> Restore
                </span>
                <button
                  type="button"
                  onClick={(e) => deleteItem(item.id, e)}
                  className="p-1 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

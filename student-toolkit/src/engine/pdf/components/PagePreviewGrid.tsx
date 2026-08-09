import React from 'react';
import { PdfPageItem } from '../types';
import { RotateCw, Trash2, CheckSquare, Square, FileText, ArrowLeft, ArrowRight } from 'lucide-react';

export interface PagePreviewGridProps {
  pages: PdfPageItem[];
  onTogglePageSelect?: (pageId: string) => void;
  onRotatePage?: (pageId: string) => void;
  onDeletePage?: (pageId: string) => void;
  onReorderPages?: (newPages: PdfPageItem[]) => void;
  onSelectAll?: () => void;
  onDeselectAll?: () => void;
  allowSelection?: boolean;
  allowRotation?: boolean;
  allowReorder?: boolean;
  allowDelete?: boolean;
}

export const PagePreviewGrid: React.FC<PagePreviewGridProps> = ({
  pages,
  onTogglePageSelect,
  onRotatePage,
  onDeletePage,
  onReorderPages,
  onSelectAll,
  onDeselectAll,
  allowSelection = true,
  allowRotation = true,
  allowReorder = true,
  allowDelete = true,
}) => {
  if (pages.length === 0) return null;

  const movePage = (index: number, direction: 'left' | 'right') => {
    if (!onReorderPages) return;
    const targetIdx = direction === 'left' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= pages.length) return;

    const updated = [...pages];
    const temp = updated[index];
    updated[index] = updated[targetIdx];
    updated[targetIdx] = temp;
    onReorderPages(updated);
  };

  const selectedCount = pages.filter((p) => p.isSelected).length;

  return (
    <div className="space-y-4">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-slate-100/80 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700">
        <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
          Total Pages: <span className="text-blue-600 dark:text-blue-400">{pages.length}</span>
          {allowSelection && (
            <span className="ml-2 text-slate-500">
              ({selectedCount} selected)
            </span>
          )}
        </div>

        {allowSelection && (
          <div className="flex items-center gap-2 text-xs font-semibold">
            <button
              type="button"
              onClick={onSelectAll}
              className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 transition"
            >
              Select All
            </button>
            <button
              type="button"
              onClick={onDeselectAll}
              className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 transition"
            >
              Deselect All
            </button>
          </div>
        )}
      </div>

      {/* Grid of Page Thumbnails */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {pages.map((page, idx) => (
          <div
            key={page.id}
            className={`relative group rounded-2xl bg-white dark:bg-slate-900 border transition-all duration-200 overflow-hidden shadow-xs flex flex-col justify-between ${
              page.isSelected
                ? 'border-blue-500 ring-2 ring-blue-500/20'
                : 'border-slate-200 dark:border-slate-800 opacity-60 hover:opacity-100'
            }`}
          >
            {/* Header overlay badge */}
            <div className="p-2 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-[11px] font-bold text-slate-500">
              <span className="truncate max-w-[80px]">Page {page.pageNumber}</span>
              {page.rotation > 0 && <span className="text-blue-500 font-mono">{page.rotation}°</span>}
            </div>

            {/* Thumbnail Canvas Representation */}
            <div
              onClick={() => allowSelection && onTogglePageSelect && onTogglePageSelect(page.id)}
              className="p-4 flex flex-col items-center justify-center min-h-[130px] cursor-pointer bg-slate-50/40 dark:bg-slate-900/40 transition group-hover:bg-blue-50/20"
            >
              <div
                style={{ transform: `rotate(${page.rotation}deg)` }}
                className="w-16 h-20 bg-white dark:bg-slate-800 rounded-lg border border-slate-300 dark:border-slate-700 shadow-md p-2 flex flex-col justify-between transition-transform duration-300"
              >
                <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-xs" />
                <div className="space-y-1">
                  <div className="w-full h-1 bg-slate-100 dark:bg-slate-700 rounded-xs" />
                  <div className="w-3/4 h-1 bg-slate-100 dark:bg-slate-700 rounded-xs" />
                  <div className="w-1/2 h-1 bg-slate-100 dark:bg-slate-700 rounded-xs" />
                </div>
                <div className="text-[8px] font-bold text-slate-400 text-center">P. {page.pageNumber}</div>
              </div>
            </div>

            {/* Bottom Action Controls */}
            <div className="p-1.5 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-1 text-slate-600 dark:text-slate-300">
              {allowSelection && onTogglePageSelect && (
                <button
                  type="button"
                  onClick={() => onTogglePageSelect(page.id)}
                  className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                  title="Toggle Select"
                >
                  {page.isSelected ? (
                    <CheckSquare className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  ) : (
                    <Square className="w-4 h-4 text-slate-400" />
                  )}
                </button>
              )}

              {allowRotation && onRotatePage && (
                <button
                  type="button"
                  onClick={() => onRotatePage(page.id)}
                  className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition text-slate-600 dark:text-slate-300"
                  title="Rotate Page 90°"
                >
                  <RotateCw className="w-4 h-4" />
                </button>
              )}

              {allowReorder && (
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => movePage(idx, 'left')}
                    disabled={idx === 0}
                    className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-20 transition"
                    title="Move Left"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => movePage(idx, 'right')}
                    disabled={idx === pages.length - 1}
                    className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-20 transition"
                    title="Move Right"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {allowDelete && onDeletePage && (
                <button
                  type="button"
                  onClick={() => onDeletePage(page.id)}
                  className="p-1.5 rounded-lg hover:bg-rose-100 dark:hover:bg-rose-950 text-rose-600 dark:text-rose-400 transition"
                  title="Delete Page"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

import React from 'react';
import { PdfFileItem } from '../types';
import { FileText, Trash2, ArrowUp, ArrowDown, Lock, CheckCircle, RotateCw, AlertTriangle } from 'lucide-react';

export interface FileListQueueProps {
  files: PdfFileItem[];
  onRemoveFile: (fileId: string) => void;
  onReorderFiles?: (newFiles: PdfFileItem[]) => void;
  onUpdatePassword?: (fileId: string, password: string) => void;
  onRotateFile?: (fileId: string) => void;
  allowReorder?: boolean;
}

export const FileListQueue: React.FC<FileListQueueProps> = ({
  files,
  onRemoveFile,
  onReorderFiles,
  onUpdatePassword,
  onRotateFile,
  allowReorder = true,
}) => {
  if (files.length === 0) return null;

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const moveItem = (index: number, direction: 'up' | 'down') => {
    if (!onReorderFiles) return;
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= files.length) return;

    const newFiles = [...files];
    const temp = newFiles[index];
    newFiles[index] = newFiles[targetIndex];
    newFiles[targetIndex] = temp;
    onReorderFiles(newFiles);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider px-1">
        <span>Uploaded Queue ({files.length} {files.length === 1 ? 'file' : 'files'})</span>
        {allowReorder && files.length > 1 && <span>Order matters for processing</span>}
      </div>

      <div className="space-y-2">
        {files.map((fileItem, idx) => (
          <div
            key={fileItem.id}
            className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 transition hover:border-slate-300 dark:hover:border-slate-700"
          >
            {/* File Info */}
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 font-black text-xs">
                <FileText className="w-5 h-5" />
              </div>

              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-slate-900 dark:text-slate-100 truncate max-w-[200px] sm:max-w-xs">
                    {fileItem.name}
                  </span>
                  {fileItem.isEncrypted && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400">
                      <Lock className="w-3 h-3" /> Password Protected
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span>{formatSize(fileItem.size)}</span>
                  {fileItem.pageCount && <span>• {fileItem.pageCount} Pages</span>}
                  {fileItem.rotation ? <span>• Rotated {fileItem.rotation}°</span> : null}
                </div>
              </div>
            </div>

            {/* Encrypted Password Input */}
            {fileItem.isEncrypted && onUpdatePassword && (
              <div className="w-full sm:w-auto flex items-center gap-2">
                <input
                  type="password"
                  placeholder="Enter PDF password"
                  value={fileItem.password || ''}
                  onChange={(e) => onUpdatePassword(fileItem.id, e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/30 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500 w-full sm:w-44"
                />
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
              {onRotateFile && (
                <button
                  type="button"
                  onClick={() => onRotateFile(fileItem.id)}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition"
                  title="Rotate Document 90°"
                >
                  <RotateCw className="w-4 h-4" />
                </button>
              )}

              {allowReorder && files.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => moveItem(idx, 'up')}
                    disabled={idx === 0}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-30 text-slate-600 dark:text-slate-300 transition"
                    title="Move Up"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(idx, 'down')}
                    disabled={idx === files.length - 1}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-30 text-slate-600 dark:text-slate-300 transition"
                    title="Move Down"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => onRemoveFile(fileItem.id)}
                className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900 text-rose-600 dark:text-rose-400 transition ml-1"
                title="Remove File"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

import React, { useRef, useState } from 'react';
import { UploadCloud, FileText, Shield, Sparkles, AlertCircle } from 'lucide-react';

export interface DropZoneProps {
  acceptedFormats: string[];
  maxFiles: number;
  maxFileSizeMB?: number;
  onFilesSelected: (files: File[]) => void;
  isProcessing?: boolean;
}

export const DropZone: React.FC<DropZoneProps> = ({
  acceptedFormats,
  maxFiles,
  maxFileSizeMB = 50,
  onFilesSelected,
  isProcessing = false,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isProcessing) {
      setIsDragOver(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    if (isProcessing) return;

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const filesArray = Array.from(e.dataTransfer.files);
      onFilesSelected(filesArray);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const filesArray = Array.from(e.target.files);
      onFilesSelected(filesArray);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const acceptString = acceptedFormats.join(',');

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => !isProcessing && fileInputRef.current?.click()}
      className={`relative cursor-pointer rounded-3xl p-8 sm:p-12 text-center transition-all duration-300 border-2 border-dashed ${
        isDragOver
          ? 'border-blue-500 bg-blue-50/80 dark:bg-blue-950/40 scale-[1.01] shadow-xl shadow-blue-500/10'
          : 'border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-slate-100/50 dark:hover:bg-slate-800/40'
      } ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <input
        ref={fileInputRef}
        type="file"
        multiple={maxFiles > 1}
        accept={acceptString}
        onChange={handleFileChange}
        disabled={isProcessing}
        className="hidden"
      />

      <div className="flex flex-col items-center justify-center space-y-4 max-w-lg mx-auto">
        {/* Animated Drop Icon Container */}
        <div
          className={`w-20 h-20 rounded-3xl bg-linear-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/25 transition-transform duration-300 ${
            isDragOver ? 'scale-110 rotate-3' : 'group-hover:scale-105'
          }`}
        >
          <UploadCloud className="w-10 h-10 animate-pulse" />
        </div>

        <div className="space-y-2">
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            Drop your {acceptedFormats.includes('.pdf') ? 'PDF' : 'files'} here, or{' '}
            <span className="text-blue-600 dark:text-blue-400 underline decoration-blue-500/30 underline-offset-4">
              browse
            </span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Supports {acceptedFormats.join(', ').toUpperCase()} • Up to {maxFiles}{' '}
            {maxFiles === 1 ? 'file' : 'files'} • Max {maxFileSizeMB}MB each
          </p>
        </div>

        {/* Feature Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-[11px] font-semibold text-slate-500">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/80 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
            <Shield className="w-3.5 h-3.5" /> 100% Client-Side Safe
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100/80 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
            <Sparkles className="w-3.5 h-3.5" /> Fast Processing
          </span>
        </div>
      </div>
    </div>
  );
};

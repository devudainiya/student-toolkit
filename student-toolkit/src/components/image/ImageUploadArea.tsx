import React, { useRef, useState } from 'react';
import { Upload, Image as ImageIcon, FileCheck, Layers, Clipboard } from 'lucide-react';

interface ImageUploadAreaProps {
  onFilesSelected: (files: File[]) => void;
  acceptFormats?: string;
  multiple?: boolean;
  maxFiles?: number;
}

export const ImageUploadArea: React.FC<ImageUploadAreaProps> = ({
  onFilesSelected,
  acceptFormats = 'image/png,image/jpeg,image/webp,image/svg+xml,image/gif,image/avif,image/heic,.heic,.heif',
  multiple = true,
  maxFiles = 20,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const files = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith('image/') || f.name.match(/\.(heic|heif|avif|webp|svg|gif|png|jpg|jpeg)$/i));
      if (files.length > 0) {
        onFilesSelected(files.slice(0, maxFiles));
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const files = Array.from(e.target.files);
      onFilesSelected(files.slice(0, maxFiles));
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    if (e.clipboardData.files && e.clipboardData.files.length > 0) {
      const files = Array.from(e.clipboardData.files).filter((f) => f.type.startsWith('image/'));
      if (files.length > 0) {
        onFilesSelected(files.slice(0, maxFiles));
      }
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onPaste={handlePaste}
      tabIndex={0}
      className={`relative p-8 sm:p-12 rounded-3xl border-2 border-dashed transition-all cursor-pointer text-center outline-none ${
        isDragging
          ? 'border-purple-500 bg-purple-500/10 scale-[1.01]'
          : 'border-slate-300 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 hover:border-purple-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
      }`}
      onClick={() => fileInputRef.current?.click()}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept={acceptFormats}
        multiple={multiple}
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="flex flex-col items-center justify-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-purple-100 dark:bg-purple-950/80 text-purple-600 dark:text-purple-400 flex items-center justify-center shadow-lg shadow-purple-500/10">
          <Upload className="w-8 h-8 animate-bounce" />
        </div>

        <div className="space-y-1">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            Drag & Drop Images or <span className="text-purple-600 dark:text-purple-400 underline decoration-purple-400">Browse</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            100% Client-Side Engine • Private & Secure • Supports Batch Upload
          </p>
        </div>

        {/* Supported Format Badges */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2">
          {['PNG', 'JPG', 'JPEG', 'WEBP', 'SVG', 'GIF', 'AVIF', 'HEIC'].map((fmt) => (
            <span
              key={fmt}
              className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
            >
              .{fmt.toLowerCase()}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 text-[11px] text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
          <span className="flex items-center gap-1">
            <Clipboard className="w-3.5 h-3.5" /> Paste from Clipboard (Ctrl+V)
          </span>
          <span className="flex items-center gap-1">
            <Layers className="w-3.5 h-3.5" /> Up to {maxFiles} Files Batch
          </span>
        </div>
      </div>
    </div>
  );
};

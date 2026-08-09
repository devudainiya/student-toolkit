import React from 'react';
import { Info, ShieldAlert, Trash2, CheckCircle2 } from 'lucide-react';
import { ImageMetadataInfo } from '../../engine/image/types';

interface ImageMetadataViewerProps {
  metadata: ImageMetadataInfo;
  isStripMetadata: boolean;
  onToggleStripMetadata: (strip: boolean) => void;
}

export const ImageMetadataViewer: React.FC<ImageMetadataViewerProps> = ({
  metadata,
  isStripMetadata,
  onToggleStripMetadata,
}) => {
  return (
    <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Info className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Metadata & EXIF Info</h3>
        </div>

        <button
          type="button"
          onClick={() => onToggleStripMetadata(!isStripMetadata)}
          className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 ${
            isStripMetadata
              ? 'bg-rose-50 dark:bg-rose-950/80 border-rose-300 text-rose-700 dark:text-rose-300'
              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
          }`}
        >
          <Trash2 className="w-3.5 h-3.5" />
          {isStripMetadata ? 'Strip EXIF Active' : 'Remove Privacy Metadata'}
        </button>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
          <span className="text-[10px] text-slate-400 block font-medium">File Name</span>
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate block">
            {metadata.fileName}
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
          <span className="text-[10px] text-slate-400 block font-medium">Dimensions</span>
          <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200 block">
            {metadata.width} × {metadata.height} px
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
          <span className="text-[10px] text-slate-400 block font-medium">Aspect Ratio</span>
          <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200 block">
            {metadata.aspectRatio}
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
          <span className="text-[10px] text-slate-400 block font-medium">Alpha Transparency</span>
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
            {metadata.hasAlphaChannel ? 'Yes (32-bit RGBA)' : 'No (24-bit RGB)'}
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
          <span className="text-[10px] text-slate-400 block font-medium">MIME Type</span>
          <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200 block">
            {metadata.mimeType}
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
          <span className="text-[10px] text-slate-400 block font-medium">Color Profile</span>
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
            {metadata.colorSpace || 'sRGB'}
          </span>
        </div>
      </div>

      {isStripMetadata && (
        <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 flex items-center gap-2 text-xs text-rose-800 dark:text-rose-200">
          <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
          <span>Camera GPS location, device serial numbers, and creation timestamps will be completely removed upon download.</span>
        </div>
      )}
    </div>
  );
};

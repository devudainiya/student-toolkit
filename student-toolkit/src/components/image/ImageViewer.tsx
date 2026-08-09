import React, { useState } from 'react';
import { ZoomIn, ZoomOut, Maximize2, SplitSquareVertical, Eye, Grid, Info, Sparkles } from 'lucide-react';

interface ImageViewerProps {
  originalUrl: string;
  processedUrl?: string;
  originalSizeName?: string;
  processedSizeName?: string;
  width?: number;
  height?: number;
}

export const ImageViewer: React.FC<ImageViewerProps> = ({
  originalUrl,
  processedUrl,
  originalSizeName = 'Original',
  processedSizeName = 'Processed',
  width,
  height,
}) => {
  const [zoom, setZoom] = useState<number>(100);
  const [showCompare, setShowCompare] = useState<boolean>(!!processedUrl);
  const [comparePos, setComparePos] = useState<number>(50); // percentage 0-100
  const [showGrid, setShowGrid] = useState<boolean>(false);

  const handleZoomIn = () => setZoom((z) => Math.min(300, z + 25));
  const handleZoomOut = () => setZoom((z) => Math.max(25, z - 25));
  const handleResetZoom = () => setZoom(100);

  const activeDisplayUrl = processedUrl || originalUrl;

  return (
    <div className="space-y-3">
      {/* Viewer Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-xs font-semibold text-slate-700 dark:text-slate-300">
        <div className="flex items-center gap-2">
          {width && height && (
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-mono font-bold text-slate-600 dark:text-slate-300">
              {width} × {height} px
            </span>
          )}
          <span className="text-[11px] text-slate-500">Zoom: {zoom}%</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setShowGrid(!showGrid)}
            className={`p-1.5 rounded-lg border transition ${
              showGrid
                ? 'bg-purple-100 dark:bg-purple-950/80 border-purple-300 text-purple-700'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
            }`}
            title="Toggle Composition Grid"
          >
            <Grid className="w-4 h-4" />
          </button>

          {processedUrl && (
            <button
              onClick={() => setShowCompare(!showCompare)}
              className={`p-1.5 px-2.5 rounded-lg border transition flex items-center gap-1 text-[11px] font-bold ${
                showCompare
                  ? 'bg-purple-600 text-white border-purple-600'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
              }`}
            >
              <SplitSquareVertical className="w-4 h-4" /> Compare
            </button>
          )}

          <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 mx-1" />

          <button
            onClick={handleZoomOut}
            className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <button
            onClick={handleZoomIn}
            className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          <button
            onClick={handleResetZoom}
            className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100"
            title="Reset Zoom"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Canvas View Area */}
      <div className="relative w-full h-[420px] rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden flex items-center justify-center select-none shadow-inner group">
        
        {/* Transparent Checkerboard Pattern */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(#ffffff 1px, transparent 1px), radial-gradient(#ffffff 1px, #0f172a 1px)',
            backgroundSize: '20px 20px',
            backgroundPosition: '0 0, 10px 10px',
          }}
        />

        {/* Composition Grid Lines */}
        {showGrid && (
          <div className="absolute inset-0 pointer-events-none border border-dashed border-purple-500/30 grid grid-cols-3 grid-rows-3">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="border border-purple-500/10" />
            ))}
          </div>
        )}

        {/* Standard Single Image View */}
        {!showCompare || !processedUrl ? (
          <div
            className="transition-transform duration-150 flex items-center justify-center"
            style={{ transform: `scale(${zoom / 100})` }}
          >
            <img
              src={activeDisplayUrl}
              alt="Preview"
              className="max-h-[380px] max-w-full object-contain rounded-lg shadow-2xl"
            />
          </div>
        ) : (
          /* Before / After Slider View */
          <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
            {/* After Image (Full width background) */}
            <img
              src={processedUrl}
              alt="Processed"
              className="absolute max-h-[380px] max-w-full object-contain pointer-events-none"
              style={{ transform: `scale(${zoom / 100})` }}
            />

            {/* Before Image (Clipped overlay) */}
            <div
              className="absolute inset-0 overflow-hidden flex items-center justify-center"
              style={{ clipPath: `polygon(0 0, ${comparePos}% 0, ${comparePos}% 100%, 0 100%)` }}
            >
              <img
                src={originalUrl}
                alt="Original"
                className="max-h-[380px] max-w-full object-contain pointer-events-none"
                style={{ transform: `scale(${zoom / 100})` }}
              />
            </div>

            {/* Comparison Divider Line */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_10px_rgba(0,0,0,0.8)] cursor-ew-resize flex items-center justify-center"
              style={{ left: `${comparePos}%` }}
            >
              <div className="w-7 h-7 rounded-full bg-white text-slate-900 font-bold text-[10px] flex items-center justify-center shadow-lg border border-slate-300">
                ↔
              </div>
            </div>

            {/* Range Slider for Split Position */}
            <input
              type="range"
              min="0"
              max="100"
              value={comparePos}
              onChange={(e) => setComparePos(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
            />

            {/* Floating Labels */}
            <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold border border-white/10 shadow">
              Original ({originalSizeName})
            </div>
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-purple-600/90 backdrop-blur-md text-white text-[10px] font-bold border border-white/10 shadow">
              Processed ({processedSizeName})
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

import React, { useState, useEffect, useCallback } from 'react';
import {
  Download,
  RotateCw,
  FlipHorizontal,
  FlipVertical,
  Sliders,
  Maximize2,
  Crop,
  RefreshCw,
  Type,
  Info,
  Layers,
  Sparkles,
  Share2,
  Trash2,
  Eye,
  Zap,
  CheckCircle2,
  Undo2,
  Redo2,
  EyeOff,
} from 'lucide-react';

import {
  ImageProcessingPipelineConfig,
  ProcessedImageResult,
  ImageMetadataInfo,
  BatchProcessingItem,
  SupportedImageFormat,
} from '../../engine/image/types';
import { reusableImageEngine } from '../../engine/image/ImageEngine';

import { ImageUploadArea } from './ImageUploadArea';
import { ImageViewer } from './ImageViewer';
import { CropTool } from './CropTool';
import { ResizePanel } from './ResizePanel';
import { CompressionSlider } from './CompressionSlider';
import { ConversionPanel } from './ConversionPanel';
import { WatermarkPanel } from './WatermarkPanel';
import { ImageMetadataViewer } from './ImageMetadataViewer';
import { BatchProcessBar } from './BatchProcessBar';

export interface UniversalImageToolProps {
  toolMode?: 'compressor' | 'resizer' | 'png-to-jpg' | 'jpg-to-png' | 'webp-converter' | 'crop' | 'rotate' | 'blur' | 'metadata' | 'all';
  title?: string;
  description?: string;
  defaultFormat?: SupportedImageFormat;
}

export const UniversalImageTool: React.FC<UniversalImageToolProps> = ({
  toolMode = 'all',
  title,
  description,
  defaultFormat,
}) => {
  // Input Files State
  const [currentFile, setCurrentFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [metadata, setMetadata] = useState<ImageMetadataInfo | null>(null);
  const [batchItems, setBatchItems] = useState<BatchProcessingItem[]>([]);

  // Pipeline Config State
  const [pipeline, setPipeline] = useState<ImageProcessingPipelineConfig>({
    compression: { enabled: toolMode === 'compressor' || toolMode === 'all', quality: 0.8, mode: 'lossy' },
    resize: { enabled: toolMode === 'resizer', maintainAspectRatio: true },
    crop: { enabled: toolMode === 'crop', x: 10, y: 10, width: 80, height: 80, aspectRatioPreset: 'free' },
    rotate: { enabled: toolMode === 'rotate', angle: 0, flipH: false, flipV: false },
    convert: {
      enabled: ['png-to-jpg', 'jpg-to-png', 'webp-converter'].includes(toolMode) || !!defaultFormat,
      targetFormat: defaultFormat || (toolMode === 'png-to-jpg' ? 'jpg' : toolMode === 'jpg-to-png' ? 'png' : toolMode === 'webp-converter' ? 'webp' : 'png'),
    },
    watermark: { enabled: false, opacity: 0.6, position: 'bottom-right', fontSize: 24, color: '#ffffff' },
    blur: { enabled: toolMode === 'blur', radius: toolMode === 'blur' ? 10 : 0 },
    bgRemoval: { enabled: false, tolerance: 25 },
    metadataRemoval: { enabled: toolMode === 'metadata' },
  });

  // Processing Output State
  const [processedResult, setProcessedResult] = useState<ProcessedImageResult | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'transform' | 'quality' | 'convert' | 'effects' | 'metadata'>('transform');

  // History State for Undo / Redo
  const [history, setHistory] = useState<ImageProcessingPipelineConfig[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);

  // Update pipeline and append to history
  const updatePipeline = (updater: (prev: ImageProcessingPipelineConfig) => ImageProcessingPipelineConfig) => {
    setPipeline((prev) => {
      const next = updater(prev);
      const newHist = history.slice(0, historyIdx + 1);
      newHist.push(next);
      setHistory(newHist);
      setHistoryIdx(newHist.length - 1);
      return next;
    });
  };

  const handleUndo = () => {
    if (historyIdx > 0) {
      const prevIdx = historyIdx - 1;
      setHistoryIdx(prevIdx);
      setPipeline(history[prevIdx]);
    }
  };

  const handleRedo = () => {
    if (historyIdx < history.length - 1) {
      const nextIdx = historyIdx + 1;
      setHistoryIdx(nextIdx);
      setPipeline(history[nextIdx]);
    }
  };

  // Handle File Upload Selection
  const handleFilesSelected = async (files: File[]) => {
    if (files.length === 0) return;

    if (files.length === 1) {
      const file = files[0];
      setCurrentFile(file);
      setOriginalUrl(URL.createObjectURL(file));

      try {
        const meta = await reusableImageEngine.loadImage(file);
        setMetadata(meta.metadata);
      } catch (err) {
        console.error('Failed to parse metadata:', err);
      }
    } else {
      // Batch mode
      const items = await reusableImageEngine.processBatch(files, pipeline);
      setBatchItems(items);
      // Set first item as active
      setCurrentFile(files[0]);
      setOriginalUrl(URL.createObjectURL(files[0]));
      const meta = await reusableImageEngine.loadImage(files[0]);
      setMetadata(meta.metadata);
    }
  };

  // Trigger Image Processing Pipeline
  const runPipeline = useCallback(async () => {
    if (!currentFile) return;
    setIsProcessing(true);
    try {
      const result = await reusableImageEngine.processImage(currentFile, pipeline);
      setProcessedResult(result);
    } catch (err) {
      console.error('Image Processing Pipeline Error:', err);
    } finally {
      setIsProcessing(false);
    }
  }, [currentFile, pipeline]);

  useEffect(() => {
    if (currentFile) {
      const timer = setTimeout(() => {
        runPipeline();
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [currentFile, pipeline, runPipeline]);

  // Batch Process Action
  const handleProcessAllBatch = async () => {
    if (batchItems.length === 0) return;
    setIsProcessing(true);
    const files = batchItems.map((b) => b.file);
    const updated = await reusableImageEngine.processBatch(files, pipeline, (updatedItem) => {
      setBatchItems((prev) => prev.map((p) => (p.id === updatedItem.id ? updatedItem : p)));
    });
    setBatchItems(updated);
    setIsProcessing(false);
  };

  // Download ZIP for batch
  const handleDownloadZip = async () => {
    const results = batchItems.map((b) => b.result!).filter(Boolean);
    if (results.length === 0) return;
    const zipBlob = await reusableImageEngine.createZipFromResults(results);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(zipBlob);
    a.download = `student_toolkit_batch_images_${Date.now()}.zip`;
    a.click();
  };

  // Single File Download
  const handleDownloadSingle = () => {
    if (!processedResult) return;
    const a = document.createElement('a');
    a.href = processedResult.url;
    a.download = processedResult.fileName;
    a.click();
  };

  // Clear Reset
  const handleReset = () => {
    setCurrentFile(null);
    setOriginalUrl(null);
    setProcessedResult(null);
    setMetadata(null);
    setBatchItems([]);
  };

  return (
    <div className="space-y-6">
      {/* Upload View if No File Selected */}
      {!currentFile ? (
        <ImageUploadArea onFilesSelected={handleFilesSelected} />
      ) : (
        /* Image Workspace View */
        <div className="space-y-6">
          {/* Top Bar with Actions & File Summary */}
          <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-purple-100 dark:bg-purple-950/80 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold text-xs uppercase">
                {metadata?.mimeType.replace('image/', '') || 'IMG'}
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate max-w-xs">
                  {currentFile.name}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                  {reusableImageEngine.formatBytes(currentFile.size)} • {metadata?.width}×{metadata?.height} px
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
              {/* Undo / Redo */}
              <button
                type="button"
                disabled={historyIdx <= 0}
                onClick={handleUndo}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 disabled:opacity-40 hover:bg-slate-200 transition"
                title="Undo Change"
              >
                <Undo2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={historyIdx >= history.length - 1}
                onClick={handleRedo}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 disabled:opacity-40 hover:bg-slate-200 transition"
                title="Redo Change"
              >
                <Redo2 className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="p-2 px-3 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 text-xs font-bold hover:bg-rose-100 transition flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Change File</span>
              </button>

              {processedResult && (
                <button
                  type="button"
                  onClick={handleDownloadSingle}
                  className="px-4 py-2 rounded-xl bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-lg shadow-purple-600/20"
                >
                  <Download className="w-4 h-4" /> Download ({reusableImageEngine.formatBytes(processedResult.size)})
                </button>
              )}
            </div>
          </div>

          {/* Interactive Viewer Component */}
          {originalUrl && (
            <ImageViewer
              originalUrl={originalUrl}
              processedUrl={processedResult?.url}
              originalSizeName={reusableImageEngine.formatBytes(currentFile.size)}
              processedSizeName={processedResult ? reusableImageEngine.formatBytes(processedResult.size) : undefined}
              width={processedResult?.width || metadata?.width}
              height={processedResult?.height || metadata?.height}
            />
          )}

          {/* Batch Processing Bar if multiple files */}
          {batchItems.length > 0 && (
            <BatchProcessBar
              items={batchItems}
              onProcessAll={handleProcessAllBatch}
              onDownloadZip={handleDownloadZip}
              onClearAll={handleReset}
              isProcessing={isProcessing}
            />
          )}

          {/* Controls & Engine Panels Navigation Tabs */}
          <div className="space-y-4">
            <div className="flex border-b border-slate-200 dark:border-slate-800 overflow-x-auto gap-2">
              {[
                { id: 'transform', label: 'Resize & Crop', icon: Maximize2 },
                { id: 'quality', label: 'Compression', icon: Sliders },
                { id: 'convert', label: 'Format Conversion', icon: RefreshCw },
                { id: 'effects', label: 'Rotate & Blur & Watermark', icon: Sparkles },
                { id: 'metadata', label: 'EXIF Metadata', icon: Info },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`pb-3 px-3 text-xs font-bold border-b-2 transition flex items-center gap-1.5 shrink-0 ${
                      isActive
                        ? 'border-purple-600 text-purple-600 dark:text-purple-400'
                        : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" /> {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Active Control Panel Render */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeTab === 'transform' && (
                <>
                  <ResizePanel
                    options={pipeline.resize || { enabled: false, maintainAspectRatio: true }}
                    onChange={(res) => updatePipeline((p) => ({ ...p, resize: res }))}
                    originalWidth={metadata?.width}
                    originalHeight={metadata?.height}
                  />
                  <CropTool
                    options={pipeline.crop || { enabled: false, x: 10, y: 10, width: 80, height: 80 }}
                    onChange={(crop) => updatePipeline((p) => ({ ...p, crop }))}
                  />
                </>
              )}

              {activeTab === 'quality' && (
                <div className="md:col-span-2">
                  <CompressionSlider
                    options={pipeline.compression || { enabled: true, quality: 0.8, mode: 'lossy' }}
                    onChange={(comp) => updatePipeline((p) => ({ ...p, compression: comp }))}
                    originalSizeBytes={currentFile.size}
                  />
                </div>
              )}

              {activeTab === 'convert' && (
                <div className="md:col-span-2">
                  <ConversionPanel
                    options={pipeline.convert || { enabled: true, targetFormat: 'png' }}
                    onChange={(conv) => updatePipeline((p) => ({ ...p, convert: conv }))}
                    currentFormat={metadata?.mimeType}
                  />
                </div>
              )}

              {activeTab === 'effects' && (
                <>
                  {/* Rotation & Flip Card */}
                  <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <RotateCw className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Rotate & Flip</h3>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updatePipeline((p) => ({
                            ...p,
                            rotate: {
                              ...p.rotate,
                              enabled: true,
                              angle: ((p.rotate?.angle || 0) + 90) % 360,
                              flipH: p.rotate?.flipH || false,
                              flipV: p.rotate?.flipV || false,
                            },
                          }))
                        }
                        className="p-2.5 rounded-xl border bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-100 text-xs font-bold flex items-center justify-center gap-1"
                      >
                        <RotateCw className="w-3.5 h-3.5" /> +90°
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          updatePipeline((p) => ({
                            ...p,
                            rotate: {
                              ...p.rotate,
                              enabled: true,
                              angle: (p.rotate?.angle || 0),
                              flipH: !p.rotate?.flipH,
                              flipV: p.rotate?.flipV || false,
                            },
                          }))
                        }
                        className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1 transition ${
                          pipeline.rotate?.flipH
                            ? 'bg-purple-100 dark:bg-purple-950 text-purple-700'
                            : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        <FlipHorizontal className="w-3.5 h-3.5" /> Flip H
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          updatePipeline((p) => ({
                            ...p,
                            rotate: {
                              ...p.rotate,
                              enabled: true,
                              angle: (p.rotate?.angle || 0),
                              flipH: p.rotate?.flipH || false,
                              flipV: !p.rotate?.flipV,
                            },
                          }))
                        }
                        className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1 transition ${
                          pipeline.rotate?.flipV
                            ? 'bg-purple-100 dark:bg-purple-950 text-purple-700'
                            : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        <FlipVertical className="w-3.5 h-3.5" /> Flip V
                      </button>
                    </div>

                    {/* Blur Filter Slider */}
                    <div className="space-y-1 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <div className="flex justify-between text-xs font-bold text-slate-500">
                        <span>Gaussian Blur Filter</span>
                        <span>{pipeline.blur?.radius || 0}px</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="30"
                        value={pipeline.blur?.radius || 0}
                        onChange={(e) =>
                          updatePipeline((p) => ({
                            ...p,
                            blur: { enabled: Number(e.target.value) > 0, radius: Number(e.target.value) },
                          }))
                        }
                        className="w-full accent-purple-600"
                      />
                    </div>
                  </div>

                  <WatermarkPanel
                    options={pipeline.watermark || { enabled: false, opacity: 0.5, position: 'bottom-right', fontSize: 24, color: '#ffffff' }}
                    onChange={(wm) => updatePipeline((p) => ({ ...p, watermark: wm }))}
                  />
                </>
              )}

              {activeTab === 'metadata' && metadata && (
                <div className="md:col-span-2">
                  <ImageMetadataViewer
                    metadata={metadata}
                    isStripMetadata={!!pipeline.metadataRemoval?.enabled}
                    onToggleStripMetadata={(strip) => updatePipeline((p) => ({ ...p, metadataRemoval: { enabled: strip } }))}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

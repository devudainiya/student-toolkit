import React, { useState } from 'react';
import { PdfFileItem, PdfPageItem, PdfProcessResult, PdfProcessStatus, PdfToolDefinition } from '../types';
import { PdfPipelineRunner } from '../core/pdfPipeline';
import { DropZone } from './DropZone';
import { FileListQueue } from './FileListQueue';
import { PagePreviewGrid } from './PagePreviewGrid';
import { ProgressBar } from './ProgressBar';
import { DownloadCard } from './DownloadCard';
import { Play, AlertCircle, RefreshCw, FileText, Sparkles } from 'lucide-react';

export interface PdfToolRunnerProps<TSettings = any> {
  definition: PdfToolDefinition<TSettings>;
}

export const PdfToolRunner = <TSettings = any,>({ definition }: PdfToolRunnerProps<TSettings>) => {
  const [status, setStatus] = useState<PdfProcessStatus>('idle');
  const [files, setFiles] = useState<PdfFileItem[]>([]);
  const [pages, setPages] = useState<PdfPageItem[]>([]);
  const [settings, setSettings] = useState<TSettings>(
    definition.defaultSettings || ({} as TSettings)
  );
  const [progressPercent, setProgressPercent] = useState<number>(0);
  const [progressMessage, setProgressMessage] = useState<string>('');
  const [result, setResult] = useState<PdfProcessResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const pipeline = new PdfPipelineRunner(definition);

  const handleFilesSelected = async (selectedFiles: File[]) => {
    try {
      setErrorMessage(null);
      const { validFiles, pages: newPages, errors } = await pipeline.validateAndPrepareFiles(selectedFiles, files);

      if (errors.length > 0) {
        setErrorMessage(errors.join(' '));
      }

      setFiles(validFiles);

      // Regenerate complete page preview grid across all files
      if (definition.allowPageReorder || definition.allowPageSelection) {
        const allPages: PdfPageItem[] = [];
        validFiles.forEach((fileItem) => {
          for (let p = 0; p < (fileItem.pageCount || 1); p++) {
            allPages.push({
              id: `${fileItem.id}-p${p + 1}`,
              fileId: fileItem.id,
              fileName: fileItem.name,
              pageIndex: p,
              pageNumber: p + 1,
              rotation: 0,
              isSelected: true,
            });
          }
        });
        setPages(allPages);
      }

      if (validFiles.length > 0) {
        setStatus('ready');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to process files.');
    }
  };

  const handleRemoveFile = (fileId: string) => {
    const updatedFiles = files.filter((f) => f.id !== fileId);
    setFiles(updatedFiles);
    setPages(pages.filter((p) => p.fileId !== fileId));
    if (updatedFiles.length === 0) {
      setStatus('idle');
    }
  };

  const handleUpdatePassword = (fileId: string, pass: string) => {
    setFiles(files.map((f) => (f.id === fileId ? { ...f, password: pass } : f)));
  };

  const handleRotateFile = (fileId: string) => {
    setFiles(
      files.map((f) => (f.id === fileId ? { ...f, rotation: ((f.rotation || 0) + 90) % 360 } : f))
    );
  };

  // Page Grid Handlers
  const handleTogglePageSelect = (pageId: string) => {
    setPages(pages.map((p) => (p.id === pageId ? { ...p, isSelected: !p.isSelected } : p)));
  };

  const handleRotatePage = (pageId: string) => {
    setPages(
      pages.map((p) => (p.id === pageId ? { ...p, rotation: (p.rotation + 90) % 360 } : p))
    );
  };

  const handleDeletePage = (pageId: string) => {
    setPages(pages.filter((p) => p.id !== pageId));
  };

  const handleExecute = async () => {
    try {
      setErrorMessage(null);
      setStatus('processing');
      setProgressPercent(5);
      setProgressMessage('Initializing pipeline...');

      const processResult = await pipeline.executePipeline(files, pages, settings, (pct, msg) => {
        setProgressPercent(pct);
        setProgressMessage(msg);
      });

      setResult(processResult);
      setStatus('completed');
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred during PDF processing.');
      setStatus('error');
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setFiles([]);
    setPages([]);
    setResult(null);
    setErrorMessage(null);
    setProgressPercent(0);
    setProgressMessage('');
  };

  const SettingsComp = definition.settingsComponent;

  return (
    <div className="space-y-6">
      {/* Error Alert Message */}
      {errorMessage && (
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-semibold flex items-center justify-between gap-3 animate-in fade-in">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setErrorMessage(null)}
            className="text-xs font-bold underline hover:opacity-80"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* STEP 1: Upload Zone (Shown when idle or ready) */}
      {(status === 'idle' || (status === 'ready' && definition.maxFiles > 1)) && (
        <DropZone
          acceptedFormats={definition.acceptedFormats}
          maxFiles={definition.maxFiles}
          maxFileSizeMB={definition.maxFileSizeMB || 50}
          onFilesSelected={handleFilesSelected}
          isProcessing={false}
        />
      )}

      {/* STEP 2: Queue & Workspace Settings (Shown when files are ready) */}
      {files.length > 0 && status !== 'completed' && status !== 'processing' && (
        <div className="space-y-6 animate-in fade-in">
          {/* File Queue List */}
          <FileListQueue
            files={files}
            onRemoveFile={handleRemoveFile}
            onReorderFiles={setFiles}
            onUpdatePassword={handleUpdatePassword}
            onRotateFile={definition.allowPageRotation ? handleRotateFile : undefined}
            allowReorder={definition.allowPageReorder}
          />

          {/* Interactive Page Preview Grid */}
          {(definition.allowPageReorder || definition.allowPageSelection) && pages.length > 0 && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
                Interactive Page Organizer
              </h3>
              <PagePreviewGrid
                pages={pages}
                onTogglePageSelect={handleTogglePageSelect}
                onRotatePage={handleRotatePage}
                onDeletePage={handleDeletePage}
                onReorderPages={setPages}
                onSelectAll={() => setPages(pages.map((p) => ({ ...p, isSelected: true })))}
                onDeselectAll={() => setPages(pages.map((p) => ({ ...p, isSelected: false })))}
                allowSelection={definition.allowPageSelection}
                allowRotation={definition.allowPageRotation}
                allowReorder={definition.allowPageReorder}
              />
            </div>
          )}

          {/* Tool-Specific Settings Form Panel */}
          {SettingsComp && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
                {definition.name} Settings
              </h3>
              <SettingsComp
                settings={settings}
                onChange={setSettings}
                files={files}
                pages={pages}
              />
            </div>
          )}

          {/* Execute Action Button */}
          <div className="pt-4 flex justify-center">
            <button
              type="button"
              onClick={handleExecute}
              className="py-4 px-8 rounded-2xl bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-black text-base shadow-xl shadow-blue-500/25 flex items-center justify-center gap-3 transition transform hover:-translate-y-0.5 cursor-pointer w-full sm:w-auto"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Process {definition.name}</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Progress Tracker */}
      {status === 'processing' && (
        <ProgressBar percent={progressPercent} message={progressMessage} />
      )}

      {/* STEP 4: Completed Download Card */}
      {status === 'completed' && result && (
        <DownloadCard result={result} onReset={handleReset} toolName={definition.name} />
      )}
    </div>
  );
};

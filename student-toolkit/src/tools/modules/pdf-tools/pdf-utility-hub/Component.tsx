import React, { useState } from 'react';
import { Upload, FileText, Lock, RotateCw, CheckCircle, ShieldCheck, Download } from 'lucide-react';

export const PdfUtilityHubComponent: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [rotation, setRotation] = useState<number>(0);
  const [watermark, setWatermark] = useState<string>('STUDENT DRAFT');

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const dropped = e.dataTransfer.files[0];
      if (dropped.type === 'application/pdf' || dropped.name.endsWith('.pdf')) {
        setFile(dropped);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const rotate = () => {
    setRotation((r) => (r + 90) % 360);
  };

  return (
    <div className="space-y-6">
      {/* Privacy Callout */}
      <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-2">
        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
        <span>
          <strong>100% Privacy First:</strong> All PDF parsing and manipulation occurs strictly within your browser&apos;s memory. Your sensitive assignments and research documents are never uploaded to any cloud server.
        </span>
      </div>

      {/* File Dropzone */}
      {!file ? (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          className="border-2 border-dashed border-red-300 dark:border-red-800 bg-red-50/40 dark:bg-red-950/20 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-2xl p-10 flex flex-col items-center justify-center text-center cursor-pointer transition"
        >
          <Upload className="w-10 h-10 text-red-500 mb-3" />
          <p className="text-base font-bold text-slate-800 dark:text-slate-100">
            Drag & Drop your PDF file here
          </p>
          <p className="text-xs text-slate-500 mt-1 mb-4">
            Or browse from your computer (Up to 100MB supported)
          </p>

          <label className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-semibold text-xs rounded-xl cursor-pointer shadow-xs transition">
            Browse File
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        </div>
      ) : (
        /* File Inspector Card */
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-red-100 dark:bg-red-950 text-red-600 rounded-xl">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm sm:text-base">
                  {file.name}
                </h4>
                <p className="text-xs text-slate-500">
                  Size: {(file.size / (1024 * 1024)).toFixed(2)} MB | Modified: {new Date(file.lastModified).toLocaleDateString()}
                </p>
              </div>
            </div>

            <button
              onClick={() => setFile(null)}
              className="text-xs font-semibold px-3 py-1.5 border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              Choose Different File
            </button>
          </div>

          {/* Tools Workspace */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Page Rotation */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase block">
                Page Orientation
              </span>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Current Angle: {rotation}°</span>
                <button
                  onClick={rotate}
                  className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-medium rounded-lg flex items-center gap-1.5 transition"
                >
                  <RotateCw className="w-3.5 h-3.5" /> Rotate 90° Clockwise
                </button>
              </div>
            </div>

            {/* Watermark Config */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase block">
                Add Security Watermark
              </span>
              <input
                type="text"
                value={watermark}
                onChange={(e) => setWatermark(e.target.value)}
                placeholder="Watermark text..."
                className="w-full text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-1.5 text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          {/* Simulated Preview Box */}
          <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-6 bg-slate-100 dark:bg-slate-950 flex flex-col items-center justify-center min-h-[200px] relative overflow-hidden">
            <div
              className="bg-white dark:bg-slate-900 shadow-md p-6 border border-slate-300 dark:border-slate-700 rounded-lg max-w-sm w-full text-center transition-transform duration-300 relative"
              style={{ transform: `rotate(${rotation}deg)` }}
            >
              {watermark && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20 text-slate-800 dark:text-slate-200 font-extrabold text-2xl -rotate-45">
                  {watermark}
                </div>
              )}
              <p className="text-xs font-mono text-slate-400 mb-2">[PDF Page 1 Preview]</p>
              <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-4">
                Abstract: This research paper examines client-side processing techniques for student productivity applications, emphasizing zero-trust security and core performance.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

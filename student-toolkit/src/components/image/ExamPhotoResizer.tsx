import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Upload, Download, ImageIcon, CheckCircle2, AlertTriangle } from 'lucide-react';

/**
 * Resize a photo or signature to an exact size in pixels AND a maximum file size in KB,
 * for online application forms. Everything runs in the browser (canvas), nothing is uploaded.
 */
const PRESETS = [
  { id: 'photo', label: 'Passport photo (200 × 230 px)', w: 200, h: 230, maxKb: 50 },
  { id: 'photo-cm', label: 'Passport photo 3.5 × 4.5 cm (413 × 531 px)', w: 413, h: 531, maxKb: 100 },
  { id: 'signature', label: 'Signature (140 × 60 px)', w: 140, h: 60, maxKb: 20 },
  { id: 'custom', label: 'Custom size', w: 300, h: 300, maxKb: 100 },
] as const;

type Result = { url: string; blob: Blob; kb: number; quality: number; w: number; h: number; fits: boolean };

const toBlob = (canvas: HTMLCanvasElement, quality: number) =>
  new Promise<Blob>((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Could not encode image'))), 'image/jpeg', quality));

export const ExamPhotoResizer: React.FC = () => {
  const [presetId, setPresetId] = useState<(typeof PRESETS)[number]['id']>('photo');
  const [width, setWidth] = useState<number>(200);
  const [height, setHeight] = useState<number>(230);
  const [maxKb, setMaxKb] = useState<number>(50);
  const [fitMode, setFitMode] = useState<'cover' | 'contain'>('cover');
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const choosePreset = (id: (typeof PRESETS)[number]['id']) => {
    setPresetId(id);
    const p = PRESETS.find((x) => x.id === id)!;
    if (id !== 'custom') {
      setWidth(p.w);
      setHeight(p.h);
      setMaxKb(p.maxKb);
    }
  };

  const process = useCallback(async () => {
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      const bitmap = await createImageBitmap(file);
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
      const scale = fitMode === 'cover' ? Math.max(width / bitmap.width, height / bitmap.height) : Math.min(width / bitmap.width, height / bitmap.height);
      const dw = bitmap.width * scale;
      const dh = bitmap.height * scale;
      ctx.drawImage(bitmap, (width - dw) / 2, (height - dh) / 2, dw, dh);
      bitmap.close?.();

      // Find the best JPG quality that stays under the size limit (binary search)
      const limit = maxKb * 1024;
      let lo = 0.05;
      let hi = 0.95;
      let best = await toBlob(canvas, lo);
      let bestQ = lo;
      if (best.size <= limit) {
        for (let i = 0; i < 9; i++) {
          const mid = (lo + hi) / 2;
          const b = await toBlob(canvas, mid);
          if (b.size <= limit) {
            best = b;
            bestQ = mid;
            lo = mid;
          } else {
            hi = mid;
          }
        }
      }
      setResult((prev) => {
        if (prev) URL.revokeObjectURL(prev.url);
        return { url: URL.createObjectURL(best), blob: best, kb: Math.round((best.size / 1024) * 10) / 10, quality: Math.round(bestQ * 100), w: width, h: height, fits: best.size <= limit };
      });
    } catch {
      setError('This file could not be read as an image. Try a JPG or PNG.');
    } finally {
      setBusy(false);
    }
  }, [file, width, height, maxKb, fitMode]);

  // Re-process automatically whenever the picture or a setting changes
  useEffect(() => {
    if (file) process();
  }, [file, process]);

  useEffect(() => () => result && URL.revokeObjectURL(result.url), []); // eslint-disable-line react-hooks/exhaustive-deps

  const onFiles = (files: FileList | null) => {
    const f = files?.[0];
    if (!f) return;
    if (!f.type.startsWith('image/')) {
      setError('Please choose an image file (JPG, PNG, WEBP).');
      return;
    }
    setFile(f);
  };

  const numberField = (label: string, value: number, set: (n: number) => void, min: number, max: number, suffix: string) => (
    <label className="block">
      <span className="text-xs font-bold text-slate-600 dark:text-slate-300">{label}</span>
      <div className="mt-1 flex items-center rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus-within:outline-2 focus-within:outline-[#8B7CFF]">
        <input
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={value}
          onChange={(e) => {
            setPresetId('custom');
            set(Math.min(max, Math.max(min, Number(e.target.value) || min)));
          }}
          className="w-full min-h-11 px-3 bg-transparent text-sm text-slate-900 dark:text-slate-100 outline-none"
        />
        <span className="pr-3 text-xs text-slate-400">{suffix}</span>
      </div>
    </label>
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Settings */}
        <div className="space-y-5">
          <fieldset>
            <legend className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-2">1. What are you preparing?</legend>
            <div className="grid grid-cols-1 gap-2">
              {PRESETS.map((p) => (
                <label
                  key={p.id}
                  className={`flex items-center gap-3 min-h-11 px-4 rounded-xl border cursor-pointer text-sm transition ${
                    presetId === p.id
                      ? 'border-[#5B4BDB] bg-[#5B4BDB]/5 text-slate-900 dark:text-slate-100'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-slate-400'
                  }`}
                >
                  <input type="radio" name="preset" checked={presetId === p.id} onChange={() => choosePreset(p.id)} className="accent-[#5B4BDB]" />
                  {p.label}
                </label>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-2">These are common sizes. Every exam is different, so always follow the size given in your application's instructions.</p>
          </fieldset>

          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-2">2. Size and limit</p>
            <div className="grid grid-cols-3 gap-3">
              {numberField('Width', width, setWidth, 20, 4000, 'px')}
              {numberField('Height', height, setHeight, 20, 4000, 'px')}
              {numberField('Max size', maxKb, setMaxKb, 5, 2000, 'KB')}
            </div>
          </div>

          <fieldset>
            <legend className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-2">3. How should the picture fit?</legend>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {[
                { id: 'cover', label: 'Fill and crop edges' },
                { id: 'contain', label: 'Show whole picture' },
              ].map((o) => (
                <label key={o.id} className={`flex items-center gap-2 min-h-11 px-3 rounded-xl border cursor-pointer ${fitMode === o.id ? 'border-[#5B4BDB] bg-[#5B4BDB]/5' : 'border-slate-200 dark:border-slate-700'}`}>
                  <input type="radio" name="fit" checked={fitMode === o.id} onChange={() => setFitMode(o.id as 'cover' | 'contain')} className="accent-[#5B4BDB]" />
                  <span className="text-slate-700 dark:text-slate-200">{o.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        {/* Upload + result */}
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              onFiles(e.dataTransfer.files);
            }}
            className="w-full min-h-40 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-[#8B7CFF] bg-slate-50 dark:bg-slate-800/40 flex flex-col items-center justify-center gap-2 p-6 text-center transition"
          >
            <Upload className="w-7 h-7 text-[#5B4BDB]" />
            <span className="text-sm font-bold text-slate-900 dark:text-slate-100">{file ? `Change picture (${file.name})` : 'Drop your photo here or click to choose'}</span>
            <span className="text-xs text-slate-500">JPG, PNG or WEBP. Nothing is uploaded: it stays on your device.</span>
          </button>
          <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => onFiles(e.target.files)} />

          {error && (
            <p role="alert" className="text-sm text-rose-600 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> {error}
            </p>
          )}

          {busy && !result && <p className="text-sm text-slate-500">Working…</p>}

          {result && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-4 space-y-4 bg-white dark:bg-slate-900">
              <div className="flex items-start gap-4">
                <div className="shrink-0 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-[conic-gradient(#e2e8f0_25%,#fff_0_50%,#e2e8f0_0_75%,#fff_0)] bg-[length:16px_16px]">
                  <img src={result.url} alt="Resized result preview" width={Math.min(result.w, 160)} style={{ maxHeight: 200, width: 'auto' }} />
                </div>
                <dl className="text-sm space-y-1 text-slate-700 dark:text-slate-200">
                  <div className="flex gap-2"><dt className="text-slate-500">Size:</dt><dd className="font-bold">{result.w} × {result.h} px</dd></div>
                  <div className="flex gap-2"><dt className="text-slate-500">File:</dt><dd className="font-bold">{result.kb} KB</dd></div>
                  <div className="flex gap-2"><dt className="text-slate-500">Quality:</dt><dd className="font-bold">{result.quality}%</dd></div>
                </dl>
              </div>

              {result.fits ? (
                <p className="text-sm text-emerald-600 dark:text-emerald-400 flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Under your {maxKb} KB limit.</p>
              ) : (
                <p role="alert" className="text-sm text-amber-600 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" /> Still above {maxKb} KB at the lowest quality. Use a smaller width and height, or raise the limit.
                </p>
              )}

              <a
                href={result.url}
                download={`resized-${(file?.name || 'photo').replace(/\.[^.]+$/, '')}.jpg`}
                className="inline-flex items-center justify-center gap-2 min-h-11 px-5 rounded-xl bg-[#15123A] text-white text-sm font-bold hover:bg-[#221E5A] transition"
              >
                <Download className="w-4 h-4" /> Download JPG
              </a>
            </div>
          )}

          {!file && (
            <p className="text-xs text-slate-500 flex items-center gap-2"><ImageIcon className="w-4 h-4" /> Pick a size on the left, then add your picture.</p>
          )}
        </div>
      </div>
    </div>
  );
};

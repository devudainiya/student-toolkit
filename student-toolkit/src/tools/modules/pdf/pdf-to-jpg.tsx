import React from 'react';
import { PdfToolDefinition } from '../../../engine/pdf/types';
import { pdfToJpgConverter } from '../../../engine/pdf/core/pdfLibHelpers';
import { createPdfTool } from '../../../engine/pdf/createPdfTool';
import { toolRegistry } from '../../../registry/ToolRegistry';

interface PdfToJpgSettings {
  format: 'jpeg' | 'png';
  quality: number;
}

const SettingsComponent: React.FC<{
  settings: PdfToJpgSettings;
  onChange: (s: PdfToJpgSettings) => void;
}> = ({ settings, onChange }) => {
  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Output Image Format:</label>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onChange({ ...settings, format: 'jpeg' })}
            className={`p-3 rounded-2xl border text-xs font-bold transition flex items-center justify-center gap-1.5 ${
              settings.format === 'jpeg'
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400'
                : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
            }`}
          >
            <span>JPG / JPEG Format</span>
          </button>

          <button
            type="button"
            onClick={() => onChange({ ...settings, format: 'png' })}
            className={`p-3 rounded-2xl border text-xs font-bold transition flex items-center justify-center gap-1.5 ${
              settings.format === 'png'
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400'
                : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
            }`}
          >
            <span>PNG Format (Lossless)</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export const pdfToJpgDef: PdfToolDefinition<PdfToJpgSettings> = {
  id: 'pdf-to-jpg',
  slug: 'pdf-to-jpg',
  name: 'PDF to JPG',
  shortDescription:
    'Convert PDF pages into high-resolution JPG or PNG images instantly in your browser.',
  longDescription:
    'PDF to JPG transforms every page of your PDF into high-quality image files. Convert whole documents into downloadable image archives or individual image files without quality loss.',
  category: 'pdf-tools',
  iconName: 'Image',
  tags: ['pdf-to-jpg', 'pdf-to-image', 'pdf-to-png', 'convert-pdf-to-jpg'],
  estimatedTime: 'Instant',
  difficulty: 'Beginner',
  badges: ['High DPI', 'ZIP Output'],

  acceptedFormats: ['.pdf'],
  maxFiles: 1,
  maxFileSizeMB: 100,

  defaultSettings: {
    format: 'jpeg',
    quality: 0.92,
  },

  settingsComponent: SettingsComponent,

  process: async (files, pages, settings, onProgress) => {
    const fileItem = files[0];
    const converted = await pdfToJpgConverter(
      fileItem.file,
      { format: settings.format, quality: settings.quality },
      fileItem.password,
      onProgress
    );

    const url = URL.createObjectURL(converted.blob);

    return {
      outputs: [
        {
          name: converted.filename,
          blob: converted.blob,
          url,
          size: converted.blob.size,
          mimeType: converted.isZip ? 'application/zip' : `image/${settings.format}`,
        },
      ],
      downloadName: converted.filename,
      stats: {
        originalSize: fileItem.size,
        newSize: converted.blob.size,
      },
      summary: `Successfully rendered PDF pages into ${settings.format.toUpperCase()} images.`,
    };
  },

  faqs: [
    {
      question: 'What image formats can I convert my PDF to?',
      answer: 'You can convert your PDF pages into high-resolution JPG or PNG image files.',
    },
    {
      question: 'Will multi-page PDFs download as a ZIP file?',
      answer:
        'Yes, if your PDF has multiple pages, all converted images are neatly bundled into a single ZIP archive.',
    },
  ],

  seo: {
    title: 'PDF to JPG - Convert PDF Pages to Images Online Free',
    metaDescription:
      'Convert PDF pages to JPG or PNG images online for free. High-resolution rendering, zero server uploads, and instant ZIP download.',
    keywords: ['pdf to jpg', 'pdf to image', 'convert pdf to jpg', 'pdf to png converter'],
  },
};

const pdfToJpgTool = createPdfTool(pdfToJpgDef);
toolRegistry.register(pdfToJpgTool);

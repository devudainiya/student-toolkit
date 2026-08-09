import React from 'react';
import { PdfToolDefinition } from '../../../engine/pdf/types';
import { compressPdfDocument } from '../../../engine/pdf/core/pdfLibHelpers';
import { createPdfTool } from '../../../engine/pdf/createPdfTool';
import { toolRegistry } from '../../../registry/ToolRegistry';

interface CompressSettings {
  level: 'low' | 'medium' | 'high';
}

const SettingsComponent: React.FC<{
  settings: CompressSettings;
  onChange: (s: CompressSettings) => void;
}> = ({ settings, onChange }) => {
  return (
    <div className="space-y-3">
      <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Compression Strength Level:</label>
      <div className="grid grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => onChange({ level: 'low' })}
          className={`p-3 rounded-2xl border text-xs font-bold transition flex flex-col items-center gap-1 ${
            settings.level === 'low'
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400'
              : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
          }`}
        >
          <span>Low Compression</span>
          <span className="text-[10px] font-normal text-slate-400">Highest Quality</span>
        </button>

        <button
          type="button"
          onClick={() => onChange({ level: 'medium' })}
          className={`p-3 rounded-2xl border text-xs font-bold transition flex flex-col items-center gap-1 ${
            settings.level === 'medium'
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400'
              : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
          }`}
        >
          <span>Recommended</span>
          <span className="text-[10px] font-normal text-slate-400">Optimal Ratio</span>
        </button>

        <button
          type="button"
          onClick={() => onChange({ level: 'high' })}
          className={`p-3 rounded-2xl border text-xs font-bold transition flex flex-col items-center gap-1 ${
            settings.level === 'high'
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400'
              : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
          }`}
        >
          <span>High Compression</span>
          <span className="text-[10px] font-normal text-slate-400">Smallest Size</span>
        </button>
      </div>
    </div>
  );
};

export const compressPdfDef: PdfToolDefinition<CompressSettings> = {
  id: 'compress-pdf',
  slug: 'compress-pdf',
  name: 'Compress PDF',
  shortDescription:
    'Reduce PDF file size while maintaining document text and image quality.',
  longDescription:
    'Compress PDF reduces the file size of your documents for easy email attachment, submission, or storage. Optimizes stream structures and removes unneeded metadata without uploading your file to any server.',
  category: 'pdf-tools',
  iconName: 'Minimize2',
  tags: ['compress-pdf', 'reduce-pdf-size', 'shrink-pdf', 'optimize-pdf'],
  estimatedTime: 'Instant',
  difficulty: 'Beginner',
  badges: ['Size Optimizer', '100% Client-Side'],

  acceptedFormats: ['.pdf'],
  maxFiles: 1,
  maxFileSizeMB: 100,

  defaultSettings: {
    level: 'medium',
  },

  settingsComponent: SettingsComponent,

  process: async (files, pages, settings, onProgress) => {
    const fileItem = files[0];
    const compressedBlob = await compressPdfDocument(fileItem.file, settings.level, fileItem.password, onProgress);

    const downloadName = fileItem.name.replace(/\.pdf$/i, '_compressed.pdf');
    const url = URL.createObjectURL(compressedBlob);

    const origSize = fileItem.size;
    const newSize = compressedBlob.size;
    const savingsPercent = Math.max(0, ((origSize - newSize) / origSize) * 100);

    return {
      outputs: [
        {
          name: downloadName,
          blob: compressedBlob,
          url,
          size: newSize,
          mimeType: 'application/pdf',
        },
      ],
      downloadName,
      stats: {
        originalSize: origSize,
        newSize,
        savingsPercent,
      },
      summary: `Compressed PDF from ${(origSize / 1024 / 1024).toFixed(2)}MB to ${(newSize / 1024 / 1024).toFixed(
        2
      )}MB.`,
    };
  },

  faqs: [
    {
      question: 'Will compressing my PDF reduce the text quality?',
      answer:
        'No, vector text and fonts remain crisp and sharp. Compression optimizes internal object streams and removes duplicate structure definitions.',
    },
    {
      question: 'Is there a limit on how many files I can compress?',
      answer: 'No! You can compress as many files as you like completely free of charge.',
    },
  ],

  seo: {
    title: 'Compress PDF - Reduce PDF File Size Online Free',
    metaDescription:
      'Compress PDF online for free. Reduce PDF file size quickly without losing text or layout quality. 100% private client-side compression.',
    keywords: ['compress pdf', 'reduce pdf size', 'shrink pdf file', 'pdf compressor online'],
  },
};

const compressPdfTool = createPdfTool(compressPdfDef);
toolRegistry.register(compressPdfTool);

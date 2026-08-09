import React from 'react';
import { PdfToolDefinition } from '../../../engine/pdf/types';
import { splitPdfDocument } from '../../../engine/pdf/core/pdfLibHelpers';
import { createPdfTool } from '../../../engine/pdf/createPdfTool';
import { toolRegistry } from '../../../registry/ToolRegistry';

interface SplitSettings {
  mode: 'all' | 'range' | 'selected';
  rangeStr: string;
}

const SettingsComponent: React.FC<{
  settings: SplitSettings;
  onChange: (s: SplitSettings) => void;
}> = ({ settings, onChange }) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label
          className={`p-4 rounded-2xl border cursor-pointer flex flex-col justify-between space-y-2 transition ${
            settings.mode === 'all'
              ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300'
              : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <div className="flex items-center gap-2 font-bold text-xs">
            <input
              type="radio"
              name="splitMode"
              value="all"
              checked={settings.mode === 'all'}
              onChange={() => onChange({ ...settings, mode: 'all' })}
            />
            <span>Extract Every Page</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Save each page as an individual PDF file in a ZIP archive.
          </p>
        </label>

        <label
          className={`p-4 rounded-2xl border cursor-pointer flex flex-col justify-between space-y-2 transition ${
            settings.mode === 'selected'
              ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300'
              : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <div className="flex items-center gap-2 font-bold text-xs">
            <input
              type="radio"
              name="splitMode"
              value="selected"
              checked={settings.mode === 'selected'}
              onChange={() => onChange({ ...settings, mode: 'selected' })}
            />
            <span>Extract Selected Pages</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Use page checkboxes above to pick exact pages to extract.
          </p>
        </label>

        <label
          className={`p-4 rounded-2xl border cursor-pointer flex flex-col justify-between space-y-2 transition ${
            settings.mode === 'range'
              ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300'
              : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <div className="flex items-center gap-2 font-bold text-xs">
            <input
              type="radio"
              name="splitMode"
              value="range"
              checked={settings.mode === 'range'}
              onChange={() => onChange({ ...settings, mode: 'range' })}
            />
            <span>Custom Page Ranges</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Specify comma-separated ranges like "1-3, 5, 8-10".
          </p>
        </label>
      </div>

      {settings.mode === 'range' && (
        <div className="space-y-1.5 pt-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Page Ranges:</label>
          <input
            type="text"
            value={settings.rangeStr}
            onChange={(e) => onChange({ ...settings, rangeStr: e.target.value })}
            placeholder="e.g. 1-4, 7, 9-12"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}
    </div>
  );
};

export const splitPdfDef: PdfToolDefinition<SplitSettings> = {
  id: 'split-pdf',
  slug: 'split-pdf',
  name: 'Split PDF',
  shortDescription:
    'Extract specific pages or split a PDF document into separate page files instantly.',
  longDescription:
    'Split PDF allows you to separate PDF pages into standalone documents or extract custom page ranges (e.g. 1-3, 5, 8-10). Export as individual PDFs or bundled in a ZIP archive.',
  category: 'pdf-tools',
  iconName: 'Scissors',
  tags: ['split-pdf', 'extract-pdf', 'separate-pdf-pages', 'pdf-splitter'],
  estimatedTime: 'Instant',
  difficulty: 'Beginner',
  badges: ['100% Client-Side', 'ZIP Bundler'],

  acceptedFormats: ['.pdf'],
  maxFiles: 1,
  maxFileSizeMB: 100,

  allowPageSelection: true,

  defaultSettings: {
    mode: 'all',
    rangeStr: '1-3',
  },

  settingsComponent: SettingsComponent,

  process: async (files, pages, settings, onProgress) => {
    const fileItem = files[0];
    const selectedPages = pages.filter((p) => p.isSelected).map((p) => p.pageNumber);

    const result = await splitPdfDocument(
      fileItem.file,
      settings.mode,
      {
        rangeStr: settings.rangeStr,
        selectedPages,
        password: fileItem.password,
      },
      onProgress
    );

    const url = URL.createObjectURL(result.blob);

    return {
      outputs: [
        {
          name: result.filename,
          blob: result.blob,
          url,
          size: result.blob.size,
          mimeType: result.isZip ? 'application/zip' : 'application/pdf',
        },
      ],
      downloadName: result.filename,
      stats: {
        originalSize: fileItem.size,
        newSize: result.blob.size,
      },
      summary: `Successfully split PDF using mode "${settings.mode}".`,
    };
  },

  faqs: [
    {
      question: 'How do I extract specific page ranges from a PDF?',
      answer:
        'Choose "Custom Page Ranges" mode and enter range numbers like "1-5, 8, 12-15".',
    },
    {
      question: 'Can I split a password-protected PDF?',
      answer:
        'Yes, simply enter the password in the password field after uploading and then split.',
    },
  ],

  seo: {
    title: 'Split PDF - Separate PDF Pages Online Free',
    metaDescription:
      'Split PDF pages online for free. Extract custom page ranges or save every page as a separate PDF document with instant ZIP download.',
    keywords: ['split pdf', 'separate pdf pages', 'extract pages from pdf', 'pdf splitter online'],
  },
};

const splitPdfTool = createPdfTool(splitPdfDef);
toolRegistry.register(splitPdfTool);

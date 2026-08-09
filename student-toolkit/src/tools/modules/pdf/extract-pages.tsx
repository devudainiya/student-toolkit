import React from 'react';
import { PdfToolDefinition } from '../../../engine/pdf/types';
import { splitPdfDocument } from '../../../engine/pdf/core/pdfLibHelpers';
import { createPdfTool } from '../../../engine/pdf/createPdfTool';
import { toolRegistry } from '../../../registry/ToolRegistry';

interface ExtractPagesSettings {
  rangeStr: string;
}

const SettingsComponent: React.FC<{
  settings: ExtractPagesSettings;
  onChange: (s: ExtractPagesSettings) => void;
}> = ({ settings, onChange }) => {
  return (
    <div className="space-y-3">
      <div className="space-y-1.5">
        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Pages or Range to Extract:</label>
        <input
          type="text"
          value={settings.rangeStr}
          onChange={(e) => onChange({ rangeStr: e.target.value })}
          placeholder="e.g. 1-3, 5, 8-10"
          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <p className="text-[11px] text-slate-500">
        You can also select page thumbnails directly above to select exact pages visually.
      </p>
    </div>
  );
};

export const extractPagesDef: PdfToolDefinition<ExtractPagesSettings> = {
  id: 'extract-pages',
  slug: 'extract-pages',
  name: 'Extract Pages',
  shortDescription:
    'Extract specific pages or page ranges from a PDF document into a new standalone PDF.',
  longDescription:
    'Extract Pages lets you select specific pages or enter custom range numbers (e.g., 1-4, 7, 9) and combine them into a clean, new PDF document.',
  category: 'pdf-tools',
  iconName: 'FileMinus',
  tags: ['extract-pages', 'extract-pdf-pages', 'save-pdf-pages', 'export-pdf-pages'],
  estimatedTime: 'Instant',
  difficulty: 'Beginner',
  badges: ['Visual Picker', '100% Client-Side'],

  acceptedFormats: ['.pdf'],
  maxFiles: 1,
  maxFileSizeMB: 100,

  allowPageSelection: true,

  defaultSettings: {
    rangeStr: '1-2',
  },

  settingsComponent: SettingsComponent,

  process: async (files, pages, settings, onProgress) => {
    const fileItem = files[0];
    const selectedPages = pages.filter((p) => p.isSelected).map((p) => p.pageNumber);

    const mode = selectedPages.length > 0 ? 'selected' : 'range';

    const result = await splitPdfDocument(
      fileItem.file,
      mode,
      {
        rangeStr: settings.rangeStr,
        selectedPages,
        password: fileItem.password,
      },
      onProgress
    );

    const downloadName = fileItem.name.replace(/\.pdf$/i, '_extracted.pdf');
    const url = URL.createObjectURL(result.blob);

    return {
      outputs: [
        {
          name: downloadName,
          blob: result.blob,
          url,
          size: result.blob.size,
          mimeType: 'application/pdf',
        },
      ],
      downloadName,
      stats: {
        originalSize: fileItem.size,
        newSize: result.blob.size,
      },
      summary: `Successfully extracted selected pages from ${fileItem.name}.`,
    };
  },

  faqs: [
    {
      question: 'How do I extract only page 1 and page 5?',
      answer: 'Click to select page 1 and page 5 thumbnails, or enter "1, 5" in the range box.',
    },
    {
      question: 'Will the extracted pages maintain vector text crispness?',
      answer: 'Yes! Vector objects, text, and formatting remain 100% identical.',
    },
  ],

  seo: {
    title: 'Extract Pages from PDF - Export Specific PDF Pages Online Free',
    metaDescription:
      'Extract pages from PDF files online for free. Select specific page numbers or custom ranges and export to a new PDF instantly.',
    keywords: ['extract pages from pdf', 'extract pdf pages', 'save specific pdf pages', 'pdf page extractor'],
  },
};

const extractPagesTool = createPdfTool(extractPagesDef);
toolRegistry.register(extractPagesTool);

import React from 'react';
import { PdfToolDefinition } from '../../../engine/pdf/types';
import { imagesToPdfDocument } from '../../../engine/pdf/core/pdfLibHelpers';
import { createPdfTool } from '../../../engine/pdf/createPdfTool';
import { toolRegistry } from '../../../registry/ToolRegistry';

interface JpgToPdfSettings {
  pageSize: 'a4' | 'fit' | 'letter';
  orientation: 'portrait' | 'landscape';
  margin: number;
}

const SettingsComponent: React.FC<{
  settings: JpgToPdfSettings;
  onChange: (s: JpgToPdfSettings) => void;
}> = ({ settings, onChange }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="space-y-1.5">
        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Page Size:</label>
        <select
          value={settings.pageSize}
          onChange={(e) => onChange({ ...settings, pageSize: e.target.value as any })}
          className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-slate-100"
        >
          <option value="a4">Standard A4</option>
          <option value="fit">Fit Image Dimensions</option>
          <option value="letter">US Letter</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Orientation:</label>
        <select
          value={settings.orientation}
          onChange={(e) => onChange({ ...settings, orientation: e.target.value as any })}
          className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-slate-100"
        >
          <option value="portrait">Portrait</option>
          <option value="landscape">Landscape</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Page Margin (px):</label>
        <select
          value={settings.margin}
          onChange={(e) => onChange({ ...settings, margin: parseInt(e.target.value, 10) })}
          className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-slate-100"
        >
          <option value={0}>No Margin (0px)</option>
          <option value={20}>Standard Margin (20px)</option>
          <option value={40}>Wide Margin (40px)</option>
        </select>
      </div>
    </div>
  );
};

export const jpgToPdfDef: PdfToolDefinition<JpgToPdfSettings> = {
  id: 'jpg-to-pdf',
  slug: 'jpg-to-pdf',
  name: 'JPG to PDF',
  shortDescription:
    'Convert JPG, PNG, or WEBP images into a compiled PDF document instantly.',
  longDescription:
    'JPG to PDF combines your photos, document scans, receipts, or diagrams into a single clean PDF document. Reorder photos easily and customize margins and page size.',
  category: 'pdf-tools',
  iconName: 'FileImage',
  tags: ['jpg-to-pdf', 'image-to-pdf', 'png-to-pdf', 'convert-jpg-to-pdf'],
  estimatedTime: 'Instant',
  difficulty: 'Beginner',
  badges: ['Multi-Image', '100% Client-Side'],

  acceptedFormats: ['.jpg', '.jpeg', '.png', '.webp'],
  maxFiles: 30,
  maxFileSizeMB: 50,
  allowMultiple: true,

  allowPageReorder: true,

  defaultSettings: {
    pageSize: 'a4',
    orientation: 'portrait',
    margin: 20,
  },

  settingsComponent: SettingsComponent,

  process: async (files, pages, settings, onProgress) => {
    const rawFiles = files.map((f) => f.file);
    const pdfBlob = await imagesToPdfDocument(rawFiles, settings, onProgress);

    const downloadName = 'converted_images.pdf';
    const url = URL.createObjectURL(pdfBlob);

    return {
      outputs: [
        {
          name: downloadName,
          blob: pdfBlob,
          url,
          size: pdfBlob.size,
          mimeType: 'application/pdf',
        },
      ],
      downloadName,
      stats: {
        originalSize: files.reduce((a, b) => a + b.size, 0),
        newSize: pdfBlob.size,
      },
      summary: `Successfully compiled ${files.length} images into a PDF document.`,
    };
  },

  faqs: [
    {
      question: 'Which image formats are supported?',
      answer: 'You can convert JPG, JPEG, PNG, and WEBP images into a PDF document.',
    },
    {
      question: 'Can I reorder images before generating the PDF?',
      answer: 'Yes! Simply drag and drop uploaded files in the queue to adjust page order.',
    },
  ],

  seo: {
    title: 'JPG to PDF - Convert Images to PDF Online Free',
    metaDescription:
      'Convert JPG, PNG, or WEBP photos to PDF online for free. Fast, client-side photo compiler with custom margins and page sizes.',
    keywords: ['jpg to pdf', 'image to pdf', 'convert jpg to pdf', 'png to pdf converter'],
  },
};

const jpgToPdfTool = createPdfTool(jpgToPdfDef);
toolRegistry.register(jpgToPdfTool);

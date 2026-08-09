import React from 'react';
import { PdfToolDefinition } from '../../../engine/pdf/types';
import { watermarkPdfDocument } from '../../../engine/pdf/core/pdfLibHelpers';
import { createPdfTool } from '../../../engine/pdf/createPdfTool';
import { toolRegistry } from '../../../registry/ToolRegistry';

interface WatermarkSettings {
  text: string;
  fontSize: number;
  opacity: number;
  color: string;
  position: 'center' | 'top-left' | 'bottom-right' | 'tile';
  rotation: number;
}

const SettingsComponent: React.FC<{
  settings: WatermarkSettings;
  onChange: (s: WatermarkSettings) => void;
}> = ({ settings, onChange }) => {
  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Watermark Text:</label>
        <input
          type="text"
          value={settings.text}
          onChange={(e) => onChange({ ...settings, text: e.target.value })}
          placeholder="e.g. CONFIDENTIAL / SAMPLE"
          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Position Style:</label>
          <select
            value={settings.position}
            onChange={(e) => onChange({ ...settings, position: e.target.value as any })}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-slate-100"
          >
            <option value="center">Center Diagonal</option>
            <option value="tile">Tile Grid Pattern</option>
            <option value="top-left">Top Left Header</option>
            <option value="bottom-right">Bottom Right Footer</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Opacity ({Math.round(settings.opacity * 100)}%):</label>
          <input
            type="range"
            min="0.05"
            max="1.0"
            step="0.05"
            value={settings.opacity}
            onChange={(e) => onChange({ ...settings, opacity: parseFloat(e.target.value) })}
            className="w-full accent-blue-600"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Color:</label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={settings.color}
              onChange={(e) => onChange({ ...settings, color: e.target.value })}
              className="w-9 h-9 rounded-lg border border-slate-300 dark:border-slate-700 cursor-pointer p-0.5"
            />
            <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300">{settings.color}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const watermarkPdfDef: PdfToolDefinition<WatermarkSettings> = {
  id: 'watermark-pdf',
  slug: 'watermark-pdf',
  name: 'Watermark PDF',
  shortDescription:
    'Add custom text or stamp watermarks across your PDF pages to protect intellectual property.',
  longDescription:
    'Watermark PDF stamps custom text like "CONFIDENTIAL", "DRAFT", or your branding logo across PDF pages. Customize font size, rotation angle, transparency, color, and positioning.',
  category: 'pdf-tools',
  iconName: 'Stamp',
  tags: ['watermark-pdf', 'add-watermark', 'pdf-stamp', 'protect-pdf'],
  estimatedTime: 'Instant',
  difficulty: 'Beginner',
  badges: ['IP Protection', '100% Client-Side'],

  acceptedFormats: ['.pdf'],
  maxFiles: 1,
  maxFileSizeMB: 100,

  defaultSettings: {
    text: 'CONFIDENTIAL',
    fontSize: 48,
    opacity: 0.3,
    color: '#ef4444',
    position: 'center',
    rotation: 45,
  },

  settingsComponent: SettingsComponent,

  process: async (files, pages, settings, onProgress) => {
    const fileItem = files[0];
    const watermarkedBlob = await watermarkPdfDocument(
      fileItem.file,
      settings.text || 'CONFIDENTIAL',
      settings,
      fileItem.password,
      onProgress
    );

    const downloadName = fileItem.name.replace(/\.pdf$/i, '_watermarked.pdf');
    const url = URL.createObjectURL(watermarkedBlob);

    return {
      outputs: [
        {
          name: downloadName,
          blob: watermarkedBlob,
          url,
          size: watermarkedBlob.size,
          mimeType: 'application/pdf',
        },
      ],
      downloadName,
      stats: {
        originalSize: fileItem.size,
        newSize: watermarkedBlob.size,
      },
      summary: `Successfully stamped "${settings.text}" watermark across all PDF pages.`,
    };
  },

  faqs: [
    {
      question: 'Can I adjust the opacity of the watermark so text beneath remains readable?',
      answer: 'Yes! Use the opacity slider to set subtle background transparency.',
    },
    {
      question: 'Can I add tiled watermarks across the entire page grid?',
      answer: 'Yes, select "Tile Grid Pattern" under Position Style.',
    },
  ],

  seo: {
    title: 'Watermark PDF - Add Text Watermark to PDF Online Free',
    metaDescription:
      'Add custom text watermarks to PDF files online for free. Protect copyright with customizable text, transparency, colors, and positioning.',
    keywords: ['watermark pdf', 'add watermark to pdf', 'pdf text stamp', 'confidential pdf stamp'],
  },
};

const watermarkPdfTool = createPdfTool(watermarkPdfDef);
toolRegistry.register(watermarkPdfTool);

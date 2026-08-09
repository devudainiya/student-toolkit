import React from 'react';
import { PdfToolDefinition } from '../../../engine/pdf/types';
import { rotatePdfDocument } from '../../../engine/pdf/core/pdfLibHelpers';
import { createPdfTool } from '../../../engine/pdf/createPdfTool';
import { toolRegistry } from '../../../registry/ToolRegistry';

interface RotateSettings {
  globalAngle: number;
}

const SettingsComponent: React.FC<{
  settings: RotateSettings;
  onChange: (s: RotateSettings) => void;
}> = ({ settings, onChange }) => {
  return (
    <div className="space-y-3">
      <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Quick Global Document Rotation:</label>
      <div className="grid grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => onChange({ globalAngle: 90 })}
          className={`p-3 rounded-2xl border text-xs font-bold transition flex items-center justify-center gap-1.5 ${
            settings.globalAngle === 90
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400'
              : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
          }`}
        >
          <span>Rotate 90° Right</span>
        </button>

        <button
          type="button"
          onClick={() => onChange({ globalAngle: 180 })}
          className={`p-3 rounded-2xl border text-xs font-bold transition flex items-center justify-center gap-1.5 ${
            settings.globalAngle === 180
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400'
              : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
          }`}
        >
          <span>Rotate 180° Upside Down</span>
        </button>

        <button
          type="button"
          onClick={() => onChange({ globalAngle: 270 })}
          className={`p-3 rounded-2xl border text-xs font-bold transition flex items-center justify-center gap-1.5 ${
            settings.globalAngle === 270
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400'
              : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
          }`}
        >
          <span>Rotate 270° Left</span>
        </button>
      </div>
      <p className="text-[11px] text-slate-500">
        Tip: You can also click the rotate button on individual page thumbnails above to rotate specific pages.
      </p>
    </div>
  );
};

export const rotatePdfDef: PdfToolDefinition<RotateSettings> = {
  id: 'rotate-pdf',
  slug: 'rotate-pdf',
  name: 'Rotate PDF',
  shortDescription:
    'Rotate specific PDF pages or the entire document permanently in 90°, 180°, or 270° increments.',
  longDescription:
    'Rotate PDF allows you to fix misaligned or upside-down scanned PDF pages. Rotate individual pages or all pages at once and permanently save the newly rotated orientation.',
  category: 'pdf-tools',
  iconName: 'RotateCw',
  tags: ['rotate-pdf', 'turn-pdf', 'rotate-pdf-pages', 'orient-pdf'],
  estimatedTime: 'Instant',
  difficulty: 'Beginner',
  badges: ['Interactive Preview', '100% Client-Side'],

  acceptedFormats: ['.pdf'],
  maxFiles: 1,
  maxFileSizeMB: 100,

  allowPageRotation: true,

  defaultSettings: {
    globalAngle: 90,
  },

  settingsComponent: SettingsComponent,

  process: async (files, pages, settings, onProgress) => {
    const fileItem = files[0];

    // Build page-specific rotation map
    const pageRotations: Record<number, number> = {};
    pages.forEach((p) => {
      if (p.rotation > 0) {
        pageRotations[p.pageNumber] = p.rotation;
      }
    });

    const rotatedBlob = await rotatePdfDocument(
      fileItem.file,
      pageRotations,
      settings.globalAngle,
      fileItem.password,
      onProgress
    );

    const downloadName = fileItem.name.replace(/\.pdf$/i, '_rotated.pdf');
    const url = URL.createObjectURL(rotatedBlob);

    return {
      outputs: [
        {
          name: downloadName,
          blob: rotatedBlob,
          url,
          size: rotatedBlob.size,
          mimeType: 'application/pdf',
        },
      ],
      downloadName,
      stats: {
        originalSize: fileItem.size,
        newSize: rotatedBlob.size,
      },
      summary: `Successfully applied page rotations to ${fileItem.name}.`,
    };
  },

  faqs: [
    {
      question: 'Will rotating pages change my document layout or text?',
      answer:
        'No! Rotation simply changes the display orientation matrix. Your text and images remain fully editable and untouched.',
    },
    {
      question: 'Can I rotate just page 2 and page 5?',
      answer:
        'Yes! Click the rotate button on individual page thumbnails in our interactive page view to rotate specific pages.',
    },
  ],

  seo: {
    title: 'Rotate PDF - Rotate PDF Pages Online Free',
    metaDescription:
      'Rotate PDF pages permanently online for free. Rotate single pages or entire PDF files by 90, 180, or 270 degrees with instant download.',
    keywords: ['rotate pdf', 'rotate pdf pages', 'turn pdf pages', 'pdf rotator online'],
  },
};

const rotatePdfTool = createPdfTool(rotatePdfDef);
toolRegistry.register(rotatePdfTool);

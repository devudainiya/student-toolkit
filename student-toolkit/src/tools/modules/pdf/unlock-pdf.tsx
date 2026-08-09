import React from 'react';
import { PdfToolDefinition } from '../../../engine/pdf/types';
import { unlockPdfDocument } from '../../../engine/pdf/core/pdfLibHelpers';
import { createPdfTool } from '../../../engine/pdf/createPdfTool';
import { toolRegistry } from '../../../registry/ToolRegistry';

interface UnlockSettings {
  password: string;
}

const SettingsComponent: React.FC<{
  settings: UnlockSettings;
  onChange: (s: UnlockSettings) => void;
  files: any[];
}> = ({ settings, onChange, files }) => {
  return (
    <div className="space-y-3">
      <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Enter PDF Password to Unlock:</label>
      <input
        type="password"
        value={settings.password}
        onChange={(e) => onChange({ password: e.target.value })}
        placeholder="Enter document password"
        className="w-full px-4 py-2.5 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/40 dark:bg-amber-950/20 text-xs font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
      />
      <p className="text-[11px] text-slate-500">
        Providing the correct password removes the password lock permanently so you can open or print the file freely.
      </p>
    </div>
  );
};

export const unlockPdfDef: PdfToolDefinition<UnlockSettings> = {
  id: 'unlock-pdf',
  slug: 'unlock-pdf',
  name: 'Unlock PDF',
  shortDescription:
    'Remove password protection and security restrictions from encrypted PDF documents.',
  longDescription:
    'Unlock PDF removes password locks and editing/printing restrictions from password-protected PDF files. Provide your password once to generate a permanently unlocked version for easy viewing.',
  category: 'pdf-tools',
  iconName: 'Unlock',
  tags: ['unlock-pdf', 'remove-pdf-password', 'decrypt-pdf', 'pdf-password-remover'],
  estimatedTime: 'Instant',
  difficulty: 'Beginner',
  badges: ['Security Utility', '100% Client-Side'],

  acceptedFormats: ['.pdf'],
  maxFiles: 1,
  maxFileSizeMB: 100,

  defaultSettings: {
    password: '',
  },

  settingsComponent: SettingsComponent,

  process: async (files, pages, settings, onProgress) => {
    const fileItem = files[0];
    const passwordToUse = settings.password || fileItem.password || '';

    if (!passwordToUse) {
      throw new Error('Please enter the password to unlock this document.');
    }

    const unlockedBlob = await unlockPdfDocument(fileItem.file, passwordToUse, onProgress);

    const downloadName = fileItem.name.replace(/\.pdf$/i, '_unlocked.pdf');
    const url = URL.createObjectURL(unlockedBlob);

    return {
      outputs: [
        {
          name: downloadName,
          blob: unlockedBlob,
          url,
          size: unlockedBlob.size,
          mimeType: 'application/pdf',
        },
      ],
      downloadName,
      stats: {
        originalSize: fileItem.size,
        newSize: unlockedBlob.size,
      },
      summary: `Successfully unlocked and removed password security from ${fileItem.name}.`,
    };
  },

  faqs: [
    {
      question: 'Do I need to know the password to unlock the PDF?',
      answer: 'Yes, you must provide the password once to authenticate decryption.',
    },
    {
      question: 'Will unlocking a PDF allow me to print and edit it?',
      answer: 'Yes! Removing password protection restores full permissions to print, edit, and copy text.',
    },
  ],

  seo: {
    title: 'Unlock PDF - Remove Password Protection Online Free',
    metaDescription:
      'Unlock password protected PDF files online for free. Remove printing and editing restrictions with 100% private client-side decryption.',
    keywords: ['unlock pdf', 'remove pdf password', 'pdf password remover', 'decrypt pdf online'],
  },
};

const unlockPdfTool = createPdfTool(unlockPdfDef);
toolRegistry.register(unlockPdfTool);

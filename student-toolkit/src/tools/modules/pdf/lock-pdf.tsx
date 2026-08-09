import React from 'react';
import { PdfToolDefinition } from '../../../engine/pdf/types';
import { lockPdfDocument } from '../../../engine/pdf/core/pdfLibHelpers';
import { createPdfTool } from '../../../engine/pdf/createPdfTool';
import { toolRegistry } from '../../../registry/ToolRegistry';

interface LockSettings {
  userPassword: string;
  ownerPassword?: string;
}

const SettingsComponent: React.FC<{
  settings: LockSettings;
  onChange: (s: LockSettings) => void;
}> = ({ settings, onChange }) => {
  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Set Document Opening Password:</label>
        <input
          type="password"
          value={settings.userPassword}
          onChange={(e) => onChange({ ...settings, userPassword: e.target.value })}
          placeholder="Enter a strong password"
          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
          Owner / Master Password (Optional):
        </label>
        <input
          type="password"
          value={settings.ownerPassword || ''}
          onChange={(e) => onChange({ ...settings, ownerPassword: e.target.value })}
          placeholder="Optional permissions password"
          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );
};

export const lockPdfDef: PdfToolDefinition<LockSettings> = {
  id: 'lock-pdf',
  slug: 'lock-pdf',
  name: 'Lock PDF',
  shortDescription:
    'Protect your sensitive PDF documents with robust password encryption and access controls.',
  longDescription:
    'Lock PDF encrypts your confidential files with strong password security. Require password authentication to view, edit, or copy PDF contents.',
  category: 'pdf-tools',
  iconName: 'Lock',
  tags: ['lock-pdf', 'password-protect-pdf', 'encrypt-pdf', 'secure-pdf'],
  estimatedTime: 'Instant',
  difficulty: 'Beginner',
  badges: ['AES Encryption', '100% Client-Side'],

  acceptedFormats: ['.pdf'],
  maxFiles: 1,
  maxFileSizeMB: 100,

  defaultSettings: {
    userPassword: '',
    ownerPassword: '',
  },

  settingsComponent: SettingsComponent,

  process: async (files, pages, settings, onProgress) => {
    const fileItem = files[0];

    if (!settings.userPassword) {
      throw new Error('Please enter a password to protect this document.');
    }

    const lockedBlob = await lockPdfDocument(
      fileItem.file,
      settings.userPassword,
      settings.ownerPassword,
      onProgress
    );

    const downloadName = fileItem.name.replace(/\.pdf$/i, '_protected.pdf');
    const url = URL.createObjectURL(lockedBlob);

    return {
      outputs: [
        {
          name: downloadName,
          blob: lockedBlob,
          url,
          size: lockedBlob.size,
          mimeType: 'application/pdf',
        },
      ],
      downloadName,
      stats: {
        originalSize: fileItem.size,
        newSize: lockedBlob.size,
      },
      summary: `Successfully encrypted and password-protected ${fileItem.name}.`,
    };
  },

  faqs: [
    {
      question: 'How strong is the PDF encryption?',
      answer: 'Standard AES PDF encryption security is applied locally in your browser.',
    },
    {
      question: 'Is my password sent to any server?',
      answer: 'No, all password hashing and encryption happens 100% on your device.',
    },
  ],

  seo: {
    title: 'Lock PDF - Password Protect PDF Files Online Free',
    metaDescription:
      'Password protect PDF files online for free. Encrypt confidential PDF documents with custom passwords and access restrictions.',
    keywords: ['lock pdf', 'password protect pdf', 'encrypt pdf', 'secure pdf online'],
  },
};

const lockPdfTool = createPdfTool(lockPdfDef);
toolRegistry.register(lockPdfTool);

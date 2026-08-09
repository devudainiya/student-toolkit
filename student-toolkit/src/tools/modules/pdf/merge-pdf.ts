import { PdfToolDefinition } from '../../../engine/pdf/types';
import { mergePdfDocuments } from '../../../engine/pdf/core/pdfLibHelpers';
import { createPdfTool } from '../../../engine/pdf/createPdfTool';
import { toolRegistry } from '../../../registry/ToolRegistry';

export const mergePdfDef: PdfToolDefinition = {
  id: 'merge-pdf',
  slug: 'merge-pdf',
  name: 'Merge PDF',
  shortDescription:
    'Combine multiple PDF files or specific pages into one single document instantly in your browser without file uploads.',
  longDescription:
    'Merge PDF allows students, researchers, and professionals to combine multiple PDF files into a single organized document. Reorder individual pages or complete files with total privacy as all processing happens client-side.',
  category: 'pdf-tools',
  iconName: 'Combine',
  tags: ['merge-pdf', 'combine-pdf', 'join-pdf', 'pdf-binder', 'pdf-merger'],
  estimatedTime: 'Instant',
  difficulty: 'Beginner',
  badges: ['Most Popular', '100% Client-Side', 'No Size Limit'],

  acceptedFormats: ['.pdf'],
  maxFiles: 20,
  maxFileSizeMB: 100,
  allowMultiple: true,

  allowPageReorder: true,
  allowPageSelection: true,
  allowPageRotation: true,

  process: async (files, pages, settings, onProgress) => {
    const totalOriginalSize = files.reduce((acc, f) => acc + f.size, 0);

    const fileItems = files.map((f) => ({ file: f.file, password: f.password }));
    const selectedPages = pages.filter((p) => p.isSelected);

    const mergedBlob = await mergePdfDocuments(fileItems, selectedPages, onProgress);

    const downloadName = 'merged_document.pdf';
    const outputUrl = URL.createObjectURL(mergedBlob);

    return {
      outputs: [
        {
          name: downloadName,
          blob: mergedBlob,
          url: outputUrl,
          size: mergedBlob.size,
          mimeType: 'application/pdf',
        },
      ],
      downloadName,
      stats: {
        originalSize: totalOriginalSize,
        newSize: mergedBlob.size,
        fileCount: files.length,
        pagesProcessed: selectedPages.length || pages.length,
      },
      summary: `Successfully merged ${files.length} PDF files into a single document with ${selectedPages.length || pages.length} total pages.`,
    };
  },

  faqs: [
    {
      question: 'Is it safe to merge my private PDF documents here?',
      answer:
        'Yes! All PDF processing happens 100% locally in your browser using JavaScript. Your files are never uploaded to any server or cloud database.',
    },
    {
      question: 'How many PDF files can I combine at once?',
      answer:
        'You can merge up to 20 PDF files simultaneously and reorder individual pages as needed.',
    },
    {
      question: 'Can I reorder individual pages before merging?',
      answer:
        'Yes, our visual organizer allows you to reorder, rotate, or exclude specific pages before producing the merged PDF.',
    },
  ],

  seo: {
    title: 'Merge PDF - Combine PDF Files Online for Free',
    metaDescription:
      'Fast, free, and secure online PDF Merger. Combine multiple PDF documents into one single PDF file without size limits or server uploads.',
    keywords: [
      'merge pdf',
      'combine pdf',
      'pdf merger online',
      'join pdf files',
      'combine pdf pages',
    ],
  },

  howToSteps: [
    {
      step: 1,
      title: 'Upload PDFs',
      text: 'Select or drag and drop multiple PDF files into the upload box.',
    },
    {
      step: 2,
      title: 'Reorder Pages',
      text: 'Drag and drop page thumbnails to rearrange the document order.',
    },
    {
      step: 3,
      title: 'Merge & Download',
      text: 'Click Process Merge PDF and download your combined document instantly.',
    },
  ],
};

const mergePdfTool = createPdfTool(mergePdfDef);
toolRegistry.register(mergePdfTool);

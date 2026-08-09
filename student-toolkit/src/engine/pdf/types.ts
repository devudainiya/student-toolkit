import { ComponentType } from 'react';
import { CategoryId, ToolConfig } from '../../types';

export type PdfProcessStatus =
  | 'idle'
  | 'ready'
  | 'uploading'
  | 'validating'
  | 'previewing'
  | 'configuring'
  | 'processing'
  | 'completed'
  | 'error';

export interface PdfFileItem {
  id: string;
  file: File;
  name: string;
  size: number;
  type: string;
  status: 'pending' | 'uploading' | 'validating' | 'ready' | 'processing' | 'completed' | 'error';
  progress: number;
  errorMsg?: string;
  previewUrl?: string;
  pageCount?: number;
  rotation?: number; // global file rotation override
  password?: string;
  isEncrypted?: boolean;
}

export interface PdfPageItem {
  id: string;
  fileId: string;
  fileName: string;
  pageIndex: number; // 0-indexed
  pageNumber: number; // 1-indexed
  rotation: number; // 0, 90, 180, 270
  isSelected: boolean;
  previewUrl?: string;
  aspectRatio?: number;
}

export interface PdfProcessResult {
  outputs: Array<{
    name: string;
    blob: Blob;
    url: string;
    size: number;
    mimeType: string;
  }>;
  downloadName: string;
  stats?: {
    originalSize?: number;
    newSize?: number;
    savingsPercent?: number;
    pagesProcessed?: number;
    fileCount?: number;
  };
  summary?: string;
}

export interface PdfToolDefinition<TSettings = any> {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  longDescription?: string;
  category: CategoryId;
  iconName: string;
  tags: string[];
  estimatedTime?: string;
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
  badges?: string[];
  features?: string[];

  // File Upload Configuration
  acceptedFormats: string[]; // ['.pdf'], ['.jpg', '.jpeg', '.png', '.webp'], etc.
  maxFiles: number;
  maxFileSizeMB?: number; // default 50MB
  allowMultiple?: boolean;

  // Visual Workspace Features
  allowPageReorder?: boolean;
  allowPageSelection?: boolean;
  allowPageRotation?: boolean;

  // Default Tool Settings
  defaultSettings?: TSettings;

  // Custom Settings UI Component
  settingsComponent?: ComponentType<{
    settings: TSettings;
    onChange: (newSettings: TSettings) => void;
    files: PdfFileItem[];
    pages: PdfPageItem[];
  }>;

  // Core Processing Method
  process: (
    files: PdfFileItem[],
    pages: PdfPageItem[],
    settings: TSettings,
    onProgress: (percent: number, stepMsg: string) => void
  ) => Promise<PdfProcessResult>;

  // SEO & Knowledge Base
  faqs?: Array<{ question: string; answer: string }>;
  seo: {
    title: string;
    metaDescription: string;
    keywords: string[];
  };
  howToSteps?: Array<{ step: number; title: string; text: string }>;
}

import { PdfFileItem, PdfPageItem, PdfProcessResult, PdfProcessStatus, PdfToolDefinition } from '../types';
import { inspectPdfFile } from './pdfLibHelpers';

export interface PipelineState<TSettings = any> {
  status: PdfProcessStatus;
  files: PdfFileItem[];
  pages: PdfPageItem[];
  settings: TSettings;
  progressPercent: number;
  progressStepMessage: string;
  result: PdfProcessResult | null;
  errorMessage: string | null;
}

export class PdfPipelineRunner<TSettings = any> {
  private toolDef: PdfToolDefinition<TSettings>;

  constructor(toolDef: PdfToolDefinition<TSettings>) {
    this.toolDef = toolDef;
  }

  /**
   * Validates uploaded files against tool definition constraints
   */
  public async validateAndPrepareFiles(
    inputFiles: File[],
    existingFiles: PdfFileItem[] = []
  ): Promise<{ validFiles: PdfFileItem[]; pages: PdfPageItem[]; errors: string[] }> {
    const errors: string[] = [];
    const newFiles: PdfFileItem[] = [];
    const newPages: PdfPageItem[] = [];

    const totalCount = existingFiles.length + inputFiles.length;
    if (totalCount > this.toolDef.maxFiles) {
      errors.push(
        `Maximum allowed files for ${this.toolDef.name} is ${this.toolDef.maxFiles}. You selected ${totalCount} files.`
      );
    }

    const maxSizeBytes = (this.toolDef.maxFileSizeMB || 50) * 1024 * 1024;

    for (const file of inputFiles) {
      if (file.size > maxSizeBytes) {
        errors.push(`File "${file.name}" exceeds maximum allowed size of ${this.toolDef.maxFileSizeMB || 50}MB.`);
        continue;
      }

      // Format checking
      const ext = '.' + file.name.split('.').pop()?.toLowerCase();
      const isAccepted = this.toolDef.acceptedFormats.some((fmt) => fmt.toLowerCase() === ext || fmt === '*');
      if (!isAccepted) {
        errors.push(`File "${file.name}" format (${ext}) is not supported. Supported: ${this.toolDef.acceptedFormats.join(', ')}`);
        continue;
      }

      const fileId = `${file.name}-${file.size}-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
      let pageCount = 1;
      let isEncrypted = false;

      if (file.type.includes('pdf') || ext === '.pdf') {
        try {
          const meta = await inspectPdfFile(file);
          pageCount = meta.pageCount;
          isEncrypted = meta.isEncrypted;
        } catch (e: any) {
          errors.push(`File "${file.name}" is corrupted or unreadable.`);
          continue;
        }
      }

      const fileItem: PdfFileItem = {
        id: fileId,
        file,
        name: file.name,
        size: file.size,
        type: file.type || 'application/pdf',
        status: 'ready',
        progress: 100,
        pageCount,
        isEncrypted,
        rotation: 0,
      };

      newFiles.push(fileItem);

      // Create page preview items
      for (let p = 0; p < pageCount; p++) {
        newPages.push({
          id: `${fileId}-p${p + 1}`,
          fileId,
          fileName: file.name,
          pageIndex: p,
          pageNumber: p + 1,
          rotation: 0,
          isSelected: true,
        });
      }
    }

    const mergedFiles = [...existingFiles, ...newFiles].slice(0, this.toolDef.maxFiles);
    return { validFiles: mergedFiles, pages: newPages, errors };
  }

  /**
   * Executes the complete processing pipeline
   */
  public async executePipeline(
    files: PdfFileItem[],
    pages: PdfPageItem[],
    settings: TSettings,
    onProgress: (percent: number, msg: string) => void
  ): Promise<PdfProcessResult> {
    if (files.length === 0) {
      throw new Error('Please upload at least one valid file to process.');
    }

    onProgress(5, 'Validating queue state...');
    
    // Check if files are encrypted without password
    const lockedFile = files.find((f) => f.isEncrypted && !f.password);
    if (lockedFile && this.toolDef.id !== 'unlock-pdf') {
      throw new Error(`File "${lockedFile.name}" is password protected. Please unlock it or provide password.`);
    }

    onProgress(15, 'Initiating processing engine...');
    const result = await this.toolDef.process(files, pages, settings, onProgress);
    
    onProgress(100, 'Processing complete!');
    return result;
  }
}

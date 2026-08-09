export type SupportedImageFormat = 'png' | 'jpg' | 'jpeg' | 'webp' | 'svg' | 'gif' | 'avif' | 'heic';

export interface ImageResizeOptions {
  enabled: boolean;
  width?: number;
  height?: number;
  maintainAspectRatio: boolean;
  scalePercent?: number;
  preset?: 'custom' | '1080p' | '4k' | 'instagram-sq' | 'instagram-story' | 'twitter-header' | 'linkedin-banner';
}

export interface ImageCropOptions {
  enabled: boolean;
  x: number; // percentage 0-100 or px
  y: number;
  width: number;
  height: number;
  aspectRatioPreset?: 'free' | '1:1' | '16:9' | '4:3' | '9:16' | '3:2';
}

export interface ImageCompressionOptions {
  enabled: boolean;
  quality: number; // 0.1 to 1.0 (or 1-100%)
  mode: 'lossy' | 'lossless';
  targetMaxKb?: number;
}

export interface ImageRotateOptions {
  enabled: boolean;
  angle: number; // 0, 90, 180, 270 or arbitrary
  flipH: boolean;
  flipV: boolean;
}

export interface ImageConvertOptions {
  enabled: boolean;
  targetFormat: SupportedImageFormat;
}

export interface ImageWatermarkOptions {
  enabled: boolean;
  text?: string;
  imageUrl?: string;
  opacity: number; // 0.1 to 1.0
  position: 'center' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'tile';
  fontSize: number;
  color: string;
}

export interface ImageBlurOptions {
  enabled: boolean;
  radius: number; // 0 to 50px
}

export interface ImageBgRemovalOptions {
  enabled: boolean;
  tolerance: number; // 0 to 100
  colorKey?: string; // hex string e.g. '#ffffff' or auto-detect
}

export interface ImageMetadataRemovalOptions {
  enabled: boolean;
}

export interface ImageProcessingPipelineConfig {
  resize?: ImageResizeOptions;
  crop?: ImageCropOptions;
  compression?: ImageCompressionOptions;
  rotate?: ImageRotateOptions;
  convert?: ImageConvertOptions;
  watermark?: ImageWatermarkOptions;
  blur?: ImageBlurOptions;
  bgRemoval?: ImageBgRemovalOptions;
  metadataRemoval?: ImageMetadataRemovalOptions;
}

export interface ProcessedImageResult {
  blob: Blob;
  url: string;
  fileName: string;
  size: number; // bytes
  width: number;
  height: number;
  format: string;
  mimeType: string;
}

export interface ImageMetadataInfo {
  fileName: string;
  fileSize: number; // bytes
  mimeType: string;
  width: number;
  height: number;
  aspectRatio: string;
  colorSpace?: string;
  exifTags?: Record<string, string>;
  hasAlphaChannel: boolean;
}

export interface BatchProcessingItem {
  id: string;
  file: File;
  previewUrl: string;
  fileName: string;
  originalSize: number;
  width: number;
  height: number;
  format: string;
  status: 'idle' | 'processing' | 'done' | 'error';
  result?: ProcessedImageResult;
  error?: string;
}

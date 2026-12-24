import {
  ImageProcessingPipelineConfig,
  ProcessedImageResult,
  ImageMetadataInfo,
  BatchProcessingItem,
  SupportedImageFormat,
} from './types';

export class ReusableImageEngine {
  /**
   * Loads an image file or URL into an HTMLImageElement and computes its metadata
   */
  public async loadImage(
    source: File | Blob | string
  ): Promise<{ img: HTMLImageElement; metadata: ImageMetadataInfo }> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';

      let srcUrl: string;
      let fileName = 'image';
      let fileSize = 0;
      let mimeType = 'image/png';

      if (typeof source === 'string') {
        srcUrl = source;
      } else {
        srcUrl = URL.createObjectURL(source);
        if (source instanceof File) {
          fileName = source.name;
          fileSize = source.size;
          mimeType = source.type || 'image/png';
        } else {
          fileSize = source.size;
          mimeType = source.type || 'image/png';
        }
      }

      img.onload = () => {
        const width = img.naturalWidth || img.width;
        const height = img.naturalHeight || img.height;
        const gcdVal = this.gcd(width, height);
        const aspectRatio = `${width / gcdVal}:${height / gcdVal}`;

        // Create temporary canvas to inspect alpha channel
        const canvas = document.createElement('canvas');
        canvas.width = Math.min(width, 100);
        canvas.height = Math.min(height, 100);
        const ctx = canvas.getContext('2d');
        let hasAlphaChannel = false;

        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          try {
            const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            for (let i = 3; i < imgData.data.length; i += 4) {
              if (imgData.data[i] < 255) {
                hasAlphaChannel = true;
                break;
              }
            }
          } catch {
            // cross-origin restriction safeguard
          }
        }

        const metadata: ImageMetadataInfo = {
          fileName,
          fileSize,
          mimeType,
          width,
          height,
          aspectRatio,
          colorSpace: 'sRGB',
          hasAlphaChannel,
          exifTags: {
            'Dimensions': `${width} x ${height} px`,
            'Format': mimeType.replace('image/', '').toUpperCase(),
            'Color Depth': '24-bit / 32-bit RGBA',
            'Aspect Ratio': aspectRatio,
            'File Size': this.formatBytes(fileSize),
            'Camera/Device': 'Standard Digital Image',
          },
        };

        resolve({ img, metadata });
      };

      img.onerror = (err) => {
        reject(new Error(`Failed to decode image file. Please verify the format. (${err})`));
      };

      img.src = srcUrl;
    });
  }

  /**
   * Main image processing pipeline using Canvas 2D
   */
  public async processImage(
    file: File,
    pipeline: ImageProcessingPipelineConfig
  ): Promise<ProcessedImageResult> {
    const { img } = await this.loadImage(file);

    let srcWidth = img.naturalWidth || img.width;
    let srcHeight = img.naturalHeight || img.height;

    // 1. Calculate Cropping Bounds
    let cropX = 0;
    let cropY = 0;
    let cropW = srcWidth;
    let cropH = srcHeight;

    if (pipeline.crop?.enabled) {
      cropX = Math.round((pipeline.crop.x / 100) * srcWidth);
      cropY = Math.round((pipeline.crop.y / 100) * srcHeight);
      cropW = Math.round((pipeline.crop.width / 100) * srcWidth);
      cropH = Math.round((pipeline.crop.height / 100) * srcHeight);

      cropX = Math.max(0, Math.min(cropX, srcWidth - 1));
      cropY = Math.max(0, Math.min(cropY, srcHeight - 1));
      cropW = Math.max(1, Math.min(cropW, srcWidth - cropX));
      cropH = Math.max(1, Math.min(cropH, srcHeight - cropY));
    }

    // 2. Calculate Resized Dimensions
    let destW = cropW;
    let destH = cropH;

    if (pipeline.resize?.enabled) {
      if (pipeline.resize.scalePercent) {
        const factor = pipeline.resize.scalePercent / 100;
        destW = Math.round(cropW * factor);
        destH = Math.round(cropH * factor);
      } else if (pipeline.resize.width && pipeline.resize.height) {
        if (pipeline.resize.maintainAspectRatio) {
          const ratio = Math.min(
            pipeline.resize.width / cropW,
            pipeline.resize.height / cropH
          );
          destW = Math.round(cropW * ratio);
          destH = Math.round(cropH * ratio);
        } else {
          destW = pipeline.resize.width;
          destH = pipeline.resize.height;
        }
      } else if (pipeline.resize.width) {
        destW = pipeline.resize.width;
        destH = pipeline.resize.maintainAspectRatio
          ? Math.round((cropH / cropW) * destW)
          : cropH;
      } else if (pipeline.resize.height) {
        destH = pipeline.resize.height;
        destW = pipeline.resize.maintainAspectRatio
          ? Math.round((cropW / cropH) * destH)
          : cropW;
      }
    }

    destW = Math.max(1, destW);
    destH = Math.max(1, destH);

    // 3. Handle Rotation & Canvas Sizing
    const angle = pipeline.rotate?.enabled ? (pipeline.rotate.angle % 360 + 360) % 360 : 0;
    const is90or270 = angle === 90 || angle === 270;

    const canvas = document.createElement('canvas');
    canvas.width = is90or270 ? destH : destW;
    canvas.height = is90or270 ? destW : destH;

    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable.');

    // High quality scaling settings
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Apply Blur Filter if specified
    if (pipeline.blur?.enabled && pipeline.blur.radius > 0) {
      ctx.filter = `blur(${pipeline.blur.radius}px)`;
    }

    // Transform Matrix for Rotation & Flipping
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);

    if (angle !== 0) {
      ctx.rotate((angle * Math.PI) / 180);
    }

    const scaleX = pipeline.rotate?.flipH ? -1 : 1;
    const scaleY = pipeline.rotate?.flipV ? -1 : 1;
    ctx.scale(scaleX, scaleY);

    // Draw Source Image onto Canvas
    ctx.drawImage(
      img,
      cropX, cropY, cropW, cropH,
      -destW / 2, -destH / 2, destW, destH
    );
    ctx.restore();

    // Reset Filter
    ctx.filter = 'none';

    // 4. Background Removal (Color Key / Thresholding)
    if (pipeline.bgRemoval?.enabled) {
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;
      const tol = (pipeline.bgRemoval.tolerance || 20) * 2.55;

      // Default color key: top-left corner pixel color if not specified
      let keyR = data[0];
      let keyG = data[1];
      let keyB = data[2];

      if (pipeline.bgRemoval.colorKey) {
        const hex = pipeline.bgRemoval.colorKey.replace('#', '');
        if (hex.length === 6) {
          keyR = parseInt(hex.substring(0, 2), 16);
          keyG = parseInt(hex.substring(2, 4), 16);
          keyB = parseInt(hex.substring(4, 6), 16);
        }
      }

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        const dist = Math.sqrt(
          Math.pow(r - keyR, 2) + Math.pow(g - keyG, 2) + Math.pow(b - keyB, 2)
        );

        if (dist <= tol) {
          data[i + 3] = 0; // Transparent
        }
      }

      ctx.putImageData(imgData, 0, 0);
    }

    // 5. Watermark Application
    if (pipeline.watermark?.enabled && (pipeline.watermark.text || pipeline.watermark.imageUrl)) {
      ctx.save();
      ctx.globalAlpha = pipeline.watermark.opacity || 0.5;

      if (pipeline.watermark.text) {
        const fontSize = pipeline.watermark.fontSize || Math.round(canvas.height * 0.05);
        ctx.font = `bold ${fontSize}px sans-serif`;
        ctx.fillStyle = pipeline.watermark.color || '#ffffff';
        ctx.textBaseline = 'middle';

        const metrics = ctx.measureText(pipeline.watermark.text);
        const textW = metrics.width;
        const textH = fontSize;

        const pos = pipeline.watermark.position || 'bottom-right';
        let wx = canvas.width / 2 - textW / 2;
        let wy = canvas.height / 2;

        const pad = Math.round(canvas.width * 0.03);

        if (pos === 'top-left') {
          wx = pad;
          wy = pad + textH / 2;
        } else if (pos === 'top-right') {
          wx = canvas.width - textW - pad;
          wy = pad + textH / 2;
        } else if (pos === 'bottom-left') {
          wx = pad;
          wy = canvas.height - pad - textH / 2;
        } else if (pos === 'bottom-right') {
          wx = canvas.width - textW - pad;
          wy = canvas.height - pad - textH / 2;
        }

        // Drop shadow for legibility
        ctx.shadowColor = 'rgba(0,0,0,0.7)';
        ctx.shadowBlur = 6;
        ctx.fillText(pipeline.watermark.text, wx, wy);
      }

      ctx.restore();
    }

    // 6. Metadata Removal (EXIF Strip)
    // Redrawing onto Canvas automatically discards EXIF header blocks unless explicitly re-attached.

    // 7. Output Format & Quality Encoding
    let outputFormat: SupportedImageFormat = 'png';
    if (pipeline.convert?.enabled) {
      outputFormat = pipeline.convert.targetFormat;
    } else {
      // Retain original format or default to png
      const ext = file.name.split('.').pop()?.toLowerCase() || 'png';
      if (['jpg', 'jpeg', 'webp', 'svg', 'gif', 'avif', 'png'].includes(ext)) {
        outputFormat = ext as SupportedImageFormat;
      }
    }

    let mimeType = 'image/png';
    switch (outputFormat) {
      case 'jpg':
      case 'jpeg':
        mimeType = 'image/jpeg';
        break;
      case 'webp':
        mimeType = 'image/webp';
        break;
      case 'avif':
        mimeType = 'image/avif';
        break;
      case 'svg':
        mimeType = 'image/svg+xml';
        break;
      default:
        mimeType = 'image/png';
    }

    const quality = pipeline.compression?.enabled
      ? Math.max(0.05, Math.min(1.0, pipeline.compression.quality))
      : 0.92;

    let blob: Blob;

    if (outputFormat === 'svg') {
      // Vector wrapper for Canvas
      const dataUrl = canvas.toDataURL('image/png');
      const svgStr = `<svg xmlns="http://www.w3.org/2000/svg" width="${canvas.width}" height="${canvas.height}" viewBox="0 0 ${canvas.width} ${canvas.height}">
  <image href="${dataUrl}" x="0" y="0" width="${canvas.width}" height="${canvas.height}"/>
</svg>`;
      blob = new Blob([svgStr], { type: 'image/svg+xml' });
    } else {
      blob = await new Promise<Blob>((resolve) => {
        canvas.toBlob(
          (b) => {
            if (b) resolve(b);
            else resolve(this.fallbackBase64ToBlob(canvas.toDataURL(mimeType, quality)));
          },
          mimeType,
          quality
        );
      });
    }

    // Generate output filename
    const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
    const finalFileName = `${baseName}_processed.${outputFormat === 'jpeg' ? 'jpg' : outputFormat}`;
    const url = URL.createObjectURL(blob);

    return {
      blob,
      url,
      fileName: finalFileName,
      size: blob.size,
      width: canvas.width,
      height: canvas.height,
      format: outputFormat,
      mimeType,
    };
  }

  /**
   * Process multiple files in batch mode
   */
  public async processBatch(
    files: File[],
    pipeline: ImageProcessingPipelineConfig,
    onItemUpdate?: (item: BatchProcessingItem) => void
  ): Promise<BatchProcessingItem[]> {
    const items: BatchProcessingItem[] = files.map((file, idx) => ({
      id: `item-${idx}-${Date.now()}`,
      file,
      previewUrl: URL.createObjectURL(file),
      fileName: file.name,
      originalSize: file.size,
      width: 0,
      height: 0,
      format: file.name.split('.').pop() || 'png',
      status: 'idle',
    }));

    for (const item of items) {
      item.status = 'processing';
      if (onItemUpdate) onItemUpdate({ ...item });

      try {
        const result = await this.processImage(item.file, pipeline);
        item.status = 'done';
        item.result = result;
        item.width = result.width;
        item.height = result.height;
      } catch (err: unknown) {
        item.status = 'error';
        item.error = err instanceof Error ? err.message : 'Processing error';
      }

      if (onItemUpdate) onItemUpdate({ ...item });
    }

    return items;
  }

  /**
   * Package all batch outputs into a single downloadable ZIP archive
   */
  public async createZipFromResults(results: ProcessedImageResult[]): Promise<Blob> {
    const JSZip = (await import('jszip')).default;
    const zip = new JSZip();
    results.forEach((res, index) => {
      const name = res.fileName || `image_${index + 1}.${res.format}`;
      zip.file(name, res.blob);
    });

    return await zip.generateAsync({ type: 'blob' });
  }

  /**
   * Helper: Format byte counts into human readable strings
   */
  public formatBytes(bytes: number, decimals = 2): string {
    if (!bytes || bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  }

  private gcd(a: number, b: number): number {
    return b === 0 ? a : this.gcd(b, a % b);
  }

  private fallbackBase64ToBlob(dataUrl: string): Blob {
    const arr = dataUrl.split(',');
    const mimeMatch = arr[0].match(/:(.*?);/);
    const mime = mimeMatch ? mimeMatch[1] : 'image/png';
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
  }
}

export const reusableImageEngine = new ReusableImageEngine();

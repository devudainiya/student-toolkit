import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalImageTool } from '../../../components/image/UniversalImageTool';

const ImageCompressorPage: React.FC = () => {
  const tool = toolRegistry.getTool('image-compressor')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalImageTool toolMode="compressor" />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: 'image-compressor',
    slug: 'image-compressor',
    name: 'Online Image Compressor',
    shortDescription: 'Compress PNG, JPG, WEBP, and AVIF images with zero quality loss or custom compression sliders.',
    longDescription:
      'Engineered with pure client-side HTML5 Canvas technology, our universal image compressor reduces file sizes by up to 90% without uploading your files to any external server. Features lossy and lossless algorithms with real-time file size preview.',
    category: 'image-tools',
    iconName: 'Image',
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: ['Batch Support', '100% Private', 'No Limits'],
    isPopular: true,
    isTrending: true,
    estimatedTime: 'Instant',
    features: [
      'Smart lossy and lossless compression modes',
      'Real-time estimated output file size preview',
      'Supports batch compression and ZIP export',
      '100% client-side execution in your browser',
      'Works with PNG, JPG, WEBP, AVIF, and GIF',
    ],
    tags: ['compress image', 'shrink image size', 'reduce photo size', 'image optimizer'],
    seo: {
      title: 'Free Image Compressor Online - Shrink PNG, JPG, WEBP',
      metaDescription: 'Compress PNG, JPG, WEBP, and AVIF images online for free. 100% private browser processing with real-time compression preview.',
      keywords: ['image compressor', 'compress png', 'compress jpg', 'reduce image size', 'photo compressor'],
      faqItems: [
        {
          question: 'Are my images uploaded to a server?',
          answer: 'No. All image processing takes place directly in your web browser using HTML5 Canvas engine. Your private photos never leave your device.',
        },
        {
          question: 'Can I compress multiple images at once?',
          answer: 'Yes! You can drag and drop up to 20 images simultaneously and download them all packaged into a single ZIP file.',
        },
      ],
    },
  },
  {},
  ImageCompressorPage
);

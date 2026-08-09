import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalImageTool } from '../../../components/image/UniversalImageTool';

const JpgToPngPage: React.FC = () => {
  const tool = toolRegistry.getTool('jpg-to-png')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalImageTool toolMode="jpg-to-png" defaultFormat="png" />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: 'jpg-to-png',
    slug: 'jpg-to-png',
    name: 'JPG to PNG Converter',
    shortDescription: 'Convert JPG photos to lossless PNG format for editing and graphics work.',
    longDescription:
      'Convert compressed JPEG photos into high-quality PNG format to enable alpha transparency support and prevent generational quality degradation when editing.',
    category: 'image-tools',
    iconName: 'RefreshCw',
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: ['Lossless PNG'],
    estimatedTime: 'Instant',
    features: [
      'High fidelity JPG to PNG conversion',
      'Lossless image output quality',
      'Batch processing and ZIP download',
      '100% private browser-based processing',
    ],
    tags: ['jpg to png', 'convert jpg to png', 'jpeg to png'],
    seo: {
      title: 'JPG to PNG Converter - Free Online Photo Converter',
      metaDescription: 'Convert JPG and JPEG photos to PNG format for free online with zero quality loss.',
      keywords: ['jpg to png', 'convert jpg to png', 'jpeg to png converter'],
      faqItems: [
        {
          question: 'Does converting JPG to PNG improve photo quality?',
          answer: 'Converting to PNG stops further compression artifacts during future edits and saves, maintaining lossless quality.',
        },
      ],
    },
  },
  {},
  JpgToPngPage
);

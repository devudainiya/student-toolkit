import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalImageTool } from '../../../components/image/UniversalImageTool';

const RotateImagePage: React.FC = () => {
  const tool = toolRegistry.getTool('rotate-image')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalImageTool toolMode="rotate" />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: 'rotate-image',
    slug: 'rotate-image',
    name: 'Rotate & Flip Image Tool',
    shortDescription: 'Rotate images clockwise/counter-clockwise or flip horizontally and vertically.',
    longDescription:
      'Fix sideways phone camera photos or create mirror reflection effects with our instant rotation and flip engine.',
    category: 'image-tools',
    iconName: 'RotateCw',
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: ['Instant Fix'],
    estimatedTime: 'Instant',
    features: [
      '90°, 180°, and 270° orientation rotation',
      'Horizontal and vertical mirror flip',
      'Batch rotation support',
      '100% private browser processing',
    ],
    tags: ['rotate image', 'flip photo', 'mirror image', 'turn photo sideways'],
    seo: {
      title: 'Rotate Image Online - Rotate & Flip Photos Free',
      metaDescription: 'Rotate images 90 degrees or flip horizontally/vertically online with zero quality degradation.',
      keywords: ['rotate image', 'flip image', 'rotate photo', 'mirror photo'],
      faqItems: [
        {
          question: 'Does rotating reduce my photo resolution?',
          answer: 'No! The image pixels are transformed losslessly on canvas at full natural resolution.',
        },
      ],
    },
  },
  {},
  RotateImagePage
);

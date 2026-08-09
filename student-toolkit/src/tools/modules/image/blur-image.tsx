import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalImageTool } from '../../../components/image/UniversalImageTool';

const BlurImagePage: React.FC = () => {
  const tool = toolRegistry.getTool('blur-image')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalImageTool toolMode="blur" />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: 'blur-image',
    slug: 'blur-image',
    name: 'Gaussian Image Blur Tool',
    shortDescription: 'Apply smooth Gaussian blur effects or obfuscate sensitive background information.',
    longDescription:
      'Smoothly blur background details, conceal sensitive text, or generate artistic bokeh background effects for graphic design.',
    category: 'image-tools',
    iconName: 'Sparkles',
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: ['Privacy Guard'],
    estimatedTime: 'Instant',
    features: [
      'Adjustable Gaussian blur radius slider',
      'Real-time side-by-side canvas preview',
      'Lossless canvas filter rendering',
      'Export to PNG, JPG, or WEBP',
    ],
    tags: ['blur image', 'blur photo background', 'gaussian blur online'],
    seo: {
      title: 'Blur Image Online - Smooth Gaussian Blur Tool',
      metaDescription: 'Blur photo backgrounds and protect private information online for free.',
      keywords: ['blur image', 'blur photo', 'gaussian blur tool', 'blur background'],
      faqItems: [
        {
          question: 'Can I control the intensity of the blur?',
          answer: 'Yes! Use the blur radius slider to adjust intensity from a soft focus (1px) to total obfuscation (30px+).',
        },
      ],
    },
  },
  {},
  BlurImagePage
);

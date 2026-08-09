import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalImageTool } from '../../../components/image/UniversalImageTool';

const ImageResizerPage: React.FC = () => {
  const tool = toolRegistry.getTool('image-resizer')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalImageTool toolMode="resizer" />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: 'image-resizer',
    slug: 'image-resizer',
    name: 'Image Resizer & Dimension Converter',
    shortDescription: 'Resize image dimensions in pixels or percentage with aspect ratio lock and social media presets.',
    longDescription:
      'Easily adjust image width and height for website headers, passport photos, or social media posts (Instagram, Twitter, LinkedIn, 1080p, 4K). Maintain exact aspect ratio with high-quality bi-cubic smoothing.',
    category: 'image-tools',
    iconName: 'Maximize2',
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: ['Social Presets', 'Aspect Lock'],
    isPopular: true,
    estimatedTime: 'Instant',
    features: [
      'Exact pixel dimension or percentage scale resize',
      'Aspect ratio lock and unlock toggles',
      'Pre-configured social media presets (Instagram, Twitter, LinkedIn, 1080p, 4K)',
      'High-fidelity canvas interpolation',
      'Batch resize multiple images at once',
    ],
    tags: ['image resizer', 'resize photo', 'social media image size', 'change image dimensions'],
    seo: {
      title: 'Free Image Resizer - Resize JPG, PNG, WEBP Online',
      metaDescription: 'Resize images by pixel dimensions or percentage with aspect ratio locking and social media presets.',
      keywords: ['image resizer', 'resize image', 'photo resizer', 'change photo size', '1080p image converter'],
      faqItems: [
        {
          question: 'How do I maintain the original image proportions?',
          answer: 'Keep the aspect ratio lock icon toggled ON. Changing either width or height will automatically compute the proportional dimension.',
        },
      ],
    },
  },
  {},
  ImageResizerPage
);

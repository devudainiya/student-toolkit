import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalImageTool } from '../../../components/image/UniversalImageTool';

const PngToJpgPage: React.FC = () => {
  const tool = toolRegistry.getTool('png-to-jpg')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalImageTool toolMode="png-to-jpg" defaultFormat="jpg" />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: 'png-to-jpg',
    slug: 'png-to-jpg',
    name: 'PNG to JPG Converter',
    shortDescription: 'Convert PNG images to lightweight JPG format with adjustable quality settings.',
    longDescription:
      'Transform heavy PNG graphics and screenshots into optimized JPG format instantly. Perfect for reducing web page loading times and attachment sizes.',
    category: 'image-tools',
    iconName: 'RefreshCw',
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: ['Instant Convert'],
    estimatedTime: 'Instant',
    features: [
      'Fast client-side PNG to JPG conversion',
      'Configurable quality compression output',
      'Batch conversion with ZIP export',
      'Automatic white background fill for transparent PNGs',
    ],
    tags: ['png to jpg', 'convert png to jpg', 'png converter'],
    seo: {
      title: 'PNG to JPG Converter - Free Online Image Conversion',
      metaDescription: 'Convert PNG images to JPG format for free. Fast, private, browser-based conversion with batch export.',
      keywords: ['png to jpg', 'convert png to jpg', 'png to jpeg', 'png converter'],
      faqItems: [
        {
          question: 'What happens to PNG transparency when converting to JPG?',
          answer: 'Because JPG does not support alpha transparency, transparent areas are smoothly filled with a crisp solid white background.',
        },
      ],
    },
  },
  {},
  PngToJpgPage
);

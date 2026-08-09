import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalImageTool } from '../../../components/image/UniversalImageTool';

const WebpConverterPage: React.FC = () => {
  const tool = toolRegistry.getTool('webp-converter')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalImageTool toolMode="webp-converter" defaultFormat="webp" />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: 'webp-converter',
    slug: 'webp-converter',
    name: 'WEBP Image Converter',
    shortDescription: 'Convert PNG, JPG, or SVG to modern WEBP format or convert WEBP to JPG/PNG.',
    longDescription:
      'WEBP is Google modern image format designed for superior compression on web applications. Convert your assets to WEBP to boost Google PageSpeed performance scores.',
    category: 'image-tools',
    iconName: 'FileType',
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: ['Web Speed Boost'],
    estimatedTime: 'Instant',
    features: [
      'Two-way WEBP conversion (to WEBP / from WEBP)',
      'Drastically smaller web file sizes',
      'Supports transparency and quality sliders',
      'Batch conversion support',
    ],
    tags: ['webp converter', 'convert to webp', 'webp to jpg', 'webp to png'],
    seo: {
      title: 'WEBP Converter - Convert PNG, JPG to WEBP Online',
      metaDescription: 'Convert PNG and JPG images to modern WEBP format to speed up web pages and improve SEO scores.',
      keywords: ['webp converter', 'convert to webp', 'png to webp', 'jpg to webp', 'webp to jpg'],
      faqItems: [
        {
          question: 'Why should I convert my images to WEBP?',
          answer: 'WEBP images are 25-35% smaller than comparable JPG and PNG files while retaining identical visual fidelity.',
        },
      ],
    },
  },
  {},
  WebpConverterPage
);

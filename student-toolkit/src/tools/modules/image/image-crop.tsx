import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalImageTool } from '../../../components/image/UniversalImageTool';

const ImageCropPage: React.FC = () => {
  const tool = toolRegistry.getTool('image-crop')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalImageTool toolMode="crop" />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: 'image-crop',
    slug: 'image-crop',
    name: 'Online Image Cropper',
    shortDescription: 'Crop photos to specific aspect ratios (1:1, 16:9, 4:3, 9:16) or custom coordinates.',
    longDescription:
      'Trim unwanted borders and highlight key visual areas with our interactive crop tool. Features preset ratios for profile photos, stories, and wallpapers.',
    category: 'image-tools',
    iconName: 'Crop',
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: ['Preset Ratios'],
    estimatedTime: 'Instant',
    features: [
      'Interactive ratio crop (1:1, 16:9, 4:3, 9:16, 3:2)',
      'Custom boundary sliders and live canvas preview',
      'Lossless crop export',
      'Works with all standard image formats',
    ],
    tags: ['crop image', 'photo cropper', 'trim image', 'crop photo online'],
    seo: {
      title: 'Free Online Image Crop Tool - Crop Photos Easily',
      metaDescription: 'Crop JPG, PNG, and WEBP photos online. Choose from preset aspect ratios or custom cropping.',
      keywords: ['crop image', 'crop photo', 'image cropper', 'photo cropper online'],
      faqItems: [
        {
          question: 'Can I crop images for Instagram and YouTube?',
          answer: 'Yes! Select 1:1 for Instagram posts, 9:16 for Reels/Stories, or 16:9 for YouTube thumbnails.',
        },
      ],
    },
  },
  {},
  ImageCropPage
);

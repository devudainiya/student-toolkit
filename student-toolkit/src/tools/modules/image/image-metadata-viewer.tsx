import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalImageTool } from '../../../components/image/UniversalImageTool';

const ImageMetadataViewerPage: React.FC = () => {
  const tool = toolRegistry.getTool('image-metadata-viewer')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalImageTool toolMode="metadata" />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: 'image-metadata-viewer',
    slug: 'image-metadata-viewer',
    name: 'EXIF Metadata Viewer & Cleaner',
    shortDescription: 'Inspect hidden photo EXIF metadata (camera, GPS, resolution) and strip private tags with one click.',
    longDescription:
      'Digital photos contain embedded EXIF metadata revealing your GPS location, camera model, and capture date. View all embedded attributes and strip them clean before sharing photos online.',
    category: 'image-tools',
    iconName: 'Info',
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: ['Privacy Shield'],
    estimatedTime: 'Instant',
    features: [
      'View embedded dimensions, MIME type, color profile, and EXIF tags',
      'One-click EXIF & GPS location metadata removal',
      'Ensures private photo sharing on social media and forums',
      '100% browser-based privacy guarantee',
    ],
    tags: ['exif viewer', 'view photo metadata', 'remove exif data', 'strip photo location'],
    seo: {
      title: 'EXIF Metadata Viewer & Stripper - Protect Photo Privacy',
      metaDescription: 'Inspect hidden EXIF metadata in photos and strip sensitive GPS location data before sharing online.',
      keywords: ['exif viewer', 'remove metadata from image', 'clean photo exif', 'strip gps from photo'],
      faqItems: [
        {
          question: 'Why should I strip EXIF metadata from photos?',
          answer: 'EXIF data can expose exact home location coordinates and camera serial numbers when uploaded to public sites.',
        },
      ],
    },
  },
  {},
  ImageMetadataViewerPage
);

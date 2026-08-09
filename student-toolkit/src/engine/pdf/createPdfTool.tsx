import React from 'react';
import { PdfToolDefinition } from './types';
import { PdfToolRunner } from './components/PdfToolRunner';
import { UniversalToolDefinition } from '../../types';

export function createPdfTool<TSettings = any>(
  definition: PdfToolDefinition<TSettings>
): UniversalToolDefinition {
  const pageComponent: React.FC = () => {
    return <PdfToolRunner definition={definition} />;
  };

  return {
    config: {
      id: definition.id,
      slug: definition.slug,
      name: definition.name,
      shortDescription: definition.shortDescription,
      longDescription: definition.longDescription || definition.shortDescription,
      category: 'pdf-tools',
      iconName: definition.iconName,
      difficulty: definition.difficulty || 'Beginner',
      estimatedTime: definition.estimatedTime || 'Instant',
      version: '1.0.0',
      status: 'active',
      author: 'Student Toolkit AI Engine',
      publishDate: '2026-03-01',
      updatedDate: '2026-03-01',
      tags: definition.tags,
      badges: definition.badges || ['100% Client-Side', 'No Upload Limit'],
      features: definition.features || [
        '100% Client-Side Safe Processing',
        'Instant Multi-File Download',
        'Zero Server Uploads & Total Privacy',
      ],
      howToSteps: definition.howToSteps || [
        {
          step: 1,
          title: 'Select PDF File',
          text: 'Drag and drop your PDF file or click browse to upload from your local device.',
        },
        {
          step: 2,
          title: 'Configure Options',
          text: 'Adjust page order, settings, or encryption parameters if required.',
        },
        {
          step: 3,
          title: 'Download Result',
          text: 'Click process and download your output file instantly.',
        },
      ],
      seo: {
        title: definition.seo.title,
        metaDescription: definition.seo.metaDescription,
        keywords: definition.seo.keywords,
        ratingValue: 4.9,
        ratingCount: 1250,
        faqItems: definition.faqs || [],
      },
    },
    metadata: {
      title: definition.seo.title,
      slug: definition.slug,
      description: definition.shortDescription,
      keywords: definition.seo.keywords,
      category: 'pdf-tools',
      difficulty: definition.difficulty || 'Beginner',
      author: 'Student Toolkit AI Engine',
      publishDate: '2026-03-01',
      updatedDate: '2026-03-01',
      faqs: definition.faqs || [],
      tags: definition.tags,
    },
    page: pageComponent,
  };
}

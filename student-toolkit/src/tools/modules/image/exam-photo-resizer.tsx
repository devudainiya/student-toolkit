import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { ExamPhotoResizer } from '../../../components/image/ExamPhotoResizer';

const ExamPhotoResizerPage: React.FC = () => {
  const tool = toolRegistry.getTool('exam-photo-resizer')!;
  return (
    <ToolLayout tool={tool}>
      <ExamPhotoResizer />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: 'exam-photo-resizer',
    slug: 'exam-photo-resizer',
    name: 'Exam Photo & Signature Resizer',
    shortDescription: 'Resize a photo or signature to the exact pixels and KB limit your exam or job application form asks for.',
    longDescription:
      'Online application forms often reject pictures that are too big or too small, for example a photo of 200 × 230 pixels under 50 KB, or a signature under 20 KB. This tool resizes your picture to the exact width and height you enter and then finds the best JPG quality that stays under your KB limit. Everything happens in your browser, so your photo and signature are never uploaded.',
    category: 'image-tools',
    iconName: 'Crop',
    version: '1.0.0',
    author: 'PadhakuKit Team',
    status: 'active',
    isPopular: true,
    isNew: true,
    badges: ['Exact KB limit'],
    estimatedTime: '30 sec',
    features: [
      'Set exact width and height in pixels',
      'Stays under your maximum KB limit automatically',
      'Quick presets for passport photo and signature',
      'Crop to fill, or fit the whole picture',
      'Private: works in your browser, no upload',
    ],
    howToSteps: [
      { step: 1, title: 'Pick a size', text: 'Choose a preset, or enter the width, height and maximum KB from your form instructions.' },
      { step: 2, title: 'Add your picture', text: 'Drop the photo or signature. The result updates instantly when you change any setting.' },
      { step: 3, title: 'Check and download', text: 'Confirm the size and KB shown, then download the JPG and upload it to your form.' },
    ],
    tags: ['photo resizer for exam form', 'signature resize 20kb', 'reduce image size to 50kb', 'passport photo size', 'compress photo to kb'],
    seo: {
      title: 'Exam Photo & Signature Resizer - Resize to Exact KB and Pixels',
      metaDescription: 'Resize your photo or signature to the exact pixels and under 20 KB, 50 KB or 100 KB for exam and job application forms. Free, private, works in your browser.',
      keywords: ['photo resizer for exam form', 'resize signature to 20kb', 'reduce photo size to 50kb', 'passport size photo online', 'compress image to kb'],
      faqItems: [
        { question: 'Is my photo uploaded anywhere?', answer: 'No. The resizing happens in your browser. Your photo and signature never leave your device.' },
        { question: 'Which size should I enter?', answer: 'Use the size written in your exam or job notification. The presets are only common examples, and every form can be different.' },
        { question: 'What if the file is still too large?', answer: 'Lower the width and height a little, or check whether your form allows a slightly higher KB limit. The tool tells you when it cannot fit.' },
      ],
    },
  },
  {},
  ExamPhotoResizerPage
);

import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalWritingTool } from '../../../components/writing/UniversalWritingTool';
import { WritingToolSpec } from '../../../engine/writing/types';

export const paragraphCounterSpec: WritingToolSpec = {
  id: 'paragraph-counter',
  slug: 'paragraph-counter',
  name: 'Paragraph & Section Structure Counter',
  category: 'writing-tools',
  shortDescription: 'Count total paragraphs, average paragraph density, and section breaks in academic papers.',
  iconName: 'List',
  badges: ['Paragraph Breakdown', 'Structure Check'],
  mode: 'paragraph-counter',
  defaultText:
    'Paragraph 1: Introduction statement setting thesis topic.\n\nParagraph 2: Literature review comparing qualitative findings.\n\nParagraph 3: Concluding synthesis summarizing policy impacts.',
  seoKeywords: ['paragraph counter', 'count paragraphs', 'essay section counter'],
  faqs: [
    {
      question: 'How are paragraphs separated?',
      answer: 'Paragraphs are identified by double line breaks or block indentation patterns.',
    },
  ],
};

const ParagraphCounterPage: React.FC = () => {
  const tool = toolRegistry.getTool('paragraph-counter')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalWritingTool spec={paragraphCounterSpec} />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: paragraphCounterSpec.id,
    slug: paragraphCounterSpec.slug,
    name: paragraphCounterSpec.name,
    shortDescription: paragraphCounterSpec.shortDescription,
    category: paragraphCounterSpec.category,
    iconName: paragraphCounterSpec.iconName,
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: paragraphCounterSpec.badges,
    estimatedTime: 'Instant',
    features: ['Paragraph count detection', 'Words per paragraph calculation', 'Structure density check'],
    tags: paragraphCounterSpec.seoKeywords,
    seo: {
      title: 'Free Paragraph Counter - Analyze Paper Section Density',
      metaDescription: 'Count paragraphs and measure average words per paragraph for essays and research papers.',
      keywords: paragraphCounterSpec.seoKeywords,
      faqItems: paragraphCounterSpec.faqs,
    },
  },
  {},
  ParagraphCounterPage
);

import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalWritingTool } from '../../../components/writing/UniversalWritingTool';
import { WritingToolSpec } from '../../../engine/writing/types';

export const textCleanerSpec: WritingToolSpec = {
  id: 'text-cleaner',
  slug: 'text-cleaner',
  name: 'Text Cleaner & Markup Sanitizer',
  category: 'writing-tools',
  shortDescription: 'Strip HTML tags, remove punctuation, trim unwanted line breaks, and sanitize copied text.',
  iconName: 'Wand2',
  badges: ['Strip HTML', 'Sanitize Text'],
  mode: 'text-cleaner',
  defaultText: '<p>This is a <strong>pasted text</strong> containing <a href="#">unwanted HTML markup</a> and extra   spaces!</p>',
  options: [
    {
      id: 'stripHtml',
      label: 'Strip HTML Tags',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      id: 'removePunctuation',
      label: 'Remove All Punctuation',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      id: 'trimWhitespace',
      label: 'Trim Extra Spaces',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
  seoKeywords: ['text cleaner', 'strip html online', 'clean copied text', 'remove html tags'],
  faqs: [
    {
      question: 'Why clean copied text before pasting into an assignment?',
      answer: 'Copied text often retains hidden font styles, hyperlinks, or background spans that can alter document formatting.',
    },
  ],
};

const TextCleanerPage: React.FC = () => {
  const tool = toolRegistry.getTool('text-cleaner')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalWritingTool spec={textCleanerSpec} />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: textCleanerSpec.id,
    slug: textCleanerSpec.slug,
    name: textCleanerSpec.name,
    shortDescription: textCleanerSpec.shortDescription,
    category: textCleanerSpec.category,
    iconName: textCleanerSpec.iconName,
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: textCleanerSpec.badges,
    estimatedTime: 'Instant',
    features: ['HTML tag stripping', 'Punctuation removal', 'Whitespace trimming'],
    tags: textCleanerSpec.seoKeywords,
    seo: {
      title: 'Free Text Cleaner & HTML Stripper Online',
      metaDescription: 'Strip HTML tags, remove punctuation, and sanitize copied text for clean academic pasting.',
      keywords: textCleanerSpec.seoKeywords,
      faqItems: textCleanerSpec.faqs,
    },
  },
  {},
  TextCleanerPage
);

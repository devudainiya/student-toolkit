import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalWritingTool } from '../../../components/writing/UniversalWritingTool';
import { WritingToolSpec } from '../../../engine/writing/types';

export const caseConverterSpec: WritingToolSpec = {
  id: 'case-converter',
  slug: 'case-converter',
  name: 'Multi-Format Case Converter',
  category: 'writing-tools',
  shortDescription: 'Convert text between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, kebab-case, and snake_case.',
  iconName: 'Type',
  badges: ['7 Case Modes', 'Instant Conversion'],
  mode: 'case-converter',
  defaultText: 'convert this draft title to proper title case or uppercase for presentation slides',
  options: [
    {
      id: 'caseType',
      label: 'Target Case Mode',
      type: 'select',
      defaultValue: 'titlecase',
      options: [
        { label: 'Title Case (Capitalize Every Word)', value: 'titlecase' },
        { label: 'UPPERCASE (ALL CAPS)', value: 'uppercase' },
        { label: 'lowercase (all small letters)', value: 'lowercase' },
        { label: 'Sentence case (First letter capitalized)', value: 'sentencecase' },
        { label: 'camelCase (programmingVariables)', value: 'camelcase' },
        { label: 'snake_case (database_column_names)', value: 'snakecase' },
        { label: 'kebab-case (url-slug-generator)', value: 'kebabcase' },
      ],
    },
  ],
  seoKeywords: ['case converter', 'title case converter', 'uppercase to lowercase', 'camelcase generator'],
  faqs: [
    {
      question: 'Which case should I use for essay headlines?',
      answer: 'Title Case is recommended for main essay titles and APA/MLA section headings.',
    },
  ],
};

const CaseConverterPage: React.FC = () => {
  const tool = toolRegistry.getTool('case-converter')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalWritingTool spec={caseConverterSpec} />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: caseConverterSpec.id,
    slug: caseConverterSpec.slug,
    name: caseConverterSpec.name,
    shortDescription: caseConverterSpec.shortDescription,
    category: caseConverterSpec.category,
    iconName: caseConverterSpec.iconName,
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: caseConverterSpec.badges,
    isPopular: true,
    estimatedTime: 'Instant',
    features: ['7 case conversion modes', 'Code variable casing (camelCase, snake_case)', 'Instant preview and download'],
    tags: caseConverterSpec.seoKeywords,
    seo: {
      title: 'Free Online Case Converter - Change Text Case Instantly',
      metaDescription: 'Convert text to UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case, or kebab-case.',
      keywords: caseConverterSpec.seoKeywords,
      faqItems: caseConverterSpec.faqs,
    },
  },
  {},
  CaseConverterPage
);

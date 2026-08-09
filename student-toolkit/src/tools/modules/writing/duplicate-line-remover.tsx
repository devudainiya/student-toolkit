import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalWritingTool } from '../../../components/writing/UniversalWritingTool';
import { WritingToolSpec } from '../../../engine/writing/types';

export const duplicateLineRemoverSpec: WritingToolSpec = {
  id: 'duplicate-line-remover',
  slug: 'duplicate-line-remover',
  name: 'Duplicate Line Remover & Deduplicator',
  category: 'writing-tools',
  shortDescription: 'Remove duplicate lines from text lists, bibliography references, or survey data.',
  iconName: 'CopyX',
  badges: ['List Deduplication', 'Case Option'],
  mode: 'duplicate-line-remover',
  defaultText: "Smith, J. (2024). AI in Education.\nSmith, J. (2024). AI in Education.\nDoe, A. (2023). Machine Learning Principles.\nSmith, J. (2024). AI in Education.",
  options: [
    {
      id: 'caseSensitive',
      label: 'Case Sensitive Deduplication',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
  seoKeywords: ['duplicate line remover', 'deduplicate list', 'remove repeated lines'],
  faqs: [
    {
      question: 'Does order matter when deduplicating?',
      answer: 'The deduplicator preserves the first occurrence of every line while discarding subsequent repeats.',
    },
  ],
};

const DuplicateLineRemoverPage: React.FC = () => {
  const tool = toolRegistry.getTool('duplicate-line-remover')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalWritingTool spec={duplicateLineRemoverSpec} />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: duplicateLineRemoverSpec.id,
    slug: duplicateLineRemoverSpec.slug,
    name: duplicateLineRemoverSpec.name,
    shortDescription: duplicateLineRemoverSpec.shortDescription,
    category: duplicateLineRemoverSpec.category,
    iconName: duplicateLineRemoverSpec.iconName,
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: duplicateLineRemoverSpec.badges,
    estimatedTime: 'Instant',
    features: ['Line deduplication', 'Preserves first occurrence', 'Case-sensitivity toggles'],
    tags: duplicateLineRemoverSpec.seoKeywords,
    seo: {
      title: 'Free Duplicate Line Remover Online - Clean Text Lists',
      metaDescription: 'Deduplicate text lines, reference lists, and email lists instantly with case sensitivity controls.',
      keywords: duplicateLineRemoverSpec.seoKeywords,
      faqItems: duplicateLineRemoverSpec.faqs,
    },
  },
  {},
  DuplicateLineRemoverPage
);

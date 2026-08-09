import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalWritingTool } from '../../../components/writing/UniversalWritingTool';
import { WritingToolSpec } from '../../../engine/writing/types';

export const sentenceCounterSpec: WritingToolSpec = {
  id: 'sentence-counter',
  slug: 'sentence-counter',
  name: 'Sentence & Line Counter',
  category: 'writing-tools',
  shortDescription: 'Analyze sentence count, average sentence length, and identify overly complex sentences.',
  iconName: 'AlignLeft',
  badges: ['Sentence Length', 'Syntax Analysis'],
  mode: 'sentence-counter',
  defaultText:
    'First sentence introduces the core argument. Second sentence expands with empirical supporting data. Third sentence summarizes key conclusions.',
  seoKeywords: ['sentence counter', 'count sentences', 'average sentence length'],
  faqs: [
    {
      question: 'How are sentences detected?',
      answer: 'Sentence boundaries are recognized by terminating punctuation marks (. ! ?) followed by whitespace or capital letters.',
    },
  ],
};

const SentenceCounterPage: React.FC = () => {
  const tool = toolRegistry.getTool('sentence-counter')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalWritingTool spec={sentenceCounterSpec} />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: sentenceCounterSpec.id,
    slug: sentenceCounterSpec.slug,
    name: sentenceCounterSpec.name,
    shortDescription: sentenceCounterSpec.shortDescription,
    category: sentenceCounterSpec.category,
    iconName: sentenceCounterSpec.iconName,
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: sentenceCounterSpec.badges,
    estimatedTime: 'Instant',
    features: ['Sentence count tracking', 'Average words per sentence', 'Long sentence warnings'],
    tags: sentenceCounterSpec.seoKeywords,
    seo: {
      title: 'Free Sentence Counter - Analyze Essay Sentence Structure',
      metaDescription: 'Count total sentences in your essay or article and check average sentence length online.',
      keywords: sentenceCounterSpec.seoKeywords,
      faqItems: sentenceCounterSpec.faqs,
    },
  },
  {},
  SentenceCounterPage
);

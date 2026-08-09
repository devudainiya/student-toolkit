import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalWritingTool } from '../../../components/writing/UniversalWritingTool';
import { WritingToolSpec } from '../../../engine/writing/types';

export const characterCounterSpec: WritingToolSpec = {
  id: 'character-counter',
  slug: 'character-counter',
  name: 'Character & Letter Counter',
  category: 'writing-tools',
  shortDescription: 'Count exact characters with and without spaces, letter frequencies, and social media limits.',
  iconName: 'Hash',
  badges: ['With/Without Spaces', 'Limit Alerts'],
  mode: 'character-counter',
  defaultText: 'Type or paste text to measure exact character lengths for research abstracts, tweets (280 chars), or meta descriptions (160 chars).',
  seoKeywords: ['character counter', 'letter counter', 'character count with spaces', 'tweet character counter'],
  faqs: [
    {
      question: 'Does this counter differentiate characters with and without spaces?',
      answer: 'Yes! Both total characters (including spaces/newlines) and characters excluding spaces are calculated in real time.',
    },
  ],
};

const CharacterCounterPage: React.FC = () => {
  const tool = toolRegistry.getTool('character-counter')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalWritingTool spec={characterCounterSpec} />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: characterCounterSpec.id,
    slug: characterCounterSpec.slug,
    name: characterCounterSpec.name,
    shortDescription: characterCounterSpec.shortDescription,
    category: characterCounterSpec.category,
    iconName: characterCounterSpec.iconName,
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: characterCounterSpec.badges,
    estimatedTime: 'Instant',
    features: ['Character count with spaces', 'Character count without spaces', 'Social media length indicators'],
    tags: characterCounterSpec.seoKeywords,
    seo: {
      title: 'Free Character Counter Online - Count Letters & Symbols',
      metaDescription: 'Accurately count characters, letters, and numbers with and without spaces for essays and posts.',
      keywords: characterCounterSpec.seoKeywords,
      faqItems: characterCounterSpec.faqs,
    },
  },
  {},
  CharacterCounterPage
);

import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalWritingTool } from '../../../components/writing/UniversalWritingTool';
import { WritingToolSpec } from '../../../engine/writing/types';

export const wordCounterSpec: WritingToolSpec = {
  id: 'word-counter',
  slug: 'word-counter',
  name: 'Academic Word & Readability Counter',
  category: 'writing-tools',
  shortDescription: 'Count words, characters, sentences, paragraphs, reading time, and Flesch-Kincaid grade level.',
  iconName: 'FileText',
  badges: ['Real-time', 'Readability Score', 'Flesch-Kincaid'],
  mode: 'word-counter',
  defaultText:
    'Artificial intelligence is revolutionizing higher education by empowering personalized learning pathways and automated feedback loops. Higher education institutions must adopt ethical guidelines to govern AI usage in academic research.',
  presets: [
    {
      id: 'essay-sample',
      title: 'Academic Essay Sample',
      text: 'Academic integrity remains a cornerstone of university research. When drafting essays and dissertations, students must ensure citations are properly formatted and arguments are supported by peer-reviewed evidence.',
    },
    {
      id: 'abstract-sample',
      title: 'Research Abstract',
      text: 'This paper evaluates the efficacy of machine learning algorithms in predicting student retention rates. Using a dataset of 10,000 undergraduates, we demonstrate that early warning indicators increase timely intervention success by 34%.',
    },
  ],
  seoKeywords: ['word counter', 'character counter', 'flesch kincaid score', 'essay word count'],
  faqs: [
    {
      question: 'How is reading time calculated?',
      answer: 'Reading time is calculated using an average reading speed of 200 words per minute for academic prose.',
    },
    {
      question: 'What is a good Flesch Reading Ease score for essays?',
      answer: 'A score between 50 and 70 represents standard high school or undergraduate level academic writing.',
    },
  ],
};

const WordCounterPage: React.FC = () => {
  const tool = toolRegistry.getTool('word-counter')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalWritingTool spec={wordCounterSpec} />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: wordCounterSpec.id,
    slug: wordCounterSpec.slug,
    name: wordCounterSpec.name,
    shortDescription: wordCounterSpec.shortDescription,
    category: wordCounterSpec.category,
    iconName: wordCounterSpec.iconName,
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: wordCounterSpec.badges,
    isPopular: true,
    estimatedTime: 'Instant',
    features: ['Real-time word & character count', 'Flesch-Kincaid readability scoring', 'Reading & speaking time estimates'],
    tags: wordCounterSpec.seoKeywords,
    seo: {
      title: 'Free Word Counter & Readability Analyzer Online',
      metaDescription: 'Count words, characters, sentences, and compute Flesch-Kincaid readability score instantly in your browser.',
      keywords: wordCounterSpec.seoKeywords,
      faqItems: wordCounterSpec.faqs,
    },
  },
  {},
  WordCounterPage
);

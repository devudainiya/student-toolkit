import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalAiTool } from '../../../components/ai/UniversalAiTool';
import { AiToolSpec } from '../../../engine/ai/types';

export const grammarCheckerSpec: AiToolSpec = {
  id: 'grammar-checker',
  slug: 'grammar-checker',
  name: 'AI Grammar Checker & Proofreader',
  category: 'ai-tools',
  shortDescription: 'Instantly fix grammar, punctuation, spelling, and sentence flow errors with explanation feedback.',
  iconName: 'CheckSquare',
  badges: ['Instant Fix', 'Real-Time Explanation'],
  systemInstruction:
    'You are an expert English proofreader and academic editor. Review the input text for grammatical errors, spelling typos, punctuation mistakes, and awkward phrasing. Provide the fully corrected text first, followed by a bulleted breakdown of corrections made and why.',
  userPromptTemplate:
    'Proofread and correct the following text.\nFormat Style: {style}\n\nText to Proofread:\n"{text}"',
  inputs: [
    {
      id: 'text',
      label: 'Text to Check & Proofread',
      type: 'textarea',
      placeholder: 'Paste your draft essay, email, or research paper excerpt here...',
      required: true,
    },
    {
      id: 'style',
      label: 'Target Writing Style',
      type: 'select',
      defaultValue: 'Academic & Formal',
      options: [
        { label: 'Academic & Formal', value: 'Academic & Formal' },
        { label: 'Professional Business', value: 'Professional Business' },
        { label: 'Casual & Conversational', value: 'Casual & Conversational' },
        { label: 'Concise & Direct', value: 'Concise & Direct' },
      ],
    },
  ],
  presets: [
    {
      id: 'sample-draft',
      title: 'Sample Draft with Typos',
      description: 'Fix common run-on sentences and spelling mistakes',
      values: {
        text: 'Their is many reasons why students fails to manage time proper. Its very important to prioritize tasks because otherwise your always stress.',
        style: 'Academic & Formal',
      },
    },
  ],
  seoKeywords: ['grammar checker', 'ai proofreader', 'fix grammar online', 'free grammar check'],
  faqs: [
    {
      question: 'Does the grammar checker explain my mistakes?',
      answer: 'Yes! Along with the polished version, it provides a clear breakdown of why each correction was made.',
    },
  ],
};

const GrammarCheckerPage: React.FC = () => {
  const tool = toolRegistry.getTool('grammar-checker')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalAiTool spec={grammarCheckerSpec} />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: grammarCheckerSpec.id,
    slug: grammarCheckerSpec.slug,
    name: grammarCheckerSpec.name,
    shortDescription: grammarCheckerSpec.shortDescription,
    category: grammarCheckerSpec.category,
    iconName: grammarCheckerSpec.iconName,
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: grammarCheckerSpec.badges,
    isPopular: true,
    estimatedTime: '2 sec',
    features: ['Instant grammar correction', 'Detailed explanation breakdown', 'Academic tone enhancer'],
    tags: grammarCheckerSpec.seoKeywords,
    seo: {
      title: 'Free AI Grammar Checker - Proofread Essays & Papers',
      metaDescription: 'Check and correct grammar, punctuation, and spelling in your academic writing using AI.',
      keywords: grammarCheckerSpec.seoKeywords,
      faqItems: grammarCheckerSpec.faqs,
    },
  },
  {},
  GrammarCheckerPage
);

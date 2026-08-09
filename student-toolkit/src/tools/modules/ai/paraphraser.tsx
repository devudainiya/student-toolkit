import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalAiTool } from '../../../components/ai/UniversalAiTool';
import { AiToolSpec } from '../../../engine/ai/types';

export const paraphraserSpec: AiToolSpec = {
  id: 'paraphraser',
  slug: 'paraphraser',
  name: 'AI Sentence & Essay Paraphraser',
  category: 'ai-tools',
  shortDescription: 'Rewrite sentences, paragraphs, or essays with different vocabulary, tones, and phrasing.',
  iconName: 'RefreshCw',
  badges: ['Multi-Tone', 'Original Meaning'],
  systemInstruction:
    'You are a creative linguistic editor. Rewrite the input text while preserving its fundamental underlying meaning. Enhance sentence variety, vocabulary depth, and rhythm according to the chosen tone.',
  userPromptTemplate:
    'Paraphrase the following text.\nTarget Tone: {tone}\nTarget Vocabulary: {vocabLevel}\n\nOriginal Text:\n"{text}"',
  inputs: [
    {
      id: 'text',
      label: 'Original Text to Rewrite',
      type: 'textarea',
      placeholder: 'Paste the sentence or paragraph you wish to rephrase...',
      required: true,
    },
    {
      id: 'tone',
      label: 'Paraphrase Tone',
      type: 'select',
      defaultValue: 'Academic & Formal',
      options: [
        { label: 'Academic & Formal', value: 'Academic & Formal' },
        { label: 'Fluent & Natural', value: 'Fluent & Natural' },
        { label: 'Simplified & Clear', value: 'Simplified & Clear' },
        { label: 'Professional Business', value: 'Professional Business' },
      ],
    },
    {
      id: 'vocabLevel',
      label: 'Vocabulary Richness',
      type: 'select',
      defaultValue: 'Advanced Academic',
      options: [
        { label: 'Advanced Academic', value: 'Advanced Academic' },
        { label: 'Standard Clear', value: 'Standard Clear' },
        { label: 'Simple Plain English', value: 'Simple Plain English' },
      ],
    },
  ],
  seoKeywords: ['paraphrasing tool', 'ai paraphraser', 'rewrite sentence', 'rephrase essay'],
  faqs: [
    {
      question: 'Does paraphrasing alter the original meaning?',
      answer: 'No. The AI retains all core facts and arguments while varying vocabulary and syntax.',
    },
  ],
};

const ParaphraserPage: React.FC = () => {
  const tool = toolRegistry.getTool('paraphraser')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalAiTool spec={paraphraserSpec} />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: paraphraserSpec.id,
    slug: paraphraserSpec.slug,
    name: paraphraserSpec.name,
    shortDescription: paraphraserSpec.shortDescription,
    category: paraphraserSpec.category,
    iconName: paraphraserSpec.iconName,
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: paraphraserSpec.badges,
    isPopular: true,
    estimatedTime: '2 sec',
    features: ['Multiple rewrite tones', 'Vocabulary level selector', 'Original meaning retention'],
    tags: paraphraserSpec.seoKeywords,
    seo: {
      title: 'Free AI Paraphrasing Tool - Rewrite Sentences & Essays',
      metaDescription: 'Paraphrase text online using AI. Rephrase sentences with formal academic vocabulary.',
      keywords: paraphraserSpec.seoKeywords,
      faqItems: paraphraserSpec.faqs,
    },
  },
  {},
  ParaphraserPage
);

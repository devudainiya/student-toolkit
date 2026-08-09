import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalAiTool } from '../../../components/ai/UniversalAiTool';
import { AiToolSpec } from '../../../engine/ai/types';

export const textSummarizerSpec: AiToolSpec = {
  id: 'text-summarizer',
  slug: 'text-summarizer',
  name: 'AI Text Summarizer & TL;DR',
  category: 'ai-tools',
  shortDescription: 'Condense long articles, research papers, or chapter readings into bulleted executive summaries.',
  iconName: 'FileText',
  badges: ['Instant TL;DR', 'Bullet Points'],
  systemInstruction:
    'You are a professional research analyst. Summarize the input text into a concise TL;DR executive overview, key take-away bullet points, and core vocabulary concepts.',
  userPromptTemplate:
    'Summarize the following passage.\nFormat Style: {format}\nTarget Summary Length: {length}\n\nPassage:\n"{text}"',
  inputs: [
    {
      id: 'text',
      label: 'Passage or Article Text',
      type: 'textarea',
      placeholder: 'Paste long research paper, lecture notes, or news article here...',
      required: true,
    },
    {
      id: 'format',
      label: 'Summary Output Format',
      type: 'select',
      defaultValue: 'Executive Bullets + Key Concepts',
      options: [
        { label: 'Executive Bullets + Key Concepts', value: 'Executive Bullets + Key Concepts' },
        { label: 'Single Paragraph TL;DR', value: 'Single Paragraph TL;DR' },
        { label: 'Numbered Key Arguments', value: 'Numbered Key Arguments' },
      ],
    },
    {
      id: 'length',
      label: 'Summary Depth',
      type: 'select',
      defaultValue: 'Medium (Quick Read)',
      options: [
        { label: 'Short (3 Bullet Points)', value: 'Short (3 Bullet Points)' },
        { label: 'Medium (Quick Read)', value: 'Medium (Quick Read)' },
        { label: 'Detailed Chapter Breakdown', value: 'Detailed Chapter Breakdown' },
      ],
    },
  ],
  presets: [
    {
      id: 'quantum-computing',
      title: 'Quantum Computing Excerpt',
      description: 'Summarize a complex scientific article excerpt',
      values: {
        text: 'Quantum computing leverages subatomic particles like qubits to exist in superposition states, allowing parallel processing orders of magnitude faster than classical silicon transistors. Key applications include cryptographic key factorization, molecular simulation for disease discovery, and portfolio optimization.',
        format: 'Executive Bullets + Key Concepts',
        length: 'Medium (Quick Read)',
      },
    },
  ],
  seoKeywords: ['text summarizer', 'ai article summarizer', 'tldr generator', 'summarize research paper'],
  faqs: [
    {
      question: 'Can I summarize entire PDF articles?',
      answer: 'Yes! Simply copy and paste text from your PDF reading into the input box.',
    },
  ],
};

const TextSummarizerPage: React.FC = () => {
  const tool = toolRegistry.getTool('text-summarizer')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalAiTool spec={textSummarizerSpec} />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: textSummarizerSpec.id,
    slug: textSummarizerSpec.slug,
    name: textSummarizerSpec.name,
    shortDescription: textSummarizerSpec.shortDescription,
    category: textSummarizerSpec.category,
    iconName: textSummarizerSpec.iconName,
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: textSummarizerSpec.badges,
    isPopular: true,
    estimatedTime: '2 sec',
    features: ['Bullet points overview', 'TL;DR single paragraph', 'Key concepts extractor'],
    tags: textSummarizerSpec.seoKeywords,
    seo: {
      title: 'Free AI Text Summarizer - Condense Articles & Papers',
      metaDescription: 'Summarize long texts, essays, and research papers online using Gemini AI.',
      keywords: textSummarizerSpec.seoKeywords,
      faqItems: textSummarizerSpec.faqs,
    },
  },
  {},
  TextSummarizerPage
);

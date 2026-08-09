import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalAiTool } from '../../../components/ai/UniversalAiTool';
import { AiToolSpec } from '../../../engine/ai/types';

export const essayGeneratorSpec: AiToolSpec = {
  id: 'essay-generator',
  slug: 'essay-generator',
  name: 'AI Academic Essay Generator',
  category: 'ai-tools',
  shortDescription: 'Generate well-structured academic essays with introduction, arguments, counter-arguments, and conclusion.',
  iconName: 'Sparkles',
  badges: ['Gemini 3.6 Flash', 'Academic Format'],
  systemInstruction:
    'You are a senior academic professor and researcher. Write comprehensive, well-structured academic essays with clear introduction, thesis statement, evidence-based body paragraphs, counter-arguments, and strong concluding synthesis. Include cited references when applicable.',
  userPromptTemplate:
    'Write a complete academic essay on the topic: "{topic}".\nAcademic Level: {level}\nTone: {tone}\nTarget Length: ~{wordCount} words.\nKey Points to Cover: {keyPoints}',
  inputs: [
    {
      id: 'topic',
      label: 'Essay Topic / Title',
      type: 'text',
      placeholder: 'e.g. Impact of Artificial Intelligence on Higher Education',
      required: true,
    },
    {
      id: 'level',
      label: 'Academic Level',
      type: 'select',
      defaultValue: 'University / Undergraduate',
      options: [
        { label: 'High School', value: 'High School' },
        { label: 'Undergraduate / College', value: 'University / Undergraduate' },
        { label: 'Graduate / Master', value: 'Graduate / Master' },
        { label: 'PhD / Postdoctoral', value: 'PhD / Research' },
      ],
    },
    {
      id: 'tone',
      label: 'Writing Tone',
      type: 'select',
      defaultValue: 'Analytical & Formal',
      options: [
        { label: 'Analytical & Formal', value: 'Analytical & Formal' },
        { label: 'Persuasive & Argumentative', value: 'Persuasive & Argumentative' },
        { label: 'Informative & Expository', value: 'Informative & Expository' },
        { label: 'Critical & Evaluative', value: 'Critical & Evaluative' },
      ],
    },
    {
      id: 'wordCount',
      label: 'Target Word Count',
      type: 'select',
      defaultValue: '500',
      options: [
        { label: '300 Words (Short)', value: '300' },
        { label: '500 Words (Standard)', value: '500' },
        { label: '1000 Words (Detailed)', value: '1000' },
        { label: '1500 Words (Comprehensive)', value: '1500' },
      ],
    },
    {
      id: 'keyPoints',
      label: 'Key Points or Outline Ideas (Optional)',
      type: 'textarea',
      placeholder: 'e.g. Include ethics, job market shifts, and personalized learning benefits...',
    },
  ],
  presets: [
    {
      id: 'ai-ethics',
      title: 'Ethical Implications of AI',
      description: 'Undergraduate analytical essay exploring AI ethics and privacy',
      values: {
        topic: 'Ethical Implications of Artificial Intelligence in Modern Society',
        level: 'University / Undergraduate',
        tone: 'Analytical & Formal',
        wordCount: '500',
        keyPoints: 'Data privacy, algorithmic bias, job displacement, and regulatory frameworks.',
      },
    },
    {
      id: 'climate-action',
      title: 'Global Climate Policy',
      description: 'Persuasive essay on global renewable transition commitments',
      values: {
        topic: 'The Economic Necessity of Global Climate Action',
        level: 'University / Undergraduate',
        tone: 'Persuasive & Argumentative',
        wordCount: '1000',
        keyPoints: 'Economic benefits of green technology, loss of biodiversity, carbon taxes.',
      },
    },
  ],
  seoKeywords: ['essay generator', 'ai essay writer', 'academic essay generator', 'write essay ai'],
  faqs: [
    {
      question: 'Is the generated essay unique?',
      answer: 'Yes! Every prompt is dynamically synthesized using Gemini 3.6 Flash reasoning models.',
    },
  ],
};

const EssayGeneratorPage: React.FC = () => {
  const tool = toolRegistry.getTool('essay-generator')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalAiTool spec={essayGeneratorSpec} />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: essayGeneratorSpec.id,
    slug: essayGeneratorSpec.slug,
    name: essayGeneratorSpec.name,
    shortDescription: essayGeneratorSpec.shortDescription,
    category: essayGeneratorSpec.category,
    iconName: essayGeneratorSpec.iconName,
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: essayGeneratorSpec.badges,
    isPopular: true,
    estimatedTime: '3 sec',
    features: ['Structured introduction and thesis', 'Evidence-based body paragraphs', 'Export to PDF and TXT'],
    tags: essayGeneratorSpec.seoKeywords,
    seo: {
      title: 'Free AI Essay Generator - Write Academic Essays Online',
      metaDescription: 'Generate comprehensive academic essays online using Gemini AI. Choose topic, word count, and academic level.',
      keywords: essayGeneratorSpec.seoKeywords,
      faqItems: essayGeneratorSpec.faqs,
    },
  },
  {},
  EssayGeneratorPage
);

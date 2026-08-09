import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalAiTool } from '../../../components/ai/UniversalAiTool';
import { AiToolSpec } from '../../../engine/ai/types';

export const questionGeneratorSpec: AiToolSpec = {
  id: 'question-generator',
  slug: 'question-generator',
  name: 'AI Exam Question & Prompt Generator',
  category: 'ai-tools',
  shortDescription: 'Formulate high-level essay prompts, viva voce questions, and exam discussion topics for coursework.',
  iconName: 'HelpCircle',
  badges: ['Bloom Taxonomy', 'Viva Voce'],
  systemInstruction:
    'You are a university academic examiner. Formulate critical thinking exam questions and discussion prompts classified according to Blooms Taxonomy levels (Remembering, Understanding, Applying, Analyzing, Evaluating, Creating).',
  userPromptTemplate:
    'Generate exam questions for the subject: "{subject}".\nTaxonomy Target: {taxonomy}\nContext / Chapter Text:\n"{text}"',
  inputs: [
    {
      id: 'subject',
      label: 'Subject / Course Topic',
      type: 'text',
      placeholder: 'e.g. Cognitive Psychology / Environmental Law',
      required: true,
    },
    {
      id: 'taxonomy',
      label: 'Target Cognitive Depth',
      type: 'select',
      defaultValue: 'Analyzing & Evaluating (Higher Order)',
      options: [
        { label: 'Analyzing & Evaluating (Higher Order)', value: 'Analyzing & Evaluating' },
        { label: 'Applying & Problem Solving', value: 'Applying & Problem Solving' },
        { label: 'Remembering & Concept Definition', value: 'Remembering & Concept Definition' },
      ],
    },
    {
      id: 'text',
      label: 'Chapter Context or Syllabus Text',
      type: 'textarea',
      placeholder: 'Paste chapter summary or syllabus objectives here...',
    },
  ],
  seoKeywords: ['question generator', 'ai exam prompt maker', 'blooms taxonomy questions'],
  faqs: [
    {
      question: 'Are questions aligned with Bloom Taxonomy?',
      answer: 'Yes! Questions are categorized by cognitive skill levels from recall to critical evaluation.',
    },
  ],
};

const QuestionGeneratorPage: React.FC = () => {
  const tool = toolRegistry.getTool('question-generator')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalAiTool spec={questionGeneratorSpec} />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: questionGeneratorSpec.id,
    slug: questionGeneratorSpec.slug,
    name: questionGeneratorSpec.name,
    shortDescription: questionGeneratorSpec.shortDescription,
    category: questionGeneratorSpec.category,
    iconName: questionGeneratorSpec.iconName,
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: questionGeneratorSpec.badges,
    estimatedTime: '3 sec',
    features: ['Bloom Taxonomy questions', 'Essay prompt formulation', 'Viva voce oral exam prep'],
    tags: questionGeneratorSpec.seoKeywords,
    seo: {
      title: 'Free AI Question Generator - Create Exam Prompts',
      metaDescription: 'Generate exam discussion questions and essay prompts mapped to cognitive taxonomy.',
      keywords: questionGeneratorSpec.seoKeywords,
      faqItems: questionGeneratorSpec.faqs,
    },
  },
  {},
  QuestionGeneratorPage
);

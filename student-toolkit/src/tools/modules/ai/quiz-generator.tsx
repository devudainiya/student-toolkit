import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalAiTool } from '../../../components/ai/UniversalAiTool';
import { AiToolSpec } from '../../../engine/ai/types';

export const quizGeneratorSpec: AiToolSpec = {
  id: 'quiz-generator',
  slug: 'quiz-generator',
  name: 'AI Quiz & Practice Test Maker',
  category: 'ai-tools',
  shortDescription: 'Generate multiple-choice, true/false, or short-answer practice exams with answer keys and explanations.',
  iconName: 'HelpCircle',
  badges: ['Multiple Choice', 'Answer Explanations'],
  systemInstruction:
    'You are an educational assessment designer. Create a rigorous practice quiz based on the requested subject matter. For each question, provide 4 option choices (A, B, C, D), clearly highlight the Correct Answer, and provide a 2-sentence explanation of why it is correct.',
  userPromptTemplate:
    'Create a practice quiz for the topic: "{topic}".\nNumber of Questions: {count}\nQuestion Type: {type}\nDifficulty Level: {difficulty}',
  inputs: [
    {
      id: 'topic',
      label: 'Quiz Subject / Topic',
      type: 'text',
      placeholder: 'e.g. World War II History / Calculus Integration Rules',
      required: true,
    },
    {
      id: 'count',
      label: 'Number of Questions',
      type: 'select',
      defaultValue: '5',
      options: [
        { label: '5 Questions (Quick Quiz)', value: '5' },
        { label: '10 Questions (Standard Test)', value: '10' },
        { label: '15 Questions (Full Exam)', value: '15' },
      ],
    },
    {
      id: 'type',
      label: 'Question Format',
      type: 'select',
      defaultValue: 'Multiple Choice (4 Options)',
      options: [
        { label: 'Multiple Choice (4 Options)', value: 'Multiple Choice (4 Options)' },
        { label: 'True or False Statements', value: 'True or False Statements' },
        { label: 'Short Answer Conceptual Questions', value: 'Short Answer Conceptual Questions' },
      ],
    },
    {
      id: 'difficulty',
      label: 'Difficulty Level',
      type: 'select',
      defaultValue: 'Intermediate College',
      options: [
        { label: 'Beginner / High School', value: 'Beginner / High School' },
        { label: 'Intermediate College', value: 'Intermediate College' },
        { label: 'Advanced Master Level', value: 'Advanced Master Level' },
      ],
    },
  ],
  seoKeywords: ['quiz generator', 'ai practice test maker', 'multiple choice quiz maker'],
  faqs: [
    {
      question: 'Are answer explanations included?',
      answer: 'Yes! Every generated question includes a step-by-step answer key explanation.',
    },
  ],
};

const QuizGeneratorPage: React.FC = () => {
  const tool = toolRegistry.getTool('quiz-generator')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalAiTool spec={quizGeneratorSpec} />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: quizGeneratorSpec.id,
    slug: quizGeneratorSpec.slug,
    name: quizGeneratorSpec.name,
    shortDescription: quizGeneratorSpec.shortDescription,
    category: quizGeneratorSpec.category,
    iconName: quizGeneratorSpec.iconName,
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: quizGeneratorSpec.badges,
    isPopular: true,
    estimatedTime: '3 sec',
    features: ['Multiple-choice generator', 'True/False practice', 'Answer key with rationale'],
    tags: quizGeneratorSpec.seoKeywords,
    seo: {
      title: 'Free AI Quiz Generator - Create Practice Tests Online',
      metaDescription: 'Generate custom multiple-choice practice quizzes with answer explanations using AI.',
      keywords: quizGeneratorSpec.seoKeywords,
      faqItems: quizGeneratorSpec.faqs,
    },
  },
  {},
  QuizGeneratorPage
);

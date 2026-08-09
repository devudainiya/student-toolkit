import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { RandomQuestionPickerComponent } from '../../../components/study/RandomQuestionPickerComponent';

const RandomQuestionPickerPage: React.FC = () => {
  const tool = toolRegistry.getTool('random-question-picker')!;
  return (
    <ToolLayout tool={tool}>
      <RandomQuestionPickerComponent />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: 'random-question-picker',
    slug: 'random-question-picker',
    name: 'Random Question & Concept Picker',
    shortDescription: 'Pick random questions from your subject question bank for oral exam practice.',
    category: 'study-tools',
    iconName: 'Shuffle',
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: ['Oral Exam Prep', 'Concept Review'],
    estimatedTime: 'Instant',
    features: ['Random question drawer', 'Custom question bank', 'Instant revision practice'],
    tags: ['random question picker', 'question bank', 'oral exam practice'],
    seo: {
      title: 'Free Random Question Picker for Oral Exam Practice',
      metaDescription: 'Pick random practice questions from your custom concept bank for viva and exam prep.',
      keywords: ['random question picker', 'exam question generator', 'study question drawer'],
      faqItems: [
        {
          question: 'How does the random question picker help in studies?',
          answer: 'It tests active recall by forcing your brain to answer unexpected questions without linear prompts.',
        },
      ],
    },
  },
  {},
  RandomQuestionPickerPage
);

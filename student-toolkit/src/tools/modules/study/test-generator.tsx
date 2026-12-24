import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { TestGeneratorComponent } from '../../../components/study/TestGeneratorComponent';
import { EXAMS_DATABASE } from '../../../data/examsData';

const EXAM_COUNT = EXAMS_DATABASE.length - 1; // the last entry is the custom write-in exam

const TestGeneratorPage: React.FC = () => {
  const tool = toolRegistry.getTool('test-generator')!;
  return (
    <ToolLayout tool={tool}>
      <TestGeneratorComponent />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: 'test-generator',
    slug: 'test-generator',
    name: 'AI Mock Test Generator',
    shortDescription: `Free AI mock tests for ${EXAM_COUNT} exams (JEE, NEET, UPSC, SSC, Banking, GATE, CAT and more) or your own notes. Timed exam screen, negative marking, topic analysis and a solution for every question.`,
    category: 'study-tools',
    iconName: 'Brain',
    version: '2.0.0',
    author: 'PadhakuKit Team',
    status: 'active',
    badges: [`${EXAM_COUNT} exams`, 'Timed CBT screen', 'Topic analysis', 'PDF export'],
    isPopular: true,
    isTrending: true,
    estimatedTime: 'Instant',
    features: [
      `${EXAM_COUNT} exam presets plus a custom exam option`,
      'Questions written by AI for your exam, subjects and difficulty, or from your own study notes',
      'Exam-style screen with timer, question palette, mark for review and keyboard shortcuts',
      'Negative marking, topic-by-topic accuracy and time analysis, and a solution for every question',
      'Retry your mistakes, practise weak topics, share your result, and download the paper and report card as PDF',
    ],
    howToSteps: [
      { step: 1, title: 'Choose your exam', text: 'Search for your exam (JEE, NEET, SSC, IBPS...) or type your own. The number of questions, time and marking fill in automatically and you can change them.' },
      { step: 2, title: 'Generate and take the test', text: 'Press Generate. Answer in the exam-style screen. Use the palette to jump between questions and mark the ones to review.' },
      { step: 3, title: 'Learn from the result', text: 'See your score, accuracy and weak topics. Retry only your mistakes, or practise the weak topics in a new test.' },
    ],
    tags: [
      'test generator',
      'exam paper generator',
      'mock test maker',
      'jee mock test',
      'neet question paper generator',
      'upsc mock test',
      'gate practice test',
      'online test portal',
      'cbt exam generator',
    ],
    seo: {
      title: 'Free AI Mock Test Generator for JEE, NEET, UPSC, SSC, Banking & More',
      metaDescription: `Take free AI mock tests for ${EXAM_COUNT} exams or from your own notes. Timed exam screen, negative marking, topic analysis and solutions. No sign-up.`,
      keywords: [
        'test generator',
        'ai test maker',
        'mock test generator',
        'online exam portal',
        'question paper generator pdf',
        'jee mock test',
        'neet practice test',
        'upsc prelims test generator',
      ],
      faqItems: [
        {
          question: 'Are these the real exam question papers?',
          answer: 'No. The questions are written by AI in the style of your exam. They are for practice and are not official past papers. If an answer looks wrong, check it with your textbook or teacher.',
        },
        {
          question: 'Which exams are included?',
          answer: `${EXAM_COUNT} entrance and competitive exams are included, such as JEE, NEET, UPSC, SSC, banking exams, CAT, GATE, CUET and UGC NET. You can also type any other exam name.`,
        },
        {
          question: 'Can I make a test from my own notes?',
          answer: 'Yes. Choose "Upload Notes / Book Text" mode, paste or upload your notes, and the questions will be based on that material.',
        },
        {
          question: 'Is it really free?',
          answer: 'Yes, there is no sign-up. To keep it free for everyone, each visitor can generate a limited number of tests per hour. If the AI is busy, the test uses our practice bank and tells you so.',
        },
        {
          question: 'Can I download the paper and my result?',
          answer: 'Yes. You can download the question paper and a report card as PDF files. They are created in your browser.',
        },
      ],
    },
  },
  {},
  TestGeneratorPage
);

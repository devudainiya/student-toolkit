import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { TestGeneratorComponent } from '../../../components/study/TestGeneratorComponent';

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
    name: 'AI Exam Test Generator & Online Mock Portal',
    shortDescription: 'Generate authentic practice test papers for 200+ exams (JEE, NEET, UPSC, GATE, CAT, SAT) or custom notes. Take online CBT mock tests with timer, answer evaluation, and downloadable PDF question papers & report cards.',
    category: 'study-tools',
    iconName: 'Brain',
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: ['200+ Exams', 'CBT Test Portal', 'AI Evaluation', 'PDF Export'],
    isPopular: true,
    isTrending: true,
    estimatedTime: 'Instant',
    features: [
      '200+ entrance & competitive exam templates + custom exam write-in option',
      'Generate questions with AI web search or from uploaded study notes & textbook PDFs',
      'Real-time CBT online test interface with countdown timer and question palette grid',
      'Automated AI score evaluation, percentage, accuracy analytics, and step-by-step solution key',
      'Download Question Paper PDF & Scorecard Report Card PDF via client-side PDF engine',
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
      title: 'Free AI Exam Test Generator & Online Mock Test Portal',
      metaDescription: 'Create custom online mock tests for 200+ exams or uploaded notes. Take CBT tests with timer, instant AI grading, and downloadable PDF papers & scorecards.',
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
          question: 'How many exams are supported by the Test Generator?',
          answer: 'Over 200+ competitive and entrance exams are pre-loaded (JEE, NEET, UPSC, GATE, CAT, GRE, GMAT, SAT, USMLE, AP Exams, IB, etc.). You can also type any custom exam or subject name.',
        },
        {
          question: 'Can I generate tests from my own notes or textbook PDF?',
          answer: 'Yes! Select "Upload Notes / Book Text" mode and paste or upload your study material. The AI will formulate questions directly from your notes.',
        },
        {
          question: 'Can I download the question paper and report card as PDF?',
          answer: 'Yes, click "Download Question Paper PDF" or "Download Report Card PDF" to save print-ready PDF files generated directly inside your browser.',
        },
      ],
    },
  },
  {},
  TestGeneratorPage
);

import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { ExamCountdownComponent } from '../../../components/study/ExamCountdownComponent';

const ExamCountdownPage: React.FC = () => {
  const tool = toolRegistry.getTool('exam-countdown')!;
  return (
    <ToolLayout tool={tool}>
      <ExamCountdownComponent />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: 'exam-countdown',
    slug: 'exam-countdown',
    name: 'Exam Countdown & Milestone Clock',
    shortDescription: 'Track remaining days until final exams, SAT/ACT tests, midterms, and dissertation deadlines.',
    category: 'study-tools',
    iconName: 'Clock',
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: ['Countdown Clock', 'Milestone Tracker'],
    estimatedTime: 'Instant',
    features: ['Days remaining countdown', 'Multiple exam tracking', 'Visual milestone progress'],
    tags: ['exam countdown', 'test countdown clock', 'days until exam'],
    seo: {
      title: 'Free Exam Countdown Clock & Milestone Tracker',
      metaDescription: 'Track remaining days until your upcoming midterms, finals, and standardized tests.',
      keywords: ['exam countdown', 'days left until exam', 'test date timer'],
      faqItems: [
        {
          question: 'Can I add multiple exam dates?',
          answer: 'Yes! You can add as many exam milestone dates as needed for your semester.',
        },
      ],
    },
  },
  {},
  ExamCountdownPage
);

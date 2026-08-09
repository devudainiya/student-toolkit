import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { StudyPlannerComponent } from '../../../components/study/StudyPlannerComponent';

const StudyPlannerPage: React.FC = () => {
  const tool = toolRegistry.getTool('study-planner')!;
  return (
    <ToolLayout tool={tool}>
      <StudyPlannerComponent />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: 'study-planner',
    slug: 'study-planner',
    name: 'Interactive Daily & Weekly Study Planner',
    shortDescription: 'Plan daily study routines, track task completion, and organize exam revision timetables.',
    category: 'study-tools',
    iconName: 'Calendar',
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: ['Study Blocks', 'Printable Schedule'],
    isPopular: true,
    estimatedTime: 'Instant',
    features: ['Custom study duration blocks', 'Progress tracking', 'Printable study schedule'],
    tags: ['study planner', 'daily study timetable', 'exam revision planner'],
    seo: {
      title: 'Free Study Planner Online - Create Daily Revision Timetable',
      metaDescription: 'Organize study sessions, schedule subject blocks, and track study productivity online.',
      keywords: ['study planner', 'revision timetable', 'daily study schedule'],
      faqItems: [
        {
          question: 'How long should a single study block be?',
          answer: 'Cognitive science recommends 45 to 60 minute focus blocks followed by a 5-10 minute break.',
        },
      ],
    },
  },
  {},
  StudyPlannerPage
);

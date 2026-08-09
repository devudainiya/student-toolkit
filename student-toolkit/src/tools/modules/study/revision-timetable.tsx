import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { StudyPlannerComponent } from '../../../components/study/StudyPlannerComponent';

const RevisionTimetablePage: React.FC = () => {
  const tool = toolRegistry.getTool('revision-timetable')!;
  return (
    <ToolLayout tool={tool}>
      <StudyPlannerComponent />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: 'revision-timetable',
    slug: 'revision-timetable',
    name: 'Exam Revision Timetable Planner',
    shortDescription: 'Plan structured exam revision schedules across subjects and topics.',
    category: 'study-tools',
    iconName: 'Clock',
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: ['Exam Revision', 'Timetable Generator'],
    estimatedTime: 'Instant',
    features: ['Subject revision blocks', 'Topic tracking', 'Printable timetable'],
    tags: ['revision timetable', 'exam timetable', 'study schedule planner'],
    seo: {
      title: 'Free Exam Revision Timetable Generator',
      metaDescription: 'Create a personalized exam revision schedule to prepare for upcoming tests.',
      keywords: ['revision timetable', 'exam planner', 'study timetable'],
      faqItems: [
        {
          question: 'How early should I start exam revision?',
          answer: 'Starting revision 4 to 6 weeks before finals allows balanced, stress-free preparation.',
        },
      ],
    },
  },
  {},
  RevisionTimetablePage
);

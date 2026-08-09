import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { AttendanceCalculatorComponent } from '../../../components/study/AttendanceCalculatorComponent';

const AttendanceCalculatorPage: React.FC = () => {
  const tool = toolRegistry.getTool('attendance-calculator')!;
  return (
    <ToolLayout tool={tool}>
      <AttendanceCalculatorComponent />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: 'attendance-calculator',
    slug: 'attendance-calculator',
    name: 'College Attendance & Bunk Threshold Calculator',
    shortDescription: 'Calculate how many lectures you can bunk or must attend to meet mandatory 75% or 80% limits.',
    category: 'study-tools',
    iconName: 'Percent',
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: ['Bunk Calculator', '75% Threshold Alert'],
    isPopular: true,
    estimatedTime: 'Instant',
    features: ['Safe bunk limit calculation', 'Attendance shortage warning', 'Configurable target percentages'],
    tags: ['attendance calculator', 'bunk calculator', '75 percent attendance calculator'],
    seo: {
      title: 'Free College Attendance & Bunk Calculator Online',
      metaDescription: 'Calculate how many lectures you can safely miss or must attend to satisfy college attendance criteria.',
      keywords: ['attendance calculator', 'bunk calculator', 'college attendance requirement'],
      faqItems: [
        {
          question: 'What happens if my attendance drops below 75%?',
          answer: 'Most universities issue an attendance shortage warning or bar students from taking final examinations.',
        },
      ],
    },
  },
  {},
  AttendanceCalculatorPage
);

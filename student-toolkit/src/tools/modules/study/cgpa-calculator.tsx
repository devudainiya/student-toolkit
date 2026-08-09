import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { CgpaCalculatorComponent } from '../../../components/study/CgpaCalculatorComponent';

const CgpaCalculatorPage: React.FC = () => {
  const tool = toolRegistry.getTool('cgpa-calculator')!;
  return (
    <ToolLayout tool={tool}>
      <CgpaCalculatorComponent />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: 'cgpa-calculator',
    slug: 'cgpa-calculator',
    name: 'College CGPA Calculator',
    shortDescription: 'Calculate college cumulative GPA and semester credit-weighted grade point average.',
    category: 'study-tools',
    iconName: 'Calculator',
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: ['Credit-Weighted', '4.0 / 10.0 Scale', 'Transcript Summary'],
    isPopular: true,
    estimatedTime: 'Instant',
    features: ['Course credit weighting', 'Supports 4.0 and 10.0 GPA scales', 'Printable transcript summary'],
    tags: ['cgpa calculator', 'gpa calculator', 'cumulative grade point average'],
    seo: {
      title: 'Free College CGPA Calculator - Calculate Semester GPA',
      metaDescription: 'Calculate semester and cumulative grade point average (CGPA) with credit weights online.',
      keywords: ['cgpa calculator', 'gpa calculator', 'college grade calculator'],
      faqItems: [
        {
          question: 'How is CGPA calculated?',
          answer: 'CGPA is calculated by dividing total credit points (credit hours × grade point) by total credit hours.',
        },
      ],
    },
  },
  {},
  CgpaCalculatorPage
);

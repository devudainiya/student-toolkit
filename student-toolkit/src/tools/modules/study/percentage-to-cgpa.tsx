import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { CgpaCalculatorComponent } from '../../../components/study/CgpaCalculatorComponent';

const PercentageToCgpaPage: React.FC = () => {
  const tool = toolRegistry.getTool('percentage-to-cgpa')!;
  return (
    <ToolLayout tool={tool}>
      <CgpaCalculatorComponent />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: 'percentage-to-cgpa',
    slug: 'percentage-to-cgpa',
    name: 'Percentage to CGPA Converter',
    shortDescription: 'Convert academic percentage marks into equivalent CGPA on 9.5 CBSE or 10.0 scale.',
    category: 'study-tools',
    iconName: 'RefreshCw',
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: ['CBSE 9.5 Scale', 'Instant Conversion'],
    estimatedTime: 'Instant',
    features: ['Percentage to CGPA conversion', '10-point and 4-point scales', 'Official board formulas'],
    tags: ['percentage to cgpa', 'cgpa to percentage', 'cbse cgpa converter'],
    seo: {
      title: 'Free Percentage to CGPA Converter Online',
      metaDescription: 'Convert percentage marks to equivalent CGPA on 9.5 or 10 point grading scale instantly.',
      keywords: ['percentage to cgpa', 'cgpa converter', 'percentage into cgpa'],
      faqItems: [
        {
          question: 'What is the CBSE formula to convert percentage to CGPA?',
          answer: 'The standard formula is Percentage = CGPA × 9.5.',
        },
      ],
    },
  },
  {},
  PercentageToCgpaPage
);

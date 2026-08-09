import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { FormulaSheetComponent } from '../../../components/study/FormulaSheetComponent';

const FormulaSheetGeneratorPage: React.FC = () => {
  const tool = toolRegistry.getTool('formula-sheet-generator')!;
  return (
    <ToolLayout tool={tool}>
      <FormulaSheetComponent />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: 'formula-sheet-generator',
    slug: 'formula-sheet-generator',
    name: 'STEM Formula Sheet & Equation Cheat Sheet',
    shortDescription: 'Search physics, chemistry, calculus, and engineering formulas with built-in variable calculators.',
    category: 'study-tools',
    iconName: 'BookOpen',
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: ['STEM Formulas', 'Live Calculations'],
    isPopular: true,
    estimatedTime: 'Instant',
    features: ['Physics, Chemistry & Math formulas', 'Live variable calculation', 'Searchable formula library'],
    tags: ['formula sheet generator', 'physics formula sheet', 'math formula cheat sheet'],
    seo: {
      title: 'Free STEM Formula Sheet Generator & Library',
      metaDescription: 'Search formulas across physics, chemistry, calculus, and calculate variables online.',
      keywords: ['formula sheet', 'physics formulas', 'math cheat sheet'],
      faqItems: [
        {
          question: 'Which subjects are covered in the formula sheet?',
          answer: 'Physics, Chemistry, Mathematics, Engineering, and Financial Mathematics.',
        },
      ],
    },
  },
  {},
  FormulaSheetGeneratorPage
);

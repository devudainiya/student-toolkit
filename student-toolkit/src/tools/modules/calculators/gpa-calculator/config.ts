import { ToolConfig } from '../../../../types';

export const gpaCalculatorConfig: ToolConfig = {
  id: 'gpa-calculator',
  slug: 'gpa-calculator',
  name: 'GPA Calculator & Semester Planner',
  shortDescription: 'Calculate college and high school cumulative or term GPA on 4.0/5.0 scales with weighted and target grade planners.',
  category: 'calculators',
  iconName: 'Calculator',
  version: '1.2.0',
  author: 'Student Toolkit Team',
  status: 'active',
  isPopular: true,
  isTrending: true,
  estimatedTime: 'Instant',
  features: [
    'Supports 4.0, 4.3 (Plus/Minus), and 5.0 Weighted scales',
    'Calculate Cumulative GPA across multiple semesters',
    'Target GPA Calculator to find required future grades',
    'Export grade report as PDF or CSV'
  ],
  tags: ['gpa', 'grades', 'college', 'semester', 'academic'],
  seo: {
    title: 'Free College GPA Calculator | Calculate Cumulative & Semester GPA',
    metaDescription: 'Calculate your college or high school GPA instantly. Supports 4.0 scale, letter grades, credit hours, weighted courses, and target GPA estimation.',
    keywords: ['gpa calculator', 'college gpa calculator', 'cumulative gpa calculator', '4.0 gpa scale', 'high school gpa calculator', 'target gpa planner'],
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'All Web Browsers',
    ratingValue: 4.95,
    ratingCount: 3240,
    faqItems: [
      {
        question: 'How is Cumulative GPA calculated?',
        answer: 'Cumulative GPA is calculated by multiplying the grade points earned for each course by its credit hours, summing all grade points, and dividing by the total credit hours attempted across all terms.'
      },
      {
        question: 'What is the difference between Weighted and Unweighted GPA?',
        answer: 'Unweighted GPA treats all courses equally on a 4.0 max scale. Weighted GPA awards extra points (up to 5.0) for Advanced Placement (AP), Honors, or IB courses.'
      }
    ]
  },
  howToSteps: [
    { step: 1, title: 'Select Grade Scale', text: 'Choose standard 4.0, 4.3 (+/-), or 5.0 weighted grade scale.' },
    { step: 2, title: 'Enter Course Details', text: 'Input course names, credit hours, and your expected or earned letter grades.' },
    { step: 3, title: 'View Immediate Results', text: 'Your Term GPA, total credits, and cumulative projection update instantly as you type.' }
  ]
};

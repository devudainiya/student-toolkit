import { ToolMetadata } from '../../../../types';
import { SITE_CONFIG } from '../../../../config/siteConfig';

export const toolMetadata: ToolMetadata = {
  title: 'Free Scientific & Function Calculator | Student Toolkit',
  slug: 'scientific-calculator',
  description: 'Instant, precise scientific calculator supporting trigonometry, logs, exponents, and expression history.',
  keywords: ['scientific calculator', 'math tool', 'college math', 'trig calculator', 'physics solver'],
  category: 'calculators',
  difficulty: 'Intermediate',
  author: 'Student Toolkit Team',
  publishDate: '2026-08-04',
  updatedDate: '2026-08-04',
  canonicalUrl: `${SITE_CONFIG.domain}/calculators/scientific-calculator`,
  breadcrumb: [
    { label: 'Home', url: '/' },
    { label: 'Calculators', url: '/calculators' },
    { label: 'Scientific Calculator', url: '/calculators/scientific-calculator' },
  ],
  faqs: [
    {
      question: 'Does this scientific calculator support both Degrees and Radians?',
      answer: 'Yes! Toggle between DEG and RAD mode at any time using the mode button at the top of the calculator.',
    },
    {
      question: 'How do memory buttons (MC, MR, M+, M-) work?',
      answer: 'M+ adds the current result to stored memory, M- subtracts it, MR recalls the memory value onto the display, and MC clears memory.',
    },
    {
      question: 'Can I copy previous calculations from the history panel?',
      answer: 'Yes, click any past calculation in the history panel to re-insert its result directly into your active display.',
    },
  ],
  relatedTools: ['gpa-calculator'],
  tags: ['calculator', 'scientific', 'trigonometry', 'math', 'algebra'],
  internalLinks: [
    {
      label: 'GPA Calculator',
      url: '/calculators/gpa-calculator',
      description: 'Calculate semester cumulative GPA and target grades.',
    },
  ],
};

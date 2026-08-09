import { ToolConfig } from '../../../../types';

export const wordCounterConfig: ToolConfig = {
  id: 'word-counter-analyzer',
  slug: 'word-counter-analyzer',
  name: 'Word Counter & Readability Analyzer',
  shortDescription: 'Count words, characters, sentences, paragraphs, reading speed, and analyze Flesch-Kincaid readability level.',
  category: 'writing-tools',
  iconName: 'PenTool',
  version: '1.0.0',
  author: 'Student Toolkit Team',
  status: 'active',
  isPopular: true,
  isTrending: true,
  estimatedTime: 'Instant',
  features: [
    'Real-time Word, Character, Sentence, and Paragraph counting',
    'Flesch-Kincaid Reading Ease & Grade Level scoring',
    'Estimated Reading Time and Speaking Time',
    'Top keyword density frequency analysis'
  ],
  tags: ['word count', 'character count', 'readability', 'essay', 'writing'],
  seo: {
    title: 'Free Word Counter & Readability Analyzer | Student Essay Tool',
    metaDescription: 'Check word count, character count, sentence length, and Flesch Reading Ease score instantly for essays, papers, and assignments.',
    keywords: ['word counter', 'character counter', 'essay word count', 'flesch kincaid readability', 'reading time calculator', 'keyword density checker'],
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'All Web Browsers',
    ratingValue: 4.92,
    ratingCount: 2150,
    faqItems: [
      {
        question: 'What is a good Flesch Reading Ease score for college essays?',
        answer: 'A Flesch Reading Ease score between 50 and 70 is ideal for academic and college-level papers, representing clear, professional academic prose.'
      }
    ]
  }
};

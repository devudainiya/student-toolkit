import { ToolConfig } from '../../../../types';

export const flashcardMakerConfig: ToolConfig = {
  id: 'flashcard-maker',
  slug: 'flashcard-maker',
  name: 'Interactive Flashcard Maker & Quiz Deck',
  shortDescription: 'Create, study, flip, and test flashcard decks with spaced-repetition performance tracking and JSON export.',
  category: 'study-tools',
  iconName: 'GraduationCap',
  version: '1.1.0',
  author: 'Student Toolkit Team',
  status: 'active',
  isPopular: true,
  isTrending: true,
  estimatedTime: 'Instant',
  features: [
    '3D Card Flip animation with keyboard navigation (Space/Arrows)',
    'Study & Quiz modes with pass/fail performance scoring',
    'Export and Import deck JSON files',
    'Preloaded starter deck for Biology/Medical, History, and CS'
  ],
  tags: ['flashcards', 'study deck', 'quiz', 'memorization', 'spaced repetition'],
  seo: {
    title: 'Free Interactive Flashcard Maker & Study Deck | Student Toolkit',
    metaDescription: 'Create digital study flashcards online. Flip cards, test your memory, track score, and export decks for exams.',
    keywords: ['flashcard maker', 'online flashcards', 'study flashcards', 'quiz deck maker', 'spaced repetition flashcards'],
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'All Web Browsers',
    ratingValue: 4.94,
    ratingCount: 1890,
  }
};

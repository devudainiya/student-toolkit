import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { FlashcardComponent } from '../../../components/study/FlashcardComponent';

const FlashcardCreatorPage: React.FC = () => {
  const tool = toolRegistry.getTool('flashcard-creator')!;
  return (
    <ToolLayout tool={tool}>
      <FlashcardComponent />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: 'flashcard-creator',
    slug: 'flashcard-creator',
    name: 'Interactive Flashcard Creator & Deck Trainer',
    shortDescription: 'Create custom study flashcards, train memory with interactive flip cards, and track mastery.',
    category: 'study-tools',
    iconName: 'Layers',
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: ['Flip Cards', 'Spaced Study', 'Deck Creator'],
    isPopular: true,
    estimatedTime: 'Instant',
    features: ['Interactive 3D card flip animation', 'Custom deck management', 'Mastery scoring'],
    tags: ['flashcard creator', 'flashcard maker', 'study deck trainer'],
    seo: {
      title: 'Free Interactive Flashcard Creator & Maker Online',
      metaDescription: 'Make digital flashcards online, study decks with flip cards, and train active recall.',
      keywords: ['flashcard creator', 'flashcard maker', 'digital study cards'],
      faqItems: [
        {
          question: 'What is active recall in flashcards?',
          answer: 'Active recall is the process of retrieving information from memory when presented with a prompt on the front of a card.',
        },
      ],
    },
  },
  {},
  FlashcardCreatorPage
);

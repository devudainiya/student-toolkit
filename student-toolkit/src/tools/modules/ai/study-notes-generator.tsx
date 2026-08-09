import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalAiTool } from '../../../components/ai/UniversalAiTool';
import { AiToolSpec } from '../../../engine/ai/types';

export const studyNotesSpec: AiToolSpec = {
  id: 'study-notes-generator',
  slug: 'study-notes-generator',
  name: 'AI Study Notes Generator',
  category: 'ai-tools',
  shortDescription: 'Transform raw lecture notes, transcripts, or textbook chapters into structured Cornell study guides.',
  iconName: 'BookOpen',
  badges: ['Cornell Method', 'Revision Ready'],
  systemInstruction:
    'You are a master study strategist. Turn the provided subject matter or rough notes into structured study notes following the Cornell Note-Taking system: Key Cues/Questions in column 1, Notes & Definitions in column 2, and a 2-sentence Summary at the end. Include flashcard Q&As.',
  userPromptTemplate:
    'Generate comprehensive study notes for the subject: "{subject}".\nNote Format: {format}\n\nRaw Course Material / Topic:\n"{sourceText}"',
  inputs: [
    {
      id: 'subject',
      label: 'Course / Subject Name',
      type: 'text',
      placeholder: 'e.g. Organic Chemistry / Macroeconomics',
      required: true,
    },
    {
      id: 'format',
      label: 'Note Layout Structure',
      type: 'select',
      defaultValue: 'Cornell Notes (Cues + Notes + Summary)',
      options: [
        { label: 'Cornell Notes (Cues + Notes + Summary)', value: 'Cornell Notes' },
        { label: 'Mind-Map Outline Hierarchy', value: 'Mind-Map Outline' },
        { label: 'Active Recall Question & Answer Sheets', value: 'Active Recall Q&A' },
      ],
    },
    {
      id: 'sourceText',
      label: 'Lecture Transcript or Material',
      type: 'textarea',
      placeholder: 'Paste raw lecture text, slide notes, or textbook chapter outline...',
      required: true,
    },
  ],
  seoKeywords: ['study notes generator', 'ai study guide maker', 'cornell notes generator'],
  faqs: [
    {
      question: 'What is the Cornell note-taking method?',
      answer: 'It divides notes into cues/questions, main notes, and a concluding summary for maximum study retention.',
    },
  ],
};

const StudyNotesGeneratorPage: React.FC = () => {
  const tool = toolRegistry.getTool('study-notes-generator')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalAiTool spec={studyNotesSpec} />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: studyNotesSpec.id,
    slug: studyNotesSpec.slug,
    name: studyNotesSpec.name,
    shortDescription: studyNotesSpec.shortDescription,
    category: studyNotesSpec.category,
    iconName: studyNotesSpec.iconName,
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: studyNotesSpec.badges,
    isPopular: true,
    estimatedTime: '3 sec',
    features: ['Cornell notes formatting', 'Key terminology extraction', 'Self-test Q&A list'],
    tags: studyNotesSpec.seoKeywords,
    seo: {
      title: 'Free AI Study Notes Generator - Create Cornell Guides',
      metaDescription: 'Convert lecture transcripts into clean Cornell study notes and flashcard sheets using AI.',
      keywords: studyNotesSpec.seoKeywords,
      faqItems: studyNotesSpec.faqs,
    },
  },
  {},
  StudyNotesGeneratorPage
);

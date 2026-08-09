import { TopicCluster, KeywordMap, BreadcrumbStep, RelatedToolSuggestion } from '../../types/seo';
import { CATEGORIES } from '../../config/categories';
import { SITE_CONFIG } from '../../config/siteConfig';

/**
 * 250+ Pages Topic Clusters Architecture
 * Groups page types into structured pillar hubs and cluster spokes.
 */
export const TOPIC_CLUSTERS: TopicCluster[] = [
  {
    id: 'tc-gpa-academic',
    pillarName: 'College GPA & Grade Calculators Cluster',
    pillarSlug: 'calculators',
    description: 'Pillar cluster covering all variations of high school, college, weighted, target, and cumulative GPA forecasting.',
    categoryId: 'calculators',
    primaryKeyword: 'college gpa calculator',
    subClusterToolIds: ['gpa-calculator', 'final-grade-calculator', 'target-gpa-calculator'],
    longTailVariations: [
      'how to calculate cumulative GPA',
      'weighted vs unweighted gpa formula',
      'what gpa do i need for deans list',
      '4.0 scale gpa conversion chart',
      'college grade point average predictor',
    ],
  },
  {
    id: 'tc-pdf-productivity',
    pillarName: 'Client-Side PDF Document Processing Hub',
    pillarSlug: 'pdf-tools',
    description: 'Privacy-first document suite for merging, compressing, converting, and OCR extracting text.',
    categoryId: 'pdf-tools',
    primaryKeyword: 'merge pdf files online free',
    subClusterToolIds: ['pdf-merger', 'pdf-compressor', 'pdf-to-text', 'pdf-rotator'],
    longTailVariations: [
      'combine multiple pdf files into one document',
      'compress pdf without losing quality free',
      'extract text from scanned pdf online',
      'rotate upside down pdf pages fast',
    ],
  },
  {
    id: 'tc-ai-essay-study',
    pillarName: 'AI Academic Writing & Study Synthesizer',
    pillarSlug: 'ai-tools',
    description: 'Gemini-driven study assistant for structuring research outlines, generating flashcards, and homework help.',
    categoryId: 'ai-tools',
    primaryKeyword: 'ai essay outline generator',
    subClusterToolIds: ['ai-essay-outliner', 'ai-flashcard-generator', 'ai-summary-tool'],
    longTailVariations: [
      'generate college essay outline automatically',
      'convert study notes into active recall flashcards',
      'summarize 10 page research paper with key takeaways',
      'ai homework tutor step by step explanation',
    ],
  },
  {
    id: 'tc-writing-citations',
    pillarName: 'Academic Citation & Readability Suite',
    pillarSlug: 'writing-tools',
    description: 'Tools for analyzing word count, readability levels (Flesch-Kincaid), and MLA/APA bibliographies.',
    categoryId: 'writing-tools',
    primaryKeyword: 'online word counter and readability',
    subClusterToolIds: ['word-counter', 'readability-analyzer', 'citation-generator'],
    longTailVariations: [
      'flesch kincaid readability grade calculator',
      'apa 7th edition citation maker online free',
      'mla 9th edition works cited entry generator',
    ],
  },
  {
    id: 'tc-study-time',
    pillarName: 'Student Study Planning & Focus Timers',
    pillarSlug: 'study-tools',
    description: 'Spaced repetition decks, Pomodoro focus loops, and exam study schedule planners.',
    categoryId: 'study-tools',
    primaryKeyword: 'pomodoro study timer with break sounds',
    subClusterToolIds: ['pomodoro-timer', 'spaced-repetition-deck', 'exam-planner'],
    longTailVariations: [
      'scientific 25 5 pomodoro study technique',
      'spaced repetition Leitner box flashcard schedule',
      'how to plan exam revision timetable 4 weeks before',
    ],
  },
];

/**
 * Keyword Mapping Database for Programmatic Pages
 */
export const KEYWORD_MAPS: Record<string, KeywordMap> = {
  'gpa-calculator': {
    primaryKeyword: 'college gpa calculator',
    secondaryKeywords: ['gpa predictor', 'cumulative grade point average', 'target gpa planner', 'semester grade calculator'],
    lsiKeywords: ['letter grades to percentage', 'credit hours weight', 'dean list minimum gpa', 'pass fail grade impact'],
    searchIntent: 'transactional',
    targetSearchVolume: '450k/mo',
    competition: 'medium',
  },
  'pdf-merger': {
    primaryKeyword: 'merge pdf files online free',
    secondaryKeywords: ['combine pdfs', 'pdf joiner', 'merge multiple pdf documents', 'secure pdf merger'],
    lsiKeywords: ['drag and drop pdf files', 'no sign up required', 'client side processing', 'page ordering'],
    searchIntent: 'transactional',
    targetSearchVolume: '600k/mo',
    competition: 'high',
  },
  'ai-essay-outliner': {
    primaryKeyword: 'ai essay outline generator',
    secondaryKeywords: ['essay structure generator', 'argumentative essay outline', 'thesis statement helper', 'research paper outliner'],
    lsiKeywords: ['introduction paragraph hook', 'body paragraph topic sentence', 'conclusion synthesis', 'gemini 3.6 ai'],
    searchIntent: 'informational',
    targetSearchVolume: '110k/mo',
    competition: 'low',
  },
};

/**
 * Programmatic Breadcrumb Step Generator
 */
export function generateBreadcrumbsForTool(
  toolName: string,
  toolSlug: string,
  categoryId: string
): BreadcrumbStep[] {
  const category = CATEGORIES[categoryId];
  return [
    { name: 'Home', url: '/', position: 1 },
    {
      name: category ? category.name : categoryId,
      url: `/${category ? category.slug : categoryId}`,
      position: 2,
    },
    {
      name: toolName,
      url: `/${category ? category.slug : categoryId}/${toolSlug}`,
      position: 3,
    },
  ];
}

/**
 * Internal Linking Strategy Algorithm
 * Calculates internal anchor link relevance and distribution across 250+ pages
 */
export function getInternalLinkingStrategy(currentToolId: string): {
  clusterHubUrl: string;
  clusterHubLabel: string;
  suggestedAnchors: string[];
  topicCluster?: TopicCluster;
} {
  const cluster = TOPIC_CLUSTERS.find((tc) => tc.subClusterToolIds.includes(currentToolId));

  if (!cluster) {
    return {
      clusterHubUrl: '/',
      clusterHubLabel: 'Browse All Academic Student Tools',
      suggestedAnchors: [
        'Explore 250+ student calculators and PDF tools',
        'Calculate your college grade point average',
        'Outline research essays with Gemini AI',
      ],
    };
  }

  const category = CATEGORIES[cluster.categoryId];
  return {
    clusterHubUrl: `/${category ? category.slug : cluster.categoryId}`,
    clusterHubLabel: cluster.pillarName,
    suggestedAnchors: [
      `Check out the complete ${cluster.pillarName}`,
      `Use our free ${cluster.primaryKeyword} for fast results`,
      `Learn ${cluster.longTailVariations[0] || 'more study techniques'}`,
    ],
    topicCluster: cluster,
  };
}

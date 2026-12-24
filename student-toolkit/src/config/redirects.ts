/**
 * Old tool URLs -> where visitors (and search engines) should go now.
 * Used by the server (real HTTP 301 redirects) and by the router (client-side fallback).
 * When you merge or remove a tool, add its old path here instead of leaving a broken link.
 */
export const TOOL_REDIRECTS: Record<string, string> = {
  '/writing-tools/word-counter-analyzer': '/writing-tools/word-counter',
  '/writing-tools/sentence-counter': '/writing-tools/word-counter',
  '/writing-tools/paragraph-counter': '/writing-tools/word-counter',
  '/writing-tools/remove-extra-spaces': '/writing-tools/text-cleaner',
  '/study-tools/flashcard-creator': '/study-tools/flashcard-maker',
  '/study-tools/random-question-picker': '/study-tools',
  '/pdf-tools/pdf-utility-hub': '/pdf-tools',
  '/ai-tools/quiz-generator': '/study-tools/test-generator',
  '/ai-tools/question-generator': '/study-tools/test-generator',
  '/calculators/bmi-calculator': '/calculators',
  '/calculators/gst-calculator': '/calculators',
};

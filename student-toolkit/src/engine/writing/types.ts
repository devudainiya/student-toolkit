export type WritingToolMode =
  | 'word-counter'
  | 'character-counter'
  | 'sentence-counter'
  | 'paragraph-counter'
  | 'case-converter'
  | 'text-cleaner'
  | 'duplicate-line-remover'
  | 'remove-extra-spaces'
  | 'markdown-converter'
  | 'html-formatter'
  | 'json-formatter'
  | 'xml-formatter'
  | 'custom-transform';

export interface WritingStats {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  readingTimeMinutes: number;
  speakingTimeMinutes: number;
  fleschKincaidScore: number;
  fleschKincaidGrade: string;
}

export interface WritingSuggestion {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  actionLabel?: string;
}

export interface WritingPreset {
  id: string;
  title: string;
  description?: string;
  text: string;
}

export interface WritingOptionConfig {
  id: string;
  label: string;
  type: 'select' | 'checkbox' | 'text';
  defaultValue: any;
  options?: Array<{ label: string; value: string }>;
}

export interface WritingToolSpec {
  id: string;
  slug: string;
  name: string;
  category: 'writing-tools';
  shortDescription: string;
  longDescription?: string;
  iconName: string;
  badges?: string[];
  mode: WritingToolMode;
  defaultText?: string;
  presets?: WritingPreset[];
  seoKeywords: string[];
  faqs?: Array<{ question: string; answer: string }>;
  options?: WritingOptionConfig[];
  transformFn?: (
    input: string,
    options: Record<string, any>
  ) => {
    output: string;
    stats?: Partial<WritingStats>;
    suggestions?: WritingSuggestion[];
    meta?: any;
  };
}

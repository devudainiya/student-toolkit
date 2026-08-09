import { WritingStats, WritingSuggestion } from './types';

export function calculateWritingStats(text: string): WritingStats {
  if (!text || text.trim().length === 0) {
    return {
      words: 0,
      characters: 0,
      charactersNoSpaces: 0,
      sentences: 0,
      paragraphs: 0,
      lines: 0,
      readingTimeMinutes: 0,
      speakingTimeMinutes: 0,
      fleschKincaidScore: 100,
      fleschKincaidGrade: 'N/A',
    };
  }

  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, '').length;
  
  // Word count calculation
  const wordsArray = text.trim().split(/\s+/).filter(Boolean);
  const words = wordsArray.length;

  // Sentences calculation
  const sentencesArray = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  const sentences = Math.max(1, sentencesArray.length);

  // Paragraphs
  const paragraphsArray = text.split(/\n\s*\n/).filter((p) => p.trim().length > 0);
  const paragraphs = Math.max(1, paragraphsArray.length);

  // Lines
  const lines = text.split('\n').length;

  // Reading time (avg 200 wpm) & Speaking time (avg 130 wpm)
  const readingTimeMinutes = Math.ceil((words / 200) * 10) / 10;
  const speakingTimeMinutes = Math.ceil((words / 130) * 10) / 10;

  // Syllables estimation
  let totalSyllables = 0;
  wordsArray.forEach((word) => {
    totalSyllables += countSyllables(word);
  });

  // Flesch-Kincaid Reading Ease = 206.835 - 1.015 * (total words / total sentences) - 84.6 * (total syllables / total words)
  const avgWordsPerSentence = words / sentences;
  const avgSyllablesPerWord = words > 0 ? totalSyllables / words : 1;
  const fleschKincaidScore = Math.max(
    0,
    Math.min(100, Math.round(206.835 - 1.015 * avgWordsPerSentence - 84.6 * avgSyllablesPerWord))
  );

  let fleschKincaidGrade = '5th Grade (Very Easy)';
  if (fleschKincaidScore < 30) fleschKincaidGrade = 'College Graduate (Very Difficult)';
  else if (fleschKincaidScore < 50) fleschKincaidGrade = 'College Undergraduate (Difficult)';
  else if (fleschKincaidScore < 60) fleschKincaidGrade = 'High School (Fairly Difficult)';
  else if (fleschKincaidScore < 70) fleschKincaidGrade = '8th-9th Grade (Plain English)';
  else if (fleschKincaidScore < 80) fleschKincaidGrade = '7th Grade (Fairly Easy)';
  else if (fleschKincaidScore < 90) fleschKincaidGrade = '6th Grade (Easy)';

  return {
    words,
    characters,
    charactersNoSpaces,
    sentences,
    paragraphs,
    lines,
    readingTimeMinutes,
    speakingTimeMinutes,
    fleschKincaidScore,
    fleschKincaidGrade,
  };
}

function countSyllables(word: string): number {
  word = word.toLowerCase().replace(/[^a-z]/g, '');
  if (word.length <= 3) return 1;
  word = word.replace(/(?:meaningful|ed|es|e)$/, '');
  const matches = word.match(/[aeiouy]{1,2}/g);
  return matches ? Math.max(1, matches.length) : 1;
}

export function generateWritingSuggestions(text: string, stats: WritingStats): WritingSuggestion[] {
  const suggestions: WritingSuggestion[] = [];

  if (!text || text.trim().length === 0) {
    return [
      {
        id: 'empty',
        type: 'info',
        title: 'Ready for Analysis',
        message: 'Paste or type text above to generate live statistics and readability insights.',
      },
    ];
  }

  // Check word length
  if (stats.words < 50) {
    suggestions.push({
      id: 'short-text',
      type: 'info',
      title: 'Short Text Excerpt',
      message: 'Add more paragraphs for a more comprehensive readability and vocabulary analysis.',
    });
  }

  // Long sentence detection
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  const longSentences = sentences.filter((s) => s.trim().split(/\s+/).length > 25);
  if (longSentences.length > 0) {
    suggestions.push({
      id: 'long-sentences',
      type: 'warning',
      title: 'Long Sentences Detected',
      message: `Found ${longSentences.length} sentence(s) with over 25 words. Consider breaking them up for better readability.`,
    });
  }

  // Duplicate spaces detection
  if (/ {2,}/.test(text)) {
    suggestions.push({
      id: 'extra-spaces',
      type: 'warning',
      title: 'Consecutive Extra Spaces',
      message: 'Detected double or multiple spaces between words. Use the "Remove Extra Spaces" tool option to clean it.',
    });
  }

  // Duplicate lines detection
  const lines = text.split('\n');
  const uniqueLines = new Set(lines.map((l) => l.trim()));
  if (lines.length > 3 && uniqueLines.size < lines.length) {
    suggestions.push({
      id: 'duplicate-lines',
      type: 'info',
      title: 'Repeated Lines Detected',
      message: `Detected ${lines.length - uniqueLines.size} repeated line(s). Use "Duplicate Line Remover" to trim.`,
    });
  }

  // Passive voice heuristics
  const passiveMatches = text.match(/\b(am|is|are|was|were|be|been|being)\s+\w+ed\b/gi);
  if (passiveMatches && passiveMatches.length > 2) {
    suggestions.push({
      id: 'passive-voice',
      type: 'info',
      title: 'Passive Voice Phrases',
      message: `Found approx ${passiveMatches.length} passive voice constructs (e.g. "${passiveMatches[0]}"). Active voice is often clearer for academic writing.`,
    });
  }

  if (suggestions.length === 0) {
    suggestions.push({
      id: 'great-job',
      type: 'success',
      title: 'Excellent Readability',
      message: 'No formatting defects detected! Sentence structure and spacing look clean.',
    });
  }

  return suggestions;
}

export function convertCase(text: string, caseType: string): string {
  if (!text) return '';
  switch (caseType) {
    case 'uppercase':
      return text.toUpperCase();
    case 'lowercase':
      return text.toLowerCase();
    case 'titlecase':
      return text.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substring(1).toLowerCase());
    case 'sentencecase':
      return text
        .toLowerCase()
        .replace(/(^\s*|\.\s*)[a-z]/g, (letter) => letter.toUpperCase());
    case 'camelcase':
      return text
        .toLowerCase()
        .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase());
    case 'snakecase':
      return text
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '');
    case 'kebabcase':
      return text
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
    default:
      return text;
  }
}

export function cleanText(text: string, opts: { stripHtml?: boolean; removePunctuation?: boolean; trimWhitespace?: boolean }): string {
  let result = text;
  if (opts.stripHtml) {
    result = result.replace(/<[^>]*>?/gm, '');
  }
  if (opts.removePunctuation) {
    result = result.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"'’‘“”]/g, '');
  }
  if (opts.trimWhitespace) {
    result = result.replace(/\s+/g, ' ').trim();
  }
  return result;
}

export function removeDuplicateLines(text: string, caseSensitive: boolean = false): string {
  const lines = text.split('\n');
  const seen = new Set<string>();
  const result: string[] = [];

  for (const line of lines) {
    const key = caseSensitive ? line : line.toLowerCase().trim();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(line);
    }
  }
  return result.join('\n');
}

export function removeExtraSpaces(text: string): string {
  return text
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .filter((line, i, arr) => line.length > 0 || (i > 0 && arr[i - 1].length > 0))
    .join('\n');
}

export function formatJson(text: string, indent: number = 2): { output: string; isValid: boolean; error?: string } {
  try {
    const parsed = JSON.parse(text);
    return { output: JSON.stringify(parsed, null, indent), isValid: true };
  } catch (err: any) {
    return { output: text, isValid: false, error: err.message || 'Invalid JSON syntax' };
  }
}

export function formatXml(xmlText: string, indentSpaces: number = 2): { output: string; isValid: boolean; error?: string } {
  try {
    let formatted = '';
    let indent = '';
    const tab = ' '.repeat(indentSpaces);
    xmlText.split(/>\s*</).forEach((node) => {
      if (node.match(/^\/\w/)) indent = indent.substring(tab.length);
      formatted += indent + '<' + node + '>\r\n';
      if (node.match(/^<?\w[^>]*[^\/]$/)) indent += tab;
    });
    const output = formatted.substring(1, formatted.length - 3).trim();
    return { output, isValid: true };
  } catch (err: any) {
    return { output: xmlText, isValid: false, error: 'Could not format XML string.' };
  }
}

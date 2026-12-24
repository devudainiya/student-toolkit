/**
 * Helpers for the AI Mock Test Generator: tolerant parsing of AI replies,
 * per-topic statistics, attempt history (kept in the visitor's own browser) and share text.
 */

export interface RawAiQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation?: string;
  topic?: string;
}

/** A reply is only used if it is a complete question: text, exactly 4 options and a valid answer key. */
export function isValidRawQuestion(q: any): q is RawAiQuestion {
  return (
    q &&
    typeof q.question === 'string' &&
    q.question.trim().length >= 10 &&
    Array.isArray(q.options) &&
    q.options.length === 4 &&
    q.options.every((o: unknown) => typeof o === 'string' && o.trim().length > 0) &&
    typeof q.correctAnswer === 'string' &&
    ['A', 'B', 'C', 'D'].includes(q.correctAnswer.trim().toUpperCase().charAt(0))
  );
}

/**
 * Parses the AI reply into a list of question objects. If the reply was cut off in the middle
 * (a long test), every complete question before the cut is still recovered.
 */
export function parseQuestionJson(raw: string): any[] {
  const text = (raw || '').replace(/```json/gi, '').replace(/```/g, '').trim();
  try {
    const v = JSON.parse(text);
    if (Array.isArray(v)) return v;
  } catch {
    /* fall through to recovery */
  }
  const out: any[] = [];
  const first = text.indexOf('[');
  if (first < 0) return out;
  let depth = 0;
  let start = -1;
  let inStr = false;
  let esc = false;
  for (let i = first; i < text.length; i++) {
    const ch = text[i];
    if (inStr) {
      if (esc) esc = false;
      else if (ch === '\\') esc = true;
      else if (ch === '"') inStr = false;
      continue;
    }
    if (ch === '"') inStr = true;
    else if (ch === '{') {
      if (depth === 0) start = i;
      depth++;
    } else if (ch === '}') {
      depth--;
      if (depth === 0 && start >= 0) {
        try {
          out.push(JSON.parse(text.slice(start, i + 1)));
        } catch {
          /* skip a broken object */
        }
        start = -1;
      }
    }
  }
  return out;
}

export interface TopicStat {
  topic: string;
  total: number;
  attempted: number;
  correct: number;
  accuracy: number; // 0-100, of attempted questions
  avgSec: number; // average seconds per question in this topic
}

export function computeTopicStats(
  questions: { topic?: string; correctAnswer: string }[],
  answers: Record<number, string>,
  timeSpentMs: Record<number, number>
): TopicStat[] {
  const map = new Map<string, { total: number; attempted: number; correct: number; ms: number }>();
  questions.forEach((q, i) => {
    const key = (q.topic || 'General').trim() || 'General';
    const t = map.get(key) || { total: 0, attempted: 0, correct: 0, ms: 0 };
    t.total += 1;
    t.ms += timeSpentMs[i] || 0;
    if (answers[i]) {
      t.attempted += 1;
      if (answers[i] === q.correctAnswer) t.correct += 1;
    }
    map.set(key, t);
  });
  return Array.from(map.entries())
    .map(([topic, t]) => ({
      topic,
      total: t.total,
      attempted: t.attempted,
      correct: t.correct,
      accuracy: t.attempted ? Math.round((t.correct / t.attempted) * 100) : 0,
      avgSec: t.total ? Math.round(t.ms / t.total / 1000) : 0,
    }))
    .sort((a, b) => a.accuracy - b.accuracy);
}

export interface HistoryEntry {
  id: string;
  examId: string;
  exam: string;
  date: number;
  score: number;
  maxScore: number;
  percentage: number;
  accuracy: number;
  correct: number;
  total: number;
}

const HISTORY_KEY = 'st_mock_history_v1';

export function loadHistory(): HistoryEntry[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveHistory(entry: HistoryEntry): HistoryEntry[] {
  const next = [entry, ...loadHistory()].slice(0, 30);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  } catch {
    /* storage may be full or blocked: ignore */
  }
  return next;
}

export function buildShareText(exam: string, score: number, maxScore: number, percentage: number, accuracy: number): string {
  return `I scored ${score}/${maxScore} (${percentage}%) with ${accuracy}% accuracy in a free ${exam} mock test on PadhakuKit. Try it yourself:`;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  category?: string;
  known?: boolean;
}

export interface FlashcardDeck {
  id: string;
  title: string;
  description: string;
  cards: Flashcard[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation?: string;
}

export interface StudyTask {
  id: string;
  subject: string;
  topic: string;
  durationMinutes: number;
  completed: boolean;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
}

export interface StemFormula {
  id: string;
  category: 'Physics' | 'Chemistry' | 'Mathematics' | 'Engineering' | 'Finance';
  name: string;
  formula: string;
  variables: Array<{ symbol: string; label: string; unit: string }>;
  calculate?: (inputs: Record<string, number>) => number;
  notes?: string;
}

export interface CourseGradeInput {
  id: string;
  courseName: string;
  credits: number;
  gradePoint: number;
  letterGrade?: string;
}

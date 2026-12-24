import type { MockExamPage } from '../data/mockExamPages';

/** Text shared by the page itself and by the build step that pre-renders it for search engines. */
export interface ExamInfoLite {
  id: string;
  name: string;
  defaultQuestions: number;
  defaultTimeMins: number;
  defaultPositiveMarks: number;
  defaultNegativeMarks: number;
}

export function examPageMeta(page: MockExamPage, exam: ExamInfoLite) {
  const marking = `+${exam.defaultPositiveMarks}${exam.defaultNegativeMarks ? ` / ${exam.defaultNegativeMarks}` : ', no negative marking'}`;
  return {
    title: `${page.shortName} Mock Test - Free AI Practice Tests with Solutions`,
    description: `Free ${page.shortName} mock test with timer, negative marking, topic analysis and a solution for every question. AI-written practice questions, no sign-up.`,
    h1: `${page.shortName} Mock Test: Free AI Practice Tests`,
    marking,
    faqs: [
      {
        question: `Is this ${page.shortName} mock test free?`,
        answer: 'Yes. There is no sign-up and no payment. To keep it free for everyone, each visitor can generate a limited number of tests per hour.',
      },
      {
        question: `Are these real ${page.shortName} question papers?`,
        answer: `No. The questions are written by AI in the style of ${page.shortName}. They are practice questions, not official past papers, so check the official notification for the exact pattern.`,
      },
      {
        question: 'Can I change the number of questions or the time?',
        answer: `Yes. A test starts with ${exam.defaultQuestions} questions in ${exam.defaultTimeMins} minutes (${marking} marking), and you can change all of these before you start.`,
      },
    ],
  };
}

import { GlossaryTerm } from '../types';

export class GlossaryRegistryEngine {
  private terms: GlossaryTerm[] = [
    {
      id: 'term-cgpa',
      term: 'Cumulative Grade Point Average (CGPA)',
      slug: 'cumulative-grade-point-average',
      category: 'calculators',
      shortDefinition: 'The overall average grade score achieved by a student across all completed semesters in school or university.',
      fullDefinition: 'Cumulative Grade Point Average (CGPA) is an academic metric used by high schools and universities globally to quantify overall student academic performance. Unlike GPA which reflects a single semester, CGPA aggregates grade points across all completed terms weighted by credit hours.',
      formula: 'CGPA = ∑ (Grade Points × Course Credits) / ∑ Total Course Credits',
      exampleUsage: 'A student with 3.8 GPA in Term 1 (15 credits) and 3.6 GPA in Term 2 (15 credits) has a Cumulative Grade Point Average of 3.70 across 30 total credits.',
      relatedToolIds: ['cgpa-calculator', 'target-gpa-calculator', 'gpa-planner'],
      relatedTermIds: ['term-gpa', 'term-weighted-gpa', 'term-credit-hour'],
      faqs: [
        {
          question: 'What is the difference between GPA and CGPA?',
          answer: 'GPA (Grade Point Average) measures academic performance for a single term or semester, while CGPA (Cumulative GPA) measures performance across your entire academic program duration.',
        },
        {
          question: 'Is a 3.5 CGPA considered good in college?',
          answer: 'Yes, a 3.5 CGPA typically corresponds to an A- average, qualifying students for Dean\'s List honors and competitive graduate school admissions.',
        },
      ],
    },
    {
      id: 'term-pomodoro',
      term: 'Pomodoro Technique',
      slug: 'pomodoro-technique',
      category: 'study-tools',
      shortDefinition: 'A time management method based on 25-minute focused study sprints separated by 5-minute short breaks.',
      fullDefinition: 'Developed by Francesco Cirillo in the late 1980s, the Pomodoro Technique uses a timer to break study sessions into intervals (traditionally 25 minutes in length), separated by short breaks. This structure leverages cognitive focus cycles and prevents mental fatigue.',
      formula: '1 Pomodoro Cycle = 25m Focus + 5m Short Break | 4 Cycles = 1 Long Break (15-30m)',
      exampleUsage: 'During finals week, Alex completed 8 Pomodoro cycles to review 4 chapters of Organic Chemistry without feeling burnout.',
      relatedToolIds: ['pomodoro-timer', 'flashcard-creator'],
      relatedTermIds: ['term-active-recall', 'term-spaced-repetition'],
      faqs: [
        {
          question: 'Can I change Pomodoro session length to 50 minutes?',
          answer: 'Yes! The 50/10 Pomodoro variation is popular for complex STEM problem solving or long essay writing sessions.',
        },
      ],
    },
    {
      id: 'term-ocr',
      term: 'Optical Character Recognition (OCR)',
      slug: 'optical-character-recognition',
      category: 'pdf-tools',
      shortDefinition: 'Technology that converts scanned document images or PDFs into searchable and editable digital text.',
      fullDefinition: 'Optical Character Recognition (OCR) analyzes document bitmap images, identifies letter and numerical patterns using pattern matching or deep learning, and outputs digital text. It enables full-text search, copy-pasting, and AI summarizing on scanned lecture slides and textbook pages.',
      formula: 'Image Bitmap Input -> Preprocessing -> Pattern Detection -> Digital Unicode Text',
      exampleUsage: 'The student ran OCR on scanned 19th-century history articles to easily copy citations into their thesis bibliography.',
      relatedToolIds: ['ocr-text-extractor', 'pdf-text-extractor', 'pdf-merger'],
      relatedTermIds: ['term-pdf', 'term-plagiarism-index'],
      faqs: [
        {
          question: 'Does OCR preserve document formatting?',
          answer: 'Modern OCR engines attempt to preserve paragraph spacing, headings, and tables while extracting Unicode text.',
        },
      ],
    },
    {
      id: 'term-active-recall',
      term: 'Active Recall',
      slug: 'active-recall',
      category: 'study-tools',
      shortDefinition: 'A learning strategy that involves actively stimulating memory retrieval during the learning process.',
      fullDefinition: 'Active recall involves retrieving information from memory through testing or questioning rather than passively re-reading notes or textbooks. Research consistently proves active recall produces stronger neural connections and long-term retention.',
      formula: 'Information Input -> Question Prompt -> Active Retrieval from Memory -> Self-Correction',
      exampleUsage: 'Instead of re-reading Chapter 4, Sarah used flashcard prompts to practice active recall before her midterm.',
      relatedToolIds: ['flashcard-creator', 'pomodoro-timer'],
      relatedTermIds: ['term-pomodoro', 'term-spaced-repetition'],
    },
  ];

  public getAll(): GlossaryTerm[] {
    return this.terms;
  }

  public getBySlug(slug: string): GlossaryTerm | undefined {
    return this.terms.find((t) => t.slug === slug);
  }

  public getByCategory(cat: string): GlossaryTerm[] {
    return this.terms.filter((t) => t.category === cat);
  }
}

export const glossaryRegistry = new GlossaryRegistryEngine();

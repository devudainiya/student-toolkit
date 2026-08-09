import { BestToolsCollection } from '../types';

export class BestToolsRegistryEngine {
  private collections: BestToolsCollection[] = [
    {
      id: 'best-gpa-calculators',
      slug: 'best-free-gpa-calculators-for-college-students',
      title: 'Top 5 Best Free GPA Calculators for College Students (2026)',
      subtitle: 'Ranked and tested for accuracy, weighted credit support, and ease of use.',
      category: 'calculators',
      targetAudience: 'High School & University Students',
      updatedYear: 2026,
      description: 'Maintaining a target GPA requires accurate planning. We benchmarked the top GPA calculators across college credit weighting, semester target forecasting, and mobile usability.',
      items: [
        {
          rank: 1,
          toolId: 'cgpa-calculator',
          customTitle: 'Student Toolkit CGPA Calculator',
          highlightBadge: '#1 Rated Overall',
          verdictSummary: 'The undisputed top choice. Features instant real-time credit weighting, custom letter grade scale configuration, and printable PDF transcript summary generation.',
          pros: [
            '100% Free with zero registration forced',
            'Supports both 4.0 and custom grade point scales',
            'Exports clean PDF summary reports',
          ],
          cons: ['None observed during benchmarking'],
        },
        {
          rank: 2,
          toolId: 'attendance-calculator',
          customTitle: 'College Attendance & Bunk Safety Calculator',
          highlightBadge: 'Best for Attendance Tracking',
          verdictSummary: 'Calculates exact minimum required attendance percentages (e.g. 75%) and tells you safely how many lectures you can miss.',
          pros: [
            'Includes "Safe Bunk" cushion metrics',
            'Real-time percentage alerts',
          ],
          cons: ['Requires manual input of total conducted lectures'],
        },
      ],
      faqs: [
        {
          question: 'How do you benchmark these GPA tools?',
          answer: 'We test math precision across 100 sample course transcripts, verify credit weighting accuracy, inspect mobile responsiveness, and check for hidden paywalls.',
        },
      ],
    },
    {
      id: 'best-ai-study-tools',
      slug: 'best-ai-study-and-writing-tools',
      title: 'Best AI Tools for Essay Outlining & Flashcard Revision (2026)',
      subtitle: 'Boost study efficiency with server-side Gemini 3.6 Flash AI tools.',
      category: 'ai-tools',
      targetAudience: 'College Undergrads & Postgrad Researchers',
      updatedYear: 2026,
      description: 'AI technology has revolutionized study routines. Here are the top tested AI assistants for creating essay outlines, summarizing research papers, and generating flashcard decks.',
      items: [
        {
          rank: 1,
          toolId: 'ai-essay-outliner',
          customTitle: 'Gemini 3.6 Flash Essay Outliner',
          highlightBadge: 'Top AI Writing Tool',
          verdictSummary: 'Generates rigorous academic essay outlines with thesis statements, body paragraph evidence prompts, and conclusion summaries in under 5 seconds.',
          pros: ['Generates complete Roman numeral academic structures', 'Fast response speed'],
          cons: ['User should double-check primary literature sources'],
        },
      ],
      faqs: [
        {
          question: 'Are these AI tools free for students?',
          answer: 'Yes! Student Toolkit provides generous free daily AI usage powered by server-side Gemini models.',
        },
      ],
    },
  ];

  public getAll(): BestToolsCollection[] {
    return this.collections;
  }

  public getBySlug(slug: string): BestToolsCollection | undefined {
    return this.collections.find((c) => c.slug === slug);
  }
}

export const bestToolsRegistry = new BestToolsRegistryEngine();

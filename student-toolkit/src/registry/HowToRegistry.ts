import { HowToGuide } from '../types';

export class HowToRegistryEngine {
  private guides: HowToGuide[] = [
    {
      id: 'howto-calculate-cgpa',
      title: 'How to Calculate Your Semester CGPA Step-by-Step',
      slug: 'how-to-calculate-semester-cgpa',
      targetOutcome: 'Accurately calculate your weighted semester GPA and cumulative academic grade standing.',
      category: 'calculators',
      estimatedTime: '3 Minutes',
      difficulty: 'Beginner',
      steps: [
        {
          stepNumber: 1,
          title: 'List All Courses and Letter Grades',
          description: 'Gather your syllabus or university grade portal records for the current semester. Note down the letter grade (A, B+, C, etc.) achieved in each enrolled course.',
          proTip: 'Verify if your university uses a 4.0 scale (A = 4.0, B = 3.0) or a 4.33 scale (A+ = 4.33).',
        },
        {
          stepNumber: 2,
          title: 'Identify Credit Hours Per Course',
          description: 'Find the credit weight for each class (e.g., Organic Chemistry Lab = 4 credits, General Seminar = 1 credit).',
          proTip: 'Higher credit courses impact your cumulative GPA significantly more than 1-credit labs.',
        },
        {
          stepNumber: 3,
          title: 'Multiply Grade Points by Credit Hours',
          description: 'For each course, multiply the numerical grade point value by the credit count to calculate total quality points.',
          proTip: 'Example: 4.0 (Grade A) × 3 credits = 12 Quality Points.',
        },
        {
          stepNumber: 4,
          title: 'Divide Total Quality Points by Total Credits',
          description: 'Sum all quality points across all courses and divide by the total sum of credit hours.',
          proTip: 'Use our free interactive College CGPA Calculator tool below to run this automatically in seconds.',
        },
      ],
      embeddedToolId: 'cgpa-calculator',
      relatedToolIds: ['cgpa-calculator', 'attendance-calculator'],
      author: 'Academic Advisory Board',
      updatedDate: '2026-08-01',
    },
    {
      id: 'howto-outline-essay-ai',
      title: 'How to Generate a Thesis & Essay Outline in 5 Minutes with AI',
      slug: 'how-to-outline-essay-with-ai',
      targetOutcome: 'Transform a complex essay topic into a logical, structured 5-paragraph or research outline.',
      category: 'ai-tools',
      estimatedTime: '5 Minutes',
      difficulty: 'Beginner',
      steps: [
        {
          stepNumber: 1,
          title: 'Formulate Your Core Essay Topic or Thesis Premise',
          description: 'State your main argument or prompt topic clearly (e.g., "The economic impact of renewable energy subsidies on urban infrastructure").',
        },
        {
          stepNumber: 2,
          title: 'Select Target Word Count and Format',
          description: 'Choose your required academic format (e.g., Argumentative 1500-word essay, Literature Review, or Analytical Paper).',
        },
        {
          stepNumber: 3,
          title: 'Run the AI Essay Outliner Engine',
          description: 'Pass your topic to the Gemini 3.6 Flash AI essay outliner tool to generate structured Roman numeral sections (I. Introduction, II. Supporting Arguments, III. Counter-arguments, IV. Conclusion).',
          proTip: 'Ensure you review generated bullet points and incorporate primary source quotes.',
        },
      ],
      embeddedToolId: 'ai-essay-outliner',
      relatedToolIds: ['ai-essay-outliner', 'word-counter'],
      author: 'Dr. Marcus Vance',
      updatedDate: '2026-08-02',
    },
  ];

  public getAll(): HowToGuide[] {
    return this.guides;
  }

  public getBySlug(slug: string): HowToGuide | undefined {
    return this.guides.find((g) => g.slug === slug);
  }
}

export const howToRegistry = new HowToRegistryEngine();

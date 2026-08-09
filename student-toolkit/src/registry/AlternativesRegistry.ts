import { ToolAlternative } from '../types';

export class AlternativesRegistryEngine {
  private alternatives: ToolAlternative[] = [
    {
      id: 'alt-grammarly',
      toolSlug: 'grammarly-alternative-ai-outliner',
      toolName: 'Student Toolkit AI Essay & Grammar Suite',
      originalToolName: 'Grammarly Premium',
      isFree: true,
      rating: 4.9,
      keyFeatures: [
        '100% Free AI Grammar & Essay Outliner',
        'No monthly $12 subscription required',
        'In-browser instant execution',
        'Privacy-first client-side data handling',
      ],
      pros: [
        'No paywall or subscription required',
        'Integrated with student GPA & study tools',
        'Powered by Gemini 3.6 Flash engine',
      ],
      cons: [
        'Requires manual copy-pasting for browser extensions',
      ],
      verdict: 'Student Toolkit is the best free alternative to Grammarly Premium for students who need AI essay structuring and word analysis without recurring software fees.',
      comparisonPoints: [
        { metric: 'Monthly Cost', targetValue: 'FREE ($0)', competitorValue: '$12/month' },
        { metric: 'AI Essay Outlining', targetValue: 'Included', competitorValue: 'Limited in Free Tier' },
        { metric: 'Privacy', targetValue: 'No Data Stored', competitorValue: 'Cloud Synced' },
      ],
    },
    {
      id: 'alt-chegg',
      toolSlug: 'chegg-alternative-gpa-calculator',
      toolName: 'Student Toolkit Academic Calculator Suite',
      originalToolName: 'Chegg Study & Grade Tools',
      isFree: true,
      rating: 4.8,
      keyFeatures: [
        'Instant Grade & Attendance calculation',
        'No popups or blur paywalls',
        'Full semester projection algorithms',
      ],
      pros: [
        'Completely free with zero account requirements',
        'Fast lightweight mobile interface',
      ],
      cons: [
        'Focuses on grade analytics rather than textbook answers',
      ],
      verdict: 'If you want clean, un-blurred academic calculators without Chegg subscription paywalls, Student Toolkit provides a superior free experience.',
      comparisonPoints: [
        { metric: 'Cost', targetValue: 'FREE ($0)', competitorValue: '$19.95/month' },
        { metric: 'User Interface', targetValue: 'Ad-Light / Clean', competitorValue: 'Paywalled Blurs' },
      ],
    },
  ];

  public getAll(): ToolAlternative[] {
    return this.alternatives;
  }

  public getBySlug(slug: string): ToolAlternative | undefined {
    return this.alternatives.find((a) => a.toolSlug === slug);
  }
}

export const alternativesRegistry = new AlternativesRegistryEngine();

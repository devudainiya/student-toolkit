import { ToolConfig } from '../../../../types';

export const aiEssayOutlinerConfig: ToolConfig = {
  id: 'ai-essay-outliner',
  slug: 'ai-essay-outliner',
  name: 'AI Essay Outliner & Thesis Generator',
  shortDescription: 'Generate structured academic essay outlines, thesis statements, topic sentences, and argument hierarchies powered by Gemini 3.6 Flash.',
  category: 'ai-tools',
  iconName: 'Sparkles',
  version: '1.0.0',
  author: 'Student Toolkit Team',
  status: 'active',
  isPopular: true,
  isTrending: true,
  estimatedTime: '3 seconds',
  features: [
    'Powered by Gemini 3.6 Flash server-side API',
    'Generates clear Thesis Statement and 5-paragraph or custom structure',
    'Includes Topic Sentences, Evidence hooks, and Counter-arguments',
    'One-click Markdown or Text export'
  ],
  tags: ['ai', 'essay outline', 'thesis generator', 'gemini', 'homework helper'],
  seo: {
    title: 'Free AI Essay Outliner & Thesis Generator | Gemini AI',
    metaDescription: 'Generate structured college essay outlines with strong thesis statements and evidence points in seconds using Gemini 3.6 Flash AI.',
    keywords: ['ai essay outliner', 'thesis statement generator', 'essay structure generator', 'college essay outline', 'gemini ai student tool'],
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'All Web Browsers',
    ratingValue: 4.96,
    ratingCount: 4120,
    faqItems: [
      {
        question: 'Is the AI generated essay outline free to use?',
        answer: 'Yes! Student Toolkit provides full access to the AI Essay Outliner powered by server-side Gemini 3.6 Flash.'
      }
    ]
  }
};

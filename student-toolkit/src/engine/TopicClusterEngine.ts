import { toolRegistry } from '../registry/ToolRegistry';
import { blogRegistry } from '../registry/BlogRegistry';
import { glossaryRegistry } from '../registry/GlossaryRegistry';
import { howToRegistry } from '../registry/HowToRegistry';
import { alternativesRegistry } from '../registry/AlternativesRegistry';

export interface TopicCluster {
  clusterId: string;
  name: string;
  description: string;
  pillarPageUrl: string;
  keywordTerms: string[];
  tools: Array<{ name: string; url: string; description: string }>;
  articles: Array<{ title: string; url: string }>;
  howTos: Array<{ title: string; url: string }>;
  glossaryTerms: Array<{ term: string; url: string }>;
  alternatives: Array<{ name: string; url: string }>;
}

export class TopicClusterEngine {
  private clusters: Record<string, { name: string; description: string; pillarPageUrl: string; keywords: string[] }> = {
    'gpa-calculator-cluster': {
      name: 'College GPA & Grade Analytics Cluster',
      description: 'Comprehensive cluster covering grade point average calculation, credit weighting, attendance tracking, and honors standing.',
      pillarPageUrl: '/category/calculators',
      keywords: ['cgpa calculator', 'gpa calculator', 'semester grade', 'college credits', 'bunk calculator'],
    },
    'ai-writing-cluster': {
      name: 'AI Study & Essay Writing Cluster',
      description: 'Topic cluster focused on AI-powered essay outlining, grammar analysis, thesis formulation, and academic productivity.',
      pillarPageUrl: '/category/ai-tools',
      keywords: ['ai essay outliner', 'thesis generator', 'word counter', 'essay outline', 'academic writing'],
    },
    'pdf-document-cluster': {
      name: 'PDF Workflow & Document Processing Cluster',
      description: 'Topic cluster covering PDF merging, splitting, OCR text extraction, and digital document compression.',
      pillarPageUrl: '/category/pdf-tools',
      keywords: ['pdf merger', 'pdf page splitter', 'ocr text extractor', 'word to pdf', 'combine pdfs'],
    },
  };

  /**
   * Generates a fully interlinked topic cluster package for any page URL or category
   */
  public getClusterForCategory(categorySlug: string): TopicCluster | null {
    const clusterKey = `${categorySlug}-cluster`;
    const meta = this.clusters[clusterKey] || {
      name: `${categorySlug.toUpperCase()} Student Toolkit Cluster`,
      description: `Structured topic cluster for ${categorySlug} tools, guides, and academic resources.`,
      pillarPageUrl: `/category/${categorySlug}`,
      keywords: [categorySlug, 'student tools', 'study guides'],
    };

    const tools = toolRegistry
      .getToolsByCategory(categorySlug as any)
      .map((t) => ({
        name: t.config.name,
        url: `/tool/${t.config.slug}`,
        description: t.config.shortDescription,
      }));

    const articles = blogRegistry
      .getAllArticles()
      .filter((a) => a.category === categorySlug)
      .map((a) => ({
        title: a.title,
        url: `/blog/${a.slug}`,
      }));

    const howTos = howToRegistry
      .getAll()
      .filter((h) => h.category === categorySlug)
      .map((h) => ({
        title: h.title,
        url: `/how-to/${h.slug}`,
      }));

    const glossaryTerms = glossaryRegistry
      .getAll()
      .filter((g) => g.category === categorySlug)
      .map((g) => ({
        term: g.term,
        url: `/glossary/${g.slug}`,
      }));

    const alternatives = alternativesRegistry
      .getAll()
      .map((a) => ({
        name: a.toolName,
        url: `/alternatives/${a.toolSlug}`,
      }));

    return {
      clusterId: clusterKey,
      name: meta.name,
      description: meta.description,
      pillarPageUrl: meta.pillarPageUrl,
      keywordTerms: meta.keywords,
      tools,
      articles,
      howTos,
      glossaryTerms,
      alternatives,
    };
  }

  /**
   * Prevents duplicate content by generating deterministic canonical URLs
   */
  public generateCanonicalUrl(domain: string, path: string): string {
    const cleanDomain = domain.replace(/\/$/, '');
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    // Strip trailing slash & lowercases to avoid duplicate indexing
    const normalized = cleanPath.toLowerCase().replace(/\/$/, '') || '/';
    return `${cleanDomain}${normalized}`;
  }
}

export const topicClusterEngine = new TopicClusterEngine();

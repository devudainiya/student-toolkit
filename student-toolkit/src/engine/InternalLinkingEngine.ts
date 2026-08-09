import { InternalLinkItem, Article } from '../types';
import { toolRegistry } from '../registry/ToolRegistry';
import { categoryRegistry } from '../registry/CategoryRegistry';
import { blogRegistry } from '../registry/BlogRegistry';

export class InternalLinkingEngine {
  /**
   * Dynamically builds contextual internal cross-links for any Article or Page
   */
  public generateInternalLinksForArticle(article: Article, limit: number = 6): InternalLinkItem[] {
    const links: InternalLinkItem[] = [];

    // 1. Link to primary tool if applicable
    if (article.relatedToolIds && article.relatedToolIds.length > 0) {
      article.relatedToolIds.forEach((toolId) => {
        const tool = toolRegistry.getTool(toolId);
        if (tool) {
          links.push({
            label: `Try ${tool.config.name}`,
            url: `/tool/${tool.config.slug}`,
            anchorText: tool.config.name,
            description: tool.config.shortDescription,
          });
        }
      });
    }

    // 2. Link to Category Hub
    const category = categoryRegistry.getCategory(article.category as any);
    if (category) {
      links.push({
        label: `Browse ${category.name} Hub`,
        url: `/category/${category.slug}`,
        anchorText: category.name,
        description: category.description,
      });
    }

    // 3. Link to related articles
    const relatedArticles = blogRegistry.getRelatedArticles(article, 2);
    relatedArticles.forEach((rel) => {
      links.push({
        label: rel.title,
        url: `/blog/${rel.slug}`,
        anchorText: rel.title,
        description: rel.excerpt,
      });
    });

    // 4. Link to Tool Collections matching category or tags
    const collections = blogRegistry.getAllCollections();
    collections.forEach((coll) => {
      if (coll.category === article.category || article.tags.some((t) => coll.title.toLowerCase().includes(t))) {
        links.push({
          label: coll.title,
          url: `/collections/${coll.slug}`,
          anchorText: coll.title,
          description: coll.description,
        });
      }
    });

    return links.slice(0, limit);
  }

  /**
   * Automatically scans text content and injects hyperlinked anchor tags for registered entities
   */
  public parseAndInjectInternalLinks(text: string): string {
    let processed = text;

    // Auto-link primary tools keywords
    const allConfigs = toolRegistry.getAllConfigs();
    allConfigs.forEach((config) => {
      const keyword = config.name;
      const regex = new RegExp(`\\b(${keyword})\\b(?!([^<]+>|[^>]+<\\/a>))`, 'gi');
      processed = processed.replace(regex, `<a href="/tool/${config.slug}" class="text-blue-600 font-bold underline hover:text-blue-700 decoration-blue-300">$1</a>`);
    });

    return processed;
  }
}

export const internalLinkingEngine = new InternalLinkingEngine();

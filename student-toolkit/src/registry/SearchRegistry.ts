import { ToolConfig, CategoryId, ToolDifficulty, SearchFilter } from '../types';

export interface SearchResultItem {
  tool: ToolConfig;
  score: number;
  matches: string[];
}

export class SearchRegistryEngine {
  private toolIndex: Map<string, ToolConfig> = new Map();

  public indexTools(tools: ToolConfig[]): void {
    this.toolIndex.clear();
    tools.forEach((t) => this.toolIndex.set(t.id, t));
  }

  public registerToolForSearch(tool: ToolConfig): void {
    this.toolIndex.set(tool.id, tool);
  }

  public search(filter: SearchFilter): SearchResultItem[] {
    const query = filter.query.toLowerCase().trim();
    const category = filter.category;
    const tag = filter.tag;
    const difficulty = filter.difficulty;
    const sortBy = filter.sortBy || 'relevance';

    const results: SearchResultItem[] = [];

    Array.from(this.toolIndex.values()).forEach((tool) => {
      // Category filter
      if (category && category !== 'all' && tool.category !== category) {
        return;
      }

      // Tag filter
      if (tag && !tool.tags.includes(tag.toLowerCase())) {
        return;
      }

      // Difficulty filter
      if (difficulty && difficulty !== 'all' && tool.difficulty !== difficulty) {
        return;
      }

      let score = 0;
      const matches: string[] = [];

      if (!query) {
        // Base score if no search query provided
        score = tool.isPopular ? 10 : 5;
        if (tool.isTrending) score += 3;
        if (tool.isNew) score += 2;
        results.push({ tool, score, matches: ['Default View'] });
        return;
      }

      // Query-based weighted scoring
      const titleLower = tool.name.toLowerCase();
      if (titleLower === query) {
        score += 30;
        matches.push('Exact Title Match');
      } else if (titleLower.includes(query)) {
        score += 15;
        matches.push('Title Match');
      }

      // Boosted terms from config
      const boosted = tool.searchIndexConfig?.boostedTerms || [];
      if (boosted.some((b) => b.toLowerCase().includes(query))) {
        score += 12;
        matches.push('Boosted Term Match');
      }

      // SEO Keywords
      const keywords = tool.seo?.keywords || [];
      if (keywords.some((k) => k.toLowerCase().includes(query))) {
        score += 8;
        matches.push('Keyword Match');
      }

      // Tags
      if (tool.tags.some((t) => t.toLowerCase().includes(query))) {
        score += 6;
        matches.push('Tag Match');
      }

      // Description
      if (tool.shortDescription.toLowerCase().includes(query)) {
        score += 3;
        matches.push('Description Match');
      }

      // Search index content
      if (tool.searchIndexConfig?.indexedContent?.toLowerCase().includes(query)) {
        score += 2;
        matches.push('Content Match');
      }

      // Apply tool weight multiplier
      const weight = tool.searchIndexConfig?.weight || 1;
      score = score * weight;

      if (score > 0) {
        results.push({ tool, score, matches });
      }
    });

    // Sort results
    results.sort((a, b) => {
      if (sortBy === 'relevance') {
        return b.score - a.score;
      }
      if (sortBy === 'popular') {
        const popA = (a.tool.isPopular ? 20 : 0) + (a.tool.seo.ratingValue || 0);
        const popB = (b.tool.isPopular ? 20 : 0) + (b.tool.seo.ratingValue || 0);
        return popB - popA;
      }
      if (sortBy === 'newest') {
        return new Date(b.tool.publishDate || '2026-01-01').getTime() - new Date(a.tool.publishDate || '2026-01-01').getTime();
      }
      if (sortBy === 'rating') {
        return (b.tool.seo.ratingValue || 0) - (a.tool.seo.ratingValue || 0);
      }
      return a.tool.name.localeCompare(b.tool.name);
    });

    return results;
  }
}

export const searchRegistry = new SearchRegistryEngine();

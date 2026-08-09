import { ToolConfig } from '../types';

export class PopularToolEngine {
  /**
   * Ranks tools by popularity flags, ratings, and active user traffic
   */
  public getPopularTools(allTools: ToolConfig[], limit: number = 6): ToolConfig[] {
    const active = allTools.filter((t) => t.status === 'active');

    const scored = active.map((tool) => {
      let score = 0;
      if (tool.isPopular) score += 25;
      if (tool.isTrending) score += 15;
      score += (tool.seo?.ratingValue || 4.5) * 5;
      score += Math.min((tool.seo?.ratingCount || 0) / 100, 20);

      return { tool, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, limit).map((s) => s.tool);
  }

  public getTrendingTools(allTools: ToolConfig[], limit: number = 4): ToolConfig[] {
    const active = allTools.filter((t) => t.status === 'active');
    const trending = active.filter((t) => t.isTrending);

    if (trending.length >= limit) {
      return trending.slice(0, limit);
    }

    return this.getPopularTools(allTools, limit);
  }
}

export const popularToolEngine = new PopularToolEngine();

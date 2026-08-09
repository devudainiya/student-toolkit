import { ToolConfig, CategoryId, ToolDifficulty } from '../types';

export class RecommendationEngine {
  /**
   * Recommends tools for a student based on current tool context, user tags, or category interest
   */
  public recommendTools(
    allTools: ToolConfig[],
    currentToolId?: string,
    preferredCategory?: CategoryId,
    preferredDifficulty?: ToolDifficulty,
    limit: number = 4
  ): ToolConfig[] {
    const candidates = allTools.filter((t) => t.id !== currentToolId && t.status === 'active');

    const scored = candidates.map((tool) => {
      let score = 0;

      if (preferredCategory && tool.category === preferredCategory) {
        score += 10;
      }

      if (preferredDifficulty && tool.difficulty === preferredDifficulty) {
        score += 5;
      }

      if (tool.isPopular) score += 6;
      if (tool.isTrending) score += 4;
      if (tool.isNew) score += 3;

      score += (tool.seo.ratingValue || 4.5) * 2;

      return { tool, score };
    });

    scored.sort((a, b) => b.score - a.score);

    return scored.slice(0, limit).map((item) => item.tool);
  }
}

export const recommendationEngine = new RecommendationEngine();

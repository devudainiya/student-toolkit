import { ToolConfig } from '../types';

export class RelatedToolEngine {
  /**
   * Calculates contextual related tools using tag Jaccard similarity, category proximity, and manual relatedToolIds
   */
  public getRelatedTools(
    currentTool: ToolConfig,
    allTools: ToolConfig[],
    limit: number = 3
  ): ToolConfig[] {
    const candidates = allTools.filter((t) => t.id !== currentTool.id && t.status === 'active');

    // Check if explicit relatedToolIds exist first
    const explicitIds = currentTool.relatedToolIds || [];
    const explicitMatches = candidates.filter((c) => explicitIds.includes(c.id));

    if (explicitMatches.length >= limit) {
      return explicitMatches.slice(0, limit);
    }

    // Compute similarity score for remaining candidates
    const scored = candidates.map((candidate) => {
      let score = 0;

      // Explicit match boost
      if (explicitIds.includes(candidate.id)) {
        score += 50;
      }

      // Same category boost
      if (candidate.category === currentTool.category) {
        score += 15;
      }

      // Tag overlap (Jaccard similarity)
      const tagsA = new Set(currentTool.tags);
      const tagsB = new Set(candidate.tags);
      let overlap = 0;
      tagsB.forEach((t) => {
        if (tagsA.has(t)) overlap++;
      });
      score += overlap * 8;

      // Same difficulty boost
      if (candidate.difficulty === currentTool.difficulty) {
        score += 4;
      }

      return { candidate, score };
    });

    scored.sort((a, b) => b.score - a.score);

    return scored.slice(0, limit).map((s) => s.candidate);
  }
}

export const relatedToolEngine = new RelatedToolEngine();

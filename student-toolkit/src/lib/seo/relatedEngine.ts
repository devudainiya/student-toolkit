import { ToolConfig } from '../../types';
import { RelatedToolSuggestion } from '../../types/seo';
import { TOPIC_CLUSTERS, KEYWORD_MAPS } from './programmaticSeo';
import { CATEGORIES } from '../../config/categories';

/**
 * Calculates algorithmic semantic similarity score between two tools (0.0 to 1.0)
 */
export function calculateToolSimilarityScore(toolA: ToolConfig, toolB: ToolConfig): { score: number; matchingTags: string[] } {
  if (toolA.id === toolB.id) return { score: 0, matchingTags: [] };

  let score = 0;
  const matchingTags: string[] = [];

  // 1. Same Category Bonus (+0.40)
  if (toolA.category === toolB.category) {
    score += 0.4;
  }

  // 2. Shared Topic Cluster Bonus (+0.30)
  const clusterA = TOPIC_CLUSTERS.find((tc) => tc.subClusterToolIds.includes(toolA.id));
  const clusterB = TOPIC_CLUSTERS.find((tc) => tc.subClusterToolIds.includes(toolB.id));
  if (clusterA && clusterB && clusterA.id === clusterB.id) {
    score += 0.3;
  }

  // 3. Tag Overlap (+0.05 per shared tag, max +0.20)
  const tagsA = new Set(toolA.tags.map((t) => t.toLowerCase()));
  toolB.tags.forEach((tag) => {
    const normalized = tag.toLowerCase();
    if (tagsA.has(normalized)) {
      matchingTags.push(tag);
    }
  });
  const tagOverlapBonus = Math.min(matchingTags.length * 0.05, 0.2);
  score += tagOverlapBonus;

  // 4. Keyword Map Intent Match (+0.10)
  const kwA = KEYWORD_MAPS[toolA.id];
  const kwB = KEYWORD_MAPS[toolB.id];
  if (kwA && kwB && kwA.searchIntent === kwB.searchIntent) {
    score += 0.1;
  }

  return {
    score: Math.min(parseFloat(score.toFixed(2)), 1.0),
    matchingTags,
  };
}

/**
 * Related Tool Engine: Returns top N similar tool suggestions with SEO anchor context
 */
export function getRelatedTools(
  currentTool: ToolConfig,
  allTools: ToolConfig[],
  limit = 4
): RelatedToolSuggestion[] {
  const suggestions: RelatedToolSuggestion[] = [];

  for (const candidate of allTools) {
    if (candidate.id === currentTool.id) continue;

    const { score, matchingTags } = calculateToolSimilarityScore(currentTool, candidate);
    if (score > 0.1) {
      const category = CATEGORIES[candidate.category];
      const cluster = TOPIC_CLUSTERS.find((tc) => tc.subClusterToolIds.includes(candidate.id));

      // Generate SEO-rich anchor text
      const anchorPrefixes = ['Try our', 'Calculate with', 'Free', 'Use'];
      const prefix = anchorPrefixes[Math.floor(Math.abs(candidate.id.length) % anchorPrefixes.length)];
      const suggestedAnchorText = `${prefix} ${candidate.name}`;

      suggestions.push({
        toolId: candidate.id,
        slug: candidate.slug,
        name: candidate.name,
        category: candidate.category,
        shortDescription: candidate.shortDescription,
        relevanceScore: score,
        matchingTags,
        suggestedAnchorText,
        clusterContext: cluster ? cluster.pillarName : category ? category.name : undefined,
      });
    }
  }

  // Sort descending by relevance score
  suggestions.sort((a, b) => b.relevanceScore - a.relevanceScore);

  return suggestions.slice(0, limit);
}

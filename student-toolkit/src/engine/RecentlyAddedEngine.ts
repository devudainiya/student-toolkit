import { ToolConfig } from '../types';

export class RecentlyAddedEngine {
  /**
   * Sorts tools by publish date, updated date, and isNew flags
   */
  public getRecentlyAddedTools(allTools: ToolConfig[], limit: number = 6): ToolConfig[] {
    const active = allTools.filter((t) => t.status === 'active');

    return [...active]
      .sort((a, b) => {
        if (a.isNew && !b.isNew) return -1;
        if (!a.isNew && b.isNew) return 1;

        const dateA = new Date(a.updatedDate || a.publishDate || '2026-01-01').getTime();
        const dateB = new Date(b.updatedDate || b.publishDate || '2026-01-01').getTime();

        return dateB - dateA;
      })
      .slice(0, limit);
  }
}

export const recentlyAddedEngine = new RecentlyAddedEngine();

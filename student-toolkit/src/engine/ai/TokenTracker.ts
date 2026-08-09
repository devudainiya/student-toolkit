import { UsageStats } from './types';

export class TokenTracker {
  private statsKey = 'st_ai_usage_stats';

  /**
   * Approximate tokens based on text length (~4 chars per token)
   */
  public estimateTokens(text: string): number {
    if (!text) return 0;
    return Math.ceil(text.length / 4);
  }

  /**
   * Calculates cost in USD (Gemini 3.6 Flash preview is free; standard rate $0.0001 / 1k tokens)
   */
  public calculateCost(promptTokens: number, completionTokens: number, provider = 'gemini'): number {
    if (provider === 'gemini') return 0; // Free preview tier
    const inputCost = (promptTokens / 1000) * 0.00015;
    const outputCost = (completionTokens / 1000) * 0.0006;
    return Number((inputCost + outputCost).toFixed(6));
  }

  public getStats(): UsageStats {
    try {
      const raw = localStorage.getItem(this.statsKey);
      if (raw) return JSON.parse(raw);
    } catch {
      // fallback
    }
    return {
      totalRequests: 0,
      totalTokens: 0,
      totalCostUsd: 0,
      dailyRequests: 0,
    };
  }

  public recordUsage(promptTokens: number, completionTokens: number, costUsd: number): UsageStats {
    const current = this.getStats();
    const updated: UsageStats = {
      totalRequests: current.totalRequests + 1,
      totalTokens: current.totalTokens + promptTokens + completionTokens,
      totalCostUsd: Number((current.totalCostUsd + costUsd).toFixed(6)),
      dailyRequests: current.dailyRequests + 1,
    };

    try {
      localStorage.setItem(this.statsKey, JSON.stringify(updated));
    } catch {
      // storage quota error ignore
    }

    return updated;
  }
}

export const tokenTracker = new TokenTracker();

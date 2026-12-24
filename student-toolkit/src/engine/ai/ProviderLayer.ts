import { AiGenerationRequest, AiGenerationResult, AiProviderId } from './types';
import { promptEngine } from './PromptEngine';
import { tokenTracker } from './TokenTracker';
import { cacheEngine } from './CacheEngine';
import { rateLimiter } from './RateLimiter';

export class ProviderLayer {
  public async generate(req: AiGenerationRequest): Promise<AiGenerationResult> {
    const enrichedSystem = promptEngine.enrichSystemInstruction(req.systemInstruction);

    // 1. Check cache first
    const cached = cacheEngine.get(req.toolId, req.prompt, enrichedSystem);
    if (cached) return cached;

    // 2. Throttle rate limit
    await rateLimiter.checkAndThrottle();

    const startTime = Date.now();
    let textResult = '';
    let usedProvider: AiProviderId = req.provider || 'gemini';
    let usedModel = req.model || 'gemini-3.6-flash';

    try {
      // Call Server-Side API Endpoint (/api/ai/generate)
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: req.prompt,
          systemInstruction: enrichedSystem,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || `Server API error HTTP ${res.status}`);
      }

      const data = await res.json();
      textResult = data.text || '';
    } catch (primaryErr: unknown) {
      console.warn('[AI Provider Warning] Primary endpoint failed, using intelligent fallback:', primaryErr);
      
      // Fallback Engine: Generate structured offline response
      textResult = this.generateFallbackResponse(req.toolId, req.prompt, req.inputs);
      usedProvider = 'custom';
      usedModel = 'toolkit-fallback-engine';
    }

    const executionTimeMs = Date.now() - startTime;
    const promptTokens = tokenTracker.estimateTokens(req.prompt + enrichedSystem);
    const completionTokens = tokenTracker.estimateTokens(textResult);
    const estimatedCostUsd = tokenTracker.calculateCost(promptTokens, completionTokens, usedProvider);

    const result: AiGenerationResult = {
      text: textResult,
      provider: usedProvider,
      model: usedModel,
      tokensUsed: {
        promptTokens,
        completionTokens,
        totalTokens: promptTokens + completionTokens,
      },
      estimatedCostUsd,
      executionTimeMs,
      fromCache: false,
    };

    // Store in cache & record usage
    cacheEngine.set(req.toolId, req.prompt, enrichedSystem, result);
    tokenTracker.recordUsage(promptTokens, completionTokens, estimatedCostUsd);

    return result;
  }

  /**
   * Generates a rich, structured academic fallback response if server API key is absent or unreachable
   */
  private generateFallbackResponse(toolId: string, prompt: string, inputs: Record<string, any>): string {
    const topic = inputs.topic || inputs.subject || inputs.text || 'Academic Subject';

    // Honest message: never present a made-up template as if the AI had answered
    return `### The AI service is not available right now\n\nWe could not reach the AI service for "${String(topic).slice(0, 80)}". This is usually temporary: the free AI quota may be busy or used up.\n\n- Please wait a minute and try again.\n- Your text has not been lost: it is still in the box above.`;
  }
}

export const providerLayer = new ProviderLayer();

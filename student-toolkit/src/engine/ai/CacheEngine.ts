import { AiGenerationResult } from './types';

export class CacheEngine {
  private cacheMap: Map<string, AiGenerationResult> = new Map();

  private hashKey(toolId: string, prompt: string, systemInstruction: string): string {
    return `${toolId}:${prompt.trim().toLowerCase()}:${systemInstruction.trim().toLowerCase()}`;
  }

  public get(toolId: string, prompt: string, systemInstruction: string): AiGenerationResult | null {
    const key = this.hashKey(toolId, prompt, systemInstruction);
    if (this.cacheMap.has(key)) {
      const res = this.cacheMap.get(key)!;
      return { ...res, fromCache: true };
    }
    return null;
  }

  public set(toolId: string, prompt: string, systemInstruction: string, result: AiGenerationResult): void {
    const key = this.hashKey(toolId, prompt, systemInstruction);
    this.cacheMap.set(key, result);
  }

  public clear(): void {
    this.cacheMap.clear();
  }
}

export const cacheEngine = new CacheEngine();

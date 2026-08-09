import { CategoryId } from '../../types';

export type AiProviderId = 'gemini' | 'openai' | 'openrouter' | 'custom';

export interface AiProviderConfig {
  id: AiProviderId;
  name: string;
  defaultModel: string;
  isAvailable: boolean;
  supportsStreaming: boolean;
}

export interface AiToolInputSpec {
  id: string;
  label: string;
  type: 'text' | 'textarea' | 'select' | 'slider' | 'number';
  placeholder?: string;
  defaultValue?: string | number;
  options?: Array<{ label: string; value: string }>;
  min?: number;
  max?: number;
  step?: number;
  required?: boolean;
  helpText?: string;
}

export interface AiToolPreset {
  id: string;
  title: string;
  description: string;
  values: Record<string, any>;
}

export interface AiToolSpec {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  shortDescription: string;
  longDescription?: string;
  iconName: string;
  badges?: string[];
  systemInstruction: string;
  userPromptTemplate: string; // e.g. "Topic: {topic}\nTone: {tone}\nLength: {length} words"
  inputs: AiToolInputSpec[];
  presets?: AiToolPreset[];
  outputFormat?: 'markdown' | 'text' | 'json';
  sampleOutput?: string;
  seoKeywords: string[];
  faqs: Array<{ question: string; answer: string }>;
}

export interface AiGenerationRequest {
  toolId: string;
  provider?: AiProviderId;
  model?: string;
  inputs: Record<string, any>;
  prompt: string;
  systemInstruction: string;
  temperature?: number;
}

export interface AiGenerationResult {
  text: string;
  provider: AiProviderId;
  model: string;
  tokensUsed: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  estimatedCostUsd: number;
  executionTimeMs: number;
  fromCache?: boolean;
}

export interface UsageStats {
  totalRequests: number;
  totalTokens: number;
  totalCostUsd: number;
  dailyRequests: number;
}

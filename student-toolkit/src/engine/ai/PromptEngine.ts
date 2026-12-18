import { AiToolSpec } from './types';

export class PromptEngine {
  /**
   * Hydrates template placeholders e.g. {topic} -> "Climate Change"
   */
  public buildPrompt(template: string, inputs: Record<string, any>): string {
    let result = template;
    Object.entries(inputs).forEach(([key, val]) => {
      const placeholder = new RegExp(`\\{${key}\\}`, 'g');
      const replacement = val !== undefined && val !== null ? String(val) : '';
      result = result.replace(placeholder, replacement);
    });

    // Strip unfulfilled optional tags
    result = result.replace(/\{[a-zA-Z0-9_]+\}/g, '');
    return result.trim();
  }

  /**
   * Appends standardized academic formatting instructions
   */
  public enrichSystemInstruction(baseInstruction: string, outputFormat: 'markdown' | 'text' | 'json' = 'markdown'): string {
    const formatInstructions =
      outputFormat === 'markdown'
        ? '\nFormat your response in clean Markdown with clear section headings, bullet points, and high academic rigor.'
        : outputFormat === 'json'
        ? '\nFormat your response exclusively as valid JSON without extra markdown wrapper fences.'
        : '\nProvide plain formatted text.';

    const mathAndTextRule =
      '\nIMPORTANT WRITING STYLE: Never use raw LaTeX syntax, dollar signs ($), \\frac, \\text, or code math markup. Write all math formulas, variables, and expressions in simple, human-readable plain text (e.g. use m, R, v0, mu or µ, 2/5, sqrt(x), x^2, pi, theta). Write all content so a human can read it easily without needing a LaTeX renderer.';

    return `${baseInstruction}${formatInstructions}${mathAndTextRule}\nDo NOT output disclaimer meta-commentary like "Here is your response:". Begin immediately with the structured output.`;
  }
}

export const promptEngine = new PromptEngine();

import React, { useState } from 'react';
import { Sparkles, Loader2, Copy, Check, BookOpen, AlertCircle } from 'lucide-react';

export const AiEssayOutlinerComponent: React.FC = () => {
  const [topic, setTopic] = useState<string>('The impact of artificial intelligence on modern climate change solutions');
  const [essayType, setEssayType] = useState<string>('argumentative');
  const [loading, setLoading] = useState<boolean>(false);
  const [outlineResult, setOutlineResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const generateOutline = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setError('');
    
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 25000);

    try {
      const response = await fetch('/api/ai/generate', {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Generate a comprehensive academic essay outline for the topic: "${topic}". 
Essay Type: ${essayType}.
Please include:
1. Proposed Thesis Statement
2. Introduction (Hook & Background)
3. Body Paragraph 1 (Topic sentence, key evidence, analysis)
4. Body Paragraph 2 (Topic sentence, key evidence, analysis)
5. Body Paragraph 3 (Counter-argument & Rebuttal)
6. Conclusion (Restated thesis, synthesis, final takeaway)`,
          systemInstruction: 'You are an expert college writing professor assisting students with clear, rigorous, well-structured essay outlines.'
        }),
      });

      const data = await response.json();
      if (!response.ok || data.error) {
        throw new Error(data.error || 'Failed to generate outline from server');
      }

      setOutlineResult(data.text);
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') {
        setError('The AI request took too long. Please try again in a moment.');
      } else {
        const msg = err instanceof Error ? err.message : 'Failed to connect to AI server';
        setError(msg);
      }
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(outlineResult);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Input Box */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xs">
        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-600" /> AI Essay Configuration
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1.5">
              Essay Topic or Prompt
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Should renewable energy subsidies be increased globally?"
              className="w-full text-sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3.5 py-2.5 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="w-full sm:w-auto">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1.5">
                Essay Type
              </label>
              <select
                value={essayType}
                onChange={(e) => setEssayType(e.target.value)}
                className="text-sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-900 dark:text-slate-100"
              >
                <option value="argumentative">Argumentative Essay</option>
                <option value="persuasive">Persuasive Essay</option>
                <option value="analytical">Analytical Essay</option>
                <option value="expository">Expository Essay</option>
                <option value="compare_contrast">Compare & Contrast</option>
              </select>
            </div>

            <button
              onClick={generateOutline}
              disabled={loading || !topic.trim()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold text-sm rounded-lg transition shadow-xs"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Generating Outline...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" /> Generate AI Outline
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Error state */}
      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-300 text-sm flex items-center gap-2">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Output Results */}
      {outlineResult && (
        <div className="bg-slate-900 text-slate-100 border border-slate-800 rounded-xl p-6 shadow-md space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" /> Generated Outline
            </span>
            <button
              onClick={copyToClipboard}
              className="text-xs bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-md transition text-slate-200 flex items-center gap-1"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied to Clipboard' : 'Copy Outline'}
            </button>
          </div>

          <pre className="text-sm font-sans whitespace-pre-wrap leading-relaxed text-slate-200">
            {outlineResult}
          </pre>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { Type, Clock, FileText, Copy, Check, Trash2, Eye } from 'lucide-react';

export const WordCounterComponent: React.FC = () => {
  const [text, setText] = useState<string>(
    `Higher education empowers students with critical thinking, analytical skills, and academic rigor. When writing college research papers and essays, maintaining a clear structure with coherent thesis statements and well-supported arguments is paramount.`
  );
  const [copied, setCopied] = useState<boolean>(false);

  // Analytics
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s+/g, '').length;
  const sentences = text.trim() ? (text.match(/[^.!?]+[.!?]+/g) || [text]).length : 0;
  const paragraphs = text.trim() ? text.split(/\n+/).filter(Boolean).length : 0;

  // Reading / Speaking Time
  const readingTimeMinutes = Math.ceil(words / 200);
  const speakingTimeMinutes = Math.ceil(words / 130);

  // Flesch Reading Ease score
  const syllables = text.toLowerCase().match(/[aeiouy]{1,2}/g)?.length || 1;
  const wordsNum = Math.max(1, words);
  const sentencesNum = Math.max(1, sentences);
  const fleschScore = Math.round(206.835 - (1.015 * (wordsNum / sentencesNum)) - (84.6 * (syllables / wordsNum)));
  const clampedFlesch = Math.max(0, Math.min(100, fleschScore));

  let readabilityLabel = 'Easy / High School';
  if (clampedFlesch >= 80) readabilityLabel = 'Very Easy (6th grade)';
  else if (clampedFlesch >= 60) readabilityLabel = 'Standard Academic (High School / College Entry)';
  else if (clampedFlesch >= 40) readabilityLabel = 'College Level (Advanced)';
  else readabilityLabel = 'Post-Graduate / Complex Scientific';

  const copyText = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
        <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-3.5 rounded-xl">
          <span className="text-xs font-semibold text-amber-700 dark:text-amber-400 block uppercase">Words</span>
          <span className="text-2xl font-bold text-amber-900 dark:text-amber-100">{words}</span>
        </div>
        <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3.5 rounded-xl">
          <span className="text-xs font-semibold text-slate-500 block uppercase">Characters</span>
          <span className="text-2xl font-bold text-slate-800 dark:text-slate-100">{characters}</span>
        </div>
        <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3.5 rounded-xl">
          <span className="text-xs font-semibold text-slate-500 block uppercase">Sentences</span>
          <span className="text-2xl font-bold text-slate-800 dark:text-slate-100">{sentences}</span>
        </div>
        <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3.5 rounded-xl">
          <span className="text-xs font-semibold text-slate-500 block uppercase">Paragraphs</span>
          <span className="text-2xl font-bold text-slate-800 dark:text-slate-100">{paragraphs}</span>
        </div>
        <div className="bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 p-3.5 rounded-xl">
          <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-400 block uppercase">Reading Time</span>
          <span className="text-xl font-bold text-indigo-900 dark:text-indigo-100">~{readingTimeMinutes} min</span>
        </div>
        <div className="bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 p-3.5 rounded-xl">
          <span className="text-xs font-semibold text-teal-700 dark:text-teal-400 block uppercase">Readability</span>
          <span className="text-xl font-bold text-teal-900 dark:text-teal-100">{clampedFlesch}/100</span>
        </div>
      </div>

      {/* Editor Box */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-amber-600" /> Essay & Text Input
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setText('')}
              className="text-xs text-slate-500 hover:text-red-500 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 transition"
            >
              Clear
            </button>
            <button
              onClick={copyText}
              className="text-xs font-medium text-amber-700 dark:text-amber-400 bg-amber-100/80 dark:bg-amber-900/40 hover:bg-amber-200 px-3 py-1 rounded-md transition flex items-center gap-1"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy Text'}
            </button>
          </div>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste or type your essay, article, or assignment here..."
          rows={8}
          className="w-full text-sm sm:text-base p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
        />
        
        <div className="mt-4 p-3 bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 rounded-lg text-xs text-slate-700 dark:text-slate-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <span><strong>Flesch Grade Level:</strong> {readabilityLabel}</span>
          <span><strong>No Space Chars:</strong> {charactersNoSpaces} | <strong>Speaking:</strong> ~{speakingTimeMinutes} min</span>
        </div>
      </div>
    </div>
  );
};

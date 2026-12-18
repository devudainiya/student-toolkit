import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  WritingToolSpec,
  WritingStats,
  WritingSuggestion,
} from '../../engine/writing/types';
import {
  calculateWritingStats,
  generateWritingSuggestions,
  convertCase,
  cleanText,
  removeDuplicateLines,
  removeExtraSpaces,
  formatJson,
  formatXml,
} from '../../engine/writing/writingUtils';
import {
  FileText,
  Copy,
  Download,
  Printer,
  Share2,
  Sparkles,
  Trash2,
  Upload,
  Check,
  AlertCircle,
  HelpCircle,
  Clock,
  BookOpen,
  Volume2,
  History,
  RotateCcw,
  Zap,
} from 'lucide-react';
import { FAQSection } from '../common/FAQSection';
import { AdPlaceholder } from '../common/AdPlaceholder';
import { Link } from 'react-router-dom';

export interface UniversalWritingToolProps {
  spec: WritingToolSpec;
}

interface SavedSnippet {
  id: string;
  timestamp: string;
  text: string;
  preview: string;
}

export const UniversalWritingTool: React.FC<UniversalWritingToolProps> = ({ spec }) => {
  const [inputText, setInputText] = useState<string>(
    spec.defaultText ||
      (spec.presets && spec.presets.length > 0 ? spec.presets[0].text : '')
  );

  // Dynamic Options State
  const initialOptionValues = useMemo(() => {
    const opts: Record<string, any> = {};
    if (spec.options) {
      spec.options.forEach((opt) => {
        opts[opt.id] = opt.defaultValue;
      });
    }
    return opts;
  }, [spec.options]);

  const [optionsState, setOptionsState] = useState<Record<string, any>>(initialOptionValues);

  // Copied toast state
  const [copied, setCopied] = useState<boolean>(false);
  const [shareCopied, setShareCopied] = useState<boolean>(false);

  // AI Loading & Result state
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [aiMessage, setAiMessage] = useState<string | null>(null);

  // History State
  const [history, setHistory] = useState<SavedSnippet[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load History from LocalStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(`writing_history_${spec.id}`);
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch (e) {
      console.error(e);
    }
  }, [spec.id]);

  // Save text to history on significant change (debounced)
  useEffect(() => {
    if (!inputText || inputText.trim().length < 10) return;
    const timer = setTimeout(() => {
      setHistory((prev) => {
        const preview = inputText.trim().substring(0, 60) + '...';
        const exists = prev.some((item) => item.text === inputText);
        if (exists) return prev;
        const newSnippet: SavedSnippet = {
          id: Date.now().toString(),
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          text: inputText,
          preview,
        };
        const updated = [newSnippet, ...prev.slice(0, 9)];
        try {
          localStorage.setItem(`writing_history_${spec.id}`, JSON.stringify(updated));
        } catch (err) {
          console.error(err);
        }
        return updated;
      });
    }, 1500);

    return () => clearTimeout(timer);
  }, [inputText, spec.id]);

  // Compute stats for current input text
  const stats: WritingStats = useMemo(() => {
    return calculateWritingStats(inputText);
  }, [inputText]);

  // Perform Transform operation based on tool mode & options
  const transformResult = useMemo(() => {
    if (!inputText) return { output: '', isValid: true, error: undefined };

    if (spec.transformFn) {
      return spec.transformFn(inputText, optionsState);
    }

    switch (spec.mode) {
      case 'case-converter': {
        const caseType = optionsState.caseType || 'uppercase';
        return { output: convertCase(inputText, caseType), isValid: true };
      }
      case 'text-cleaner': {
        const cleaned = cleanText(inputText, {
          stripHtml: optionsState.stripHtml ?? true,
          removePunctuation: optionsState.removePunctuation ?? false,
          trimWhitespace: optionsState.trimWhitespace ?? true,
        });
        return { output: cleaned, isValid: true };
      }
      case 'duplicate-line-remover': {
        const deduplicated = removeDuplicateLines(inputText, optionsState.caseSensitive ?? false);
        return { output: deduplicated, isValid: true };
      }
      case 'remove-extra-spaces': {
        return { output: removeExtraSpaces(inputText), isValid: true };
      }
      case 'json-formatter': {
        const indent = Number(optionsState.indent || 2);
        const res = formatJson(inputText, indent);
        return { output: res.output, isValid: res.isValid, error: res.error };
      }
      case 'xml-formatter': {
        const indent = Number(optionsState.indent || 2);
        const res = formatXml(inputText, indent);
        return { output: res.output, isValid: res.isValid, error: res.error };
      }
      case 'markdown-converter': {
        // Simple Markdown preview or export
        return { output: inputText, isValid: true };
      }
      case 'html-formatter': {
        return { output: inputText, isValid: true };
      }
      default:
        return { output: inputText, isValid: true };
    }
  }, [inputText, optionsState, spec]);

  // Suggestions
  const suggestions: WritingSuggestion[] = useMemo(() => {
    return generateWritingSuggestions(inputText, stats);
  }, [inputText, stats]);

  // Handlers
  const handleOptionChange = (id: string, value: any) => {
    setOptionsState((prev) => ({ ...prev, [id]: value }));
  };

  const handleCopy = (textToCopy: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    let ext = '.txt';
    let mime = 'text/plain';

    if (spec.mode === 'json-formatter') {
      ext = '.json';
      mime = 'application/json';
    } else if (spec.mode === 'xml-formatter') {
      ext = '.xml';
      mime = 'text/xml';
    } else if (spec.mode === 'markdown-converter') {
      ext = '.md';
      mime = 'text/markdown';
    } else if (spec.mode === 'html-formatter') {
      ext = '.html';
      mime = 'text/html';
    }

    const blob = new Blob([transformResult.output || inputText], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${spec.slug}-output${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    printWindow.opener = null; // the new tab cannot reach back into this page
    const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    printWindow.document.write(`
      <html>
        <head>
          <title>${esc(spec.name)} - Formatted Output</title>
          <style>
            body { font-family: system-ui, sans-serif; padding: 40px; line-height: 1.6; color: #1e293b; }
            h1 { font-size: 20px; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px; }
            pre { background: #f8fafc; padding: 16px; border-radius: 8px; font-family: monospace; white-space: pre-wrap; }
          </style>
        </head>
        <body>
          <h1>${esc(spec.name)} Output</h1>
          <pre>${esc(transformResult.output || inputText)}</pre>
        </body>
      </html>
    `);
    printWindow.document.close();
    // Print from this page instead of an inline <script>, which the Content-Security-Policy blocks.
    printWindow.focus();
    printWindow.print();
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2000);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) setInputText(content);
    };
    reader.readAsText(file);
  };

  // AI Assist Action (Gemini 3.6 Flash)
  const handleAiAssist = async (actionType: 'polish' | 'summarize' | 'fix_syntax') => {
    if (!inputText.trim()) return;
    setAiLoading(true);
    setAiMessage(null);

    let prompt = '';
    if (actionType === 'polish') {
      prompt = `Improve clarity, remove grammatical errors, and enhance the academic flow of this text while maintaining its original meaning:\n\n"${inputText}"`;
    } else if (actionType === 'summarize') {
      prompt = `Summarize this text into 3 clear bullet points:\n\n"${inputText}"`;
    } else if (actionType === 'fix_syntax') {
      prompt = `Fix any syntax formatting errors in this code/data string and return strictly the cleaned valid snippet:\n\n"${inputText}"`;
    }

    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          systemInstruction: 'You are an expert academic writing and formatting assistant in Student Toolkit SaaS.',
        }),
      });

      const data = await res.json();
      if (data.text) {
        setInputText(data.text);
        setAiMessage('Text successfully transformed by AI!');
      } else {
        setAiMessage('Could not transform text. Please try again.');
      }
    } catch (err: any) {
      setAiMessage('AI service error: ' + err.message);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Schema Markup Injection */}
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: spec.name,
          operatingSystem: 'All',
          applicationCategory: 'WritingTool',
          description: spec.shortDescription,
        })}
      </script>

      {/* Preset Pills Header */}
      {spec.presets && spec.presets.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <span className="text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider shrink-0 text-[10px]">
            Sample Templates:
          </span>
          {spec.presets.map((preset) => (
            <button
              key={preset.id}
              onClick={() => setInputText(preset.text)}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-950/60 dark:hover:text-blue-400 transition font-medium whitespace-nowrap"
            >
              {preset.title}
            </button>
          ))}
        </div>
      )}

      {/* Workspace Input Card */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            <h2 className="font-bold text-slate-900 dark:text-slate-100 text-base">
              Input Text & Source
            </h2>
            <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-600 font-mono">
              {stats.words} words | {stats.characters} chars
            </span>
          </div>

          {/* Quick Input Toolbar */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition text-xs font-semibold flex items-center gap-1.5"
            >
              <Upload className="w-3.5 h-3.5 text-blue-500" /> Upload File
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".txt,.md,.html,.json,.xml"
              className="hidden"
              onChange={handleFileUpload}
            />

            <button
              onClick={async () => {
                if (navigator.clipboard) {
                  const text = await navigator.clipboard.readText();
                  if (text) setInputText(text);
                }
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition text-xs font-semibold flex items-center gap-1.5"
            >
              <Copy className="w-3.5 h-3.5 text-emerald-500" /> Paste
            </button>

            <button
              onClick={() => setInputText('')}
              className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-rose-600 transition"
              title="Clear text"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Text Area */}
        <div className="relative">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type, paste, or drag-and-drop your text here..."
            className="w-full h-56 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-slate-100 text-sm font-sans leading-relaxed resize-y outline-hidden transition"
          />
        </div>

        {/* Option Config Controls */}
        {spec.options && spec.options.length > 0 && (
          <div className="pt-2 flex flex-wrap items-center gap-4 bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800/80">
            {spec.options.map((opt) => (
              <div key={opt.id} className="flex items-center gap-2 text-xs font-semibold">
                <label className="text-slate-700 dark:text-slate-300">{opt.label}:</label>
                {opt.type === 'select' && opt.options ? (
                  <select
                    value={optionsState[opt.id]}
                    onChange={(e) => handleOptionChange(opt.id, e.target.value)}
                    className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 outline-hidden"
                  >
                    {opt.options.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                ) : opt.type === 'checkbox' ? (
                  <input
                    type="checkbox"
                    checked={Boolean(optionsState[opt.id])}
                    onChange={(e) => handleOptionChange(opt.id, e.target.checked)}
                    className="w-4 h-4 rounded-md text-blue-600 focus:ring-blue-500 accent-blue-600"
                  />
                ) : (
                  <input
                    type="text"
                    value={optionsState[opt.id] || ''}
                    onChange={(e) => handleOptionChange(opt.id, e.target.value)}
                    className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                )}
              </div>
            ))}
          </div>
        )}

        {/* AI Action Layer */}
        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" /> AI Layer:
            </span>
            <button
              onClick={() => handleAiAssist('polish')}
              disabled={aiLoading || !inputText.trim()}
              className="px-3 py-1.5 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 text-white hover:opacity-90 disabled:opacity-50 transition text-xs font-bold flex items-center gap-1.5 shadow-xs"
            >
              {aiLoading ? <Zap className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
              AI Polish & Academic Flow
            </button>
            <button
              onClick={() => handleAiAssist('summarize')}
              disabled={aiLoading || !inputText.trim()}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition text-xs font-bold"
            >
              AI TL;DR Summary
            </button>
          </div>

          <button
            onClick={() => setShowHistory(!showHistory)}
            className="text-xs font-bold text-slate-500 hover:text-blue-600 transition flex items-center gap-1"
          >
            <History className="w-3.5 h-3.5" /> Recent History ({history.length})
          </button>
        </div>

        {aiMessage && (
          <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-xs font-semibold text-blue-700 dark:text-blue-300 flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>{aiMessage}</span>
          </div>
        )}

        {/* History Drawer */}
        {showHistory && (
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300 pb-2 border-b border-slate-200 dark:border-slate-800">
              <span>Saved Text Snapshots</span>
              <button
                onClick={() => {
                  setHistory([]);
                  localStorage.removeItem(`writing_history_${spec.id}`);
                }}
                className="text-[10px] text-rose-500 hover:underline"
              >
                Clear History
              </button>
            </div>
            {history.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No saved history snapshots yet.</p>
            ) : (
              <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                {history.map((snip) => (
                  <div
                    key={snip.id}
                    onClick={() => setInputText(snip.text)}
                    className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 hover:border-blue-500 cursor-pointer transition flex items-center justify-between text-xs"
                  >
                    <span className="text-slate-700 dark:text-slate-300 font-mono text-[11px] truncate max-w-md">
                      {snip.preview}
                    </span>
                    <span className="text-[10px] text-slate-400 shrink-0 flex items-center gap-1">
                      <RotateCcw className="w-3 h-3 text-blue-500" /> {snip.timestamp}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Syntax Validation Error Alert (if applicable) */}
      {(transformResult as any).error && (
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
          <div>
            <span className="font-extrabold block">Syntax Validation Issue:</span>
            <span>{(transformResult as any).error}</span>
          </div>
        </div>
      )}

      {/* Reusable Statistics Panel */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm uppercase tracking-wider flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-blue-600" /> Real-time Writing Statistics
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800/80 text-center space-y-0.5">
            <span className="text-xl font-black text-slate-900 dark:text-slate-100 block">
              {stats.words.toLocaleString()}
            </span>
            <span className="text-[10px] font-bold uppercase text-slate-400">Words</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800/80 text-center space-y-0.5">
            <span className="text-xl font-black text-slate-900 dark:text-slate-100 block">
              {stats.characters.toLocaleString()}
            </span>
            <span className="text-[10px] font-bold uppercase text-slate-400">Characters</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800/80 text-center space-y-0.5">
            <span className="text-xl font-black text-slate-900 dark:text-slate-100 block">
              {stats.sentences.toLocaleString()}
            </span>
            <span className="text-[10px] font-bold uppercase text-slate-400">Sentences</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800/80 text-center space-y-0.5">
            <span className="text-xl font-black text-slate-900 dark:text-slate-100 block">
              {stats.paragraphs.toLocaleString()}
            </span>
            <span className="text-[10px] font-bold uppercase text-slate-400">Paragraphs</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-blue-50/60 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 text-center space-y-0.5">
            <span className="text-xl font-black text-blue-600 dark:text-blue-400 block flex items-center justify-center gap-1">
              <Clock className="w-4 h-4" /> {stats.readingTimeMinutes}m
            </span>
            <span className="text-[10px] font-bold uppercase text-blue-600/80 dark:text-blue-400/80">
              Read Time
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-amber-50/60 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900/40 text-center space-y-0.5">
            <span className="text-xl font-black text-amber-600 dark:text-amber-400 block flex items-center justify-center gap-1">
              <Volume2 className="w-4 h-4" /> {stats.speakingTimeMinutes}m
            </span>
            <span className="text-[10px] font-bold uppercase text-amber-600/80 dark:text-amber-400/80">
              Speech Time
            </span>
          </div>
        </div>

        {/* Readability Metric Bar */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700 dark:text-slate-300">Flesch Reading Ease:</span>
            <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400 font-extrabold font-mono">
              {stats.fleschKincaidScore} / 100
            </span>
            <span className="text-slate-500 dark:text-slate-400">({stats.fleschKincaidGrade})</span>
          </div>
        </div>
      </div>

      {/* Reusable Quality Suggestions Panel */}
      {suggestions.length > 0 && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-500" /> Content Insights & Quality Suggestions
          </h3>
          <div className="space-y-2">
            {suggestions.map((sug) => (
              <div
                key={sug.id}
                className={`p-3 rounded-2xl border text-xs flex items-start gap-3 ${
                  sug.type === 'error'
                    ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 text-rose-700 dark:text-rose-300'
                    : sug.type === 'warning'
                    ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 text-amber-800 dark:text-amber-300'
                    : sug.type === 'success'
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 text-emerald-800 dark:text-emerald-300'
                    : 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 text-blue-800 dark:text-blue-300'
                }`}
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-bold block">{sug.title}</span>
                  <span className="opacity-90 leading-relaxed">{sug.message}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Output Panel & Action Toolbar */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base flex items-center gap-2">
            <Check className="w-5 h-5 text-emerald-500" /> Transformed Output Preview
          </h3>

          {/* Reusable Action Buttons: Copy, Download, Print, Share */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => handleCopy(transformResult.output || inputText)}
              className="px-3 py-1.5 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition text-xs font-bold flex items-center gap-1.5 shadow-xs"
            >
              <Copy className="w-3.5 h-3.5" /> {copied ? 'Copied!' : 'Copy Result'}
            </button>

            <button
              onClick={handleDownload}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition text-xs font-bold flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-blue-500" /> Download
            </button>

            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition text-xs font-bold flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5 text-slate-500" /> Print
            </button>

            <button
              onClick={handleShare}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition text-xs font-bold flex items-center gap-1.5"
            >
              <Share2 className="w-3.5 h-3.5 text-indigo-500" /> {shareCopied ? 'Link Copied!' : 'Share'}
            </button>
          </div>
        </div>

        {/* Formatted Output Display */}
        <div className="relative">
          <textarea
            readOnly
            value={transformResult.output || inputText}
            className="w-full h-48 p-4 rounded-2xl bg-slate-900 text-slate-100 font-mono text-xs leading-relaxed outline-hidden resize-y"
          />
        </div>
      </div>

      {/* Ads Banner Placeholder */}
      <AdPlaceholder placement="content_bottom" format="banner" />

      {/* Automatic FAQs */}
      {spec.faqs && spec.faqs.length > 0 && (
        <FAQSection title={`${spec.name} Frequently Asked Questions`} items={spec.faqs} />
      )}
    </div>
  );
};

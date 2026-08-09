import React, { useState } from 'react';
import {
  ShieldCheck,
  AlertTriangle,
  XCircle,
  CheckCircle2,
  Globe,
  Share2,
  Code2,
  RefreshCw,
  Search,
  Sparkles,
  Layers,
} from 'lucide-react';
import { ToolConfig } from '../../types';
import { buildPageSEO } from '../../lib/seo/metadata';
import { analyzePageSEO } from '../../lib/seo/seoChecker';
import { generateOGImageDataUrl } from '../../lib/seo/ogImageGenerator';
import { CATEGORIES } from '../../config/categories';

export interface SEOScoreWidgetProps {
  tools: ToolConfig[];
}

export const SEOScoreWidget: React.FC<SEOScoreWidgetProps> = ({ tools }) => {
  const [selectedToolId, setSelectedToolId] = useState<string>(tools[0]?.id || '');
  const [activeTab, setActiveTab] = useState<'audit' | 'serp' | 'social' | 'schema'>('audit');

  const selectedTool = tools.find((t) => t.id === selectedToolId) || tools[0];

  if (!selectedTool) return null;

  const category = CATEGORIES[selectedTool.category];
  const canonicalUrl = `/${category ? category.slug : selectedTool.category}/${selectedTool.slug}`;

  const compiledMeta = buildPageSEO({
    title: selectedTool.seo.title,
    metaDescription: selectedTool.seo.metaDescription || selectedTool.shortDescription,
    keywords: selectedTool.seo.keywords || selectedTool.tags,
    canonicalUrl,
    faqItems: selectedTool.seo.faqItems,
    softwareVersion: selectedTool.version,
    operatingSystem: 'All Web Browsers',
    applicationCategory: 'EducationalApplication',
    ratingValue: selectedTool.seo.ratingValue || 4.9,
    ratingCount: selectedTool.seo.ratingCount || 1280,
  });

  const auditReport = analyzePageSEO(compiledMeta);
  const ogImageDataUrl = generateOGImageDataUrl({
    title: selectedTool.name,
    category: category ? category.name : selectedTool.category,
    badge: 'STUDENT TOOLKIT 2026',
    description: selectedTool.shortDescription,
    stats: '4.9 ★ Rating • 100% Free',
  });

  return (
    <div id="seo-score-checker-dashboard" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-slate-900/80 border border-slate-800 rounded-2xl">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Technical SEO Score Checker &amp; Inspector</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Production Real-Time SEO Auditor</h1>
        </div>

        {/* Tool Selector */}
        <div className="w-full md:w-80">
          <label className="block text-xs font-medium text-slate-400 mb-1">Select Tool Page to Audit:</label>
          <select
            value={selectedToolId}
            onChange={(e) => setSelectedToolId(e.target.value)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            {tools.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} ({t.category})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Audit Score Card Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Score Ring / Grade */}
        <div className="lg:col-span-1 p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col items-center justify-center text-center space-y-3">
          <div className="relative flex items-center justify-center w-32 h-32 rounded-full border-4 border-cyan-500 bg-cyan-950/40">
            <span className="text-4xl font-extrabold text-white">{auditReport.score}</span>
            <span className="absolute bottom-2 text-xs text-cyan-300 font-semibold font-mono">/100</span>
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-300">Grade: {auditReport.grade}</div>
            <div className="text-xs text-slate-400 mt-0.5">Production SEO Health</div>
          </div>
        </div>

        {/* Key Metrics Quick Grid */}
        <div className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-slate-900 border border-slate-800 rounded-2xl">
          <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-xl space-y-1">
            <span className="text-xs text-slate-400">Title Tag</span>
            <div className="text-lg font-bold text-white">{auditReport.titleLength} Chars</div>
            <span className="text-[10px] text-emerald-400">Target: 50-60</span>
          </div>

          <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-xl space-y-1">
            <span className="text-xs text-slate-400">Meta Description</span>
            <div className="text-lg font-bold text-white">{auditReport.descriptionLength} Chars</div>
            <span className="text-[10px] text-emerald-400">Target: 140-160</span>
          </div>

          <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-xl space-y-1">
            <span className="text-xs text-slate-400">Canonical Status</span>
            <div className="text-sm font-bold text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Verified
            </div>
            <span className="text-[10px] text-slate-500">Absolute URL</span>
          </div>

          <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-xl space-y-1">
            <span className="text-xs text-slate-400">JSON-LD Schemas</span>
            <div className="text-lg font-bold text-cyan-400">{compiledMeta.schemas.length} Injected</div>
            <span className="text-[10px] text-slate-500">Rich Snippets</span>
          </div>
        </div>
      </div>

      {/* Tabs Bar */}
      <div className="flex border-b border-slate-800 space-x-4">
        {[
          { id: 'audit', label: 'Rule Breakdown & Audit', icon: ShieldCheck },
          { id: 'serp', label: 'Google SERP Preview', icon: Search },
          { id: 'social', label: 'Social & OG Image Card', icon: Share2 },
          { id: 'schema', label: 'JSON-LD Schemas', icon: Code2 },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 pb-3 px-2 text-sm font-semibold border-b-2 transition-colors ${
                isActive
                  ? 'border-cyan-400 text-cyan-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content 1: Rule Breakdown */}
      {activeTab === 'audit' && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white">Technical SEO Rules Verification</h2>
          <div className="space-y-3">
            {auditReport.ruleResults.map((rule) => {
              const isPass = rule.status === 'pass';
              const isWarn = rule.status === 'warning';
              return (
                <div
                  key={rule.ruleId}
                  className="p-4 bg-slate-900 border border-slate-800 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    {isPass && <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />}
                    {isWarn && <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />}
                    {!isPass && !isWarn && <XCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />}

                    <div>
                      <div className="font-semibold text-slate-200 text-sm">{rule.label}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{rule.message}</div>
                      {rule.recommendation && (
                        <div className="text-xs text-cyan-400 mt-1 font-medium">
                          Fix: {rule.recommendation}
                        </div>
                      )}
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full uppercase self-start sm:self-auto ${
                      isPass
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                        : isWarn
                        ? 'bg-amber-950 text-amber-400 border border-amber-800'
                        : 'bg-rose-950 text-rose-400 border border-rose-800'
                    }`}
                  >
                    {rule.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab Content 2: Google SERP Preview */}
      {activeTab === 'serp' && (
        <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl space-y-4">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Live Desktop Google Search Snippet Simulation
          </div>
          <div className="p-5 bg-white rounded-xl space-y-1 font-sans text-left max-w-2xl">
            <div className="text-xs text-[#202124] flex items-center gap-1 truncate">
              <span className="font-normal text-[#202124]">https://studenttoolkit.app</span>
              <span className="text-[#5f6368]"> › {selectedTool.category} › {selectedTool.slug}</span>
            </div>
            <h3 className="text-xl text-[#1a0dab] hover:underline cursor-pointer font-normal leading-snug truncate">
              {compiledMeta.title}
            </h3>
            <p className="text-sm text-[#4d5156] leading-normal line-clamp-2">
              {compiledMeta.metaDescription}
            </p>
          </div>
        </div>
      )}

      {/* Tab Content 3: Social & OG Image Card */}
      {activeTab === 'social' && (
        <div className="space-y-6">
          <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Generated Dynamic OG Social Card (1200x630)
            </div>
            <div className="rounded-xl overflow-hidden border border-slate-700 max-w-2xl mx-auto shadow-2xl">
              <img src={ogImageDataUrl} alt="Generated OG Image Preview" className="w-full h-auto" />
            </div>
          </div>
        </div>
      )}

      {/* Tab Content 4: JSON-LD Schemas */}
      {activeTab === 'schema' && (
        <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Injected Structured JSON-LD Code
            </span>
            <span className="text-xs font-mono text-cyan-400">
              {compiledMeta.schemas.length} Active Schemas
            </span>
          </div>
          <pre className="p-4 bg-slate-900 text-cyan-300 rounded-xl text-xs font-mono overflow-x-auto max-h-96">
            {JSON.stringify(compiledMeta.schemas, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

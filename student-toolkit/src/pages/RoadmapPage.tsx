import React from 'react';
import { seoRegistry } from '../registry/SEORegistry';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Calendar, CheckCircle2, Sparkles, Zap, Shield, Globe, Cpu, Users, Layers, Award } from 'lucide-react';

export const RoadmapPage: React.FC = () => {
  const seoPackage = seoRegistry.generatePageSEOPackage(
    '12-Month Enterprise Expansion Roadmap (1M+ MAU Plan) - Student Toolkit',
    'Strategic 12-month product & engineering roadmap for expanding Student Toolkit to 1 million monthly active university students with enterprise AI, LMS integrations, and multi-region edge scale.',
    '/roadmap'
  );

  const quarters = [
    {
      quarter: 'Q1 2026',
      title: 'Multimodal AI & Zero-Latency Performance Engine',
      status: 'In Active Deployment',
      badgeColor: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
      highlights: [
        'Integrated Gemini 3.6 Flash server-side AI proxy across all study tools.',
        'Core Web Vitals optimization achieving LCP < 1.2s and CLS < 0.005.',
        'Service Worker offline PWA engine for non-stop offline GPA calculations.',
        'Unified Analytics Engine tracking GA4, GSC queries, and Microsoft Clarity heatmaps.',
      ],
    },
    {
      quarter: 'Q2 2026',
      title: 'Enterprise LMS & Campus Webhooks',
      status: 'Under Development',
      badgeColor: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
      highlights: [
        'Canvas & Blackboard LMS grade book automatic OAuth synchronization.',
        'University Single Sign-On (SAML 2.0 & Shibboleth) for Campus Pass tier.',
        'Programmatic Developer API v2 with Webhook event triggers for student projects.',
        'Automated citation verification against CrossRef & PubMed research APIs.',
      ],
    },
    {
      quarter: 'Q3 2026',
      title: 'Global Multi-Region Edge & Real-Time Collaboration',
      status: 'Planned Stage',
      badgeColor: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
      highlights: [
        'Cloudflare Workers / Fastly edge rendering for <30ms response globally.',
        'Real-time multiplayer collaborative study rooms & PDF annotation canvas.',
        'Gemini Live Audio TTS/STT integration for hands-free voice study sessions.',
        'Expanded Digital Template Marketplace with 100+ new Notion Academic OS kits.',
      ],
    },
    {
      quarter: 'Q4 2026',
      title: 'Native Mobile Apps & Autonomous AI Research Agents',
      status: 'Planned Stage',
      badgeColor: 'bg-indigo-500/10 text-indigo-600 border-indigo-500/20',
      highlights: [
        'Native iOS & Android apps built with React Native / Capacitor engine.',
        'Autonomous AI Literature Review Agent capable of reading 50+ papers concurrently.',
        'Institutional analytics portal for university department leads.',
        'SOC 2 Type II compliance audit & enterprise grade encryption.',
      ],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <SEOHead metadata={seoPackage} />

      <Breadcrumbs items={[{ label: '12-Month Enterprise Roadmap' }]} />

      {/* Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 border border-slate-800 shadow-2xl space-y-4 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Scaled for 1 Million Monthly Active Users
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
          12-Month Engineering & Product Roadmap
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Our strategic vision for building the world’s most performant, accessible, and comprehensive student productivity ecosystem.
        </p>
      </div>

      {/* Roadmap Quarters Timeline */}
      <div className="space-y-8 max-w-4xl mx-auto">
        {quarters.map((q, idx) => (
          <div
            key={idx}
            className="p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-4 shadow-sm hover:border-blue-500 transition-all relative overflow-hidden"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <span className="px-3.5 py-1.5 bg-blue-600 text-white font-black text-xs rounded-xl">
                  {q.quarter}
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {q.title}
                </h3>
              </div>
              <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${q.badgeColor}`}>
                {q.status}
              </span>
            </div>

            <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
              {q.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{h}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* SLA Guarantees */}
      <div className="p-8 bg-slate-900 text-white rounded-3xl border border-slate-800 max-w-4xl mx-auto space-y-6 shadow-xl">
        <h3 className="text-xl font-bold text-center flex items-center justify-center gap-2">
          <Award className="w-5 h-5 text-amber-400" /> Platform Quality & SLA Commitments
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center text-xs">
          <div className="p-4 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-1">
            <div className="text-2xl font-black text-emerald-400">99.99% Uptime</div>
            <p className="text-slate-400">Redundant Cloud Run containers across 3 availability zones</p>
          </div>

          <div className="p-4 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-1">
            <div className="text-2xl font-black text-blue-400">&lt; 50ms Edge Latency</div>
            <p className="text-slate-400">Global CDN static caching & instant browser workers</p>
          </div>

          <div className="p-4 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-1">
            <div className="text-2xl font-black text-amber-400">Zero File Retention</div>
            <p className="text-slate-400">PDFs & uploaded files are processed strictly in-memory</p>
          </div>
        </div>
      </div>
    </div>
  );
};

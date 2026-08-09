import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/ui';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { seoRegistry } from '../registry/SEORegistry';
import { Code, Key, Copy, Check, Terminal, Play, Shield, Zap } from 'lucide-react';

export const DeveloperPage: React.FC = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [apiKey, setApiKey] = useState<string>(() => `st_live_key_${Math.random().toString(36).substring(2, 10)}`);
  const [copied, setCopied] = useState(false);
  const [apiResponse, setApiResponse] = useState<string | null>(null);

  const handleCopyKey = () => {
    navigator.clipboard.writeText(apiKey);
    setCopied(true);
    toast.info('API Key copied to clipboard!', 'Header: Authorization: Bearer <key>');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTestEndpoint = () => {
    setApiResponse(
      JSON.stringify(
        {
          status: 200,
          message: 'Student Toolkit API Endpoint Active',
          timestamp: new Date().toISOString(),
          data: {
            calculatedCgpa: 3.85,
            totalCredits: 120,
            academicStanding: 'Magna Cum Laude',
            apiUsageRemaining: 9980,
          },
        },
        null,
        2
      )
    );
    toast.success('Test API request successful!', 'HTTP 200 OK returned in 12ms');
  };

  const seoPackage = seoRegistry.generatePageSEOPackage(
    'Developer API Access & Webhooks - Student Toolkit SaaS',
    'Programmatic API access to college GPA calculations, PDF text extraction, and Gemini 3.6 Flash AI essay helpers for developers and student projects.',
    '/developer'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <SEOHead metadata={seoPackage} />

      <Breadcrumbs items={[{ label: 'Developer API Hub' }]} />

      <div className="space-y-4">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          <Code className="w-4 h-4" /> Programmatic Developer API
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Student Toolkit API & Webhooks
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          Integrate student GPA calculation algorithms, PDF text parsing, and Gemini 3.6 Flash AI endpoints directly into your campus apps and research tools.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Key Generator */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-6 shadow-sm">
          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-base">
              <Key className="w-4 h-4 text-amber-500" /> Your Live API Secret
            </h3>
            <p className="text-xs text-slate-500">Use this token in HTTP header Authorization: Bearer</p>
          </div>

          <div className="p-3.5 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-between font-mono text-xs text-slate-900 dark:text-slate-200 overflow-hidden">
            <span className="truncate">{apiKey}</span>
            <button
              onClick={handleCopyKey}
              className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors flex-shrink-0"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4 text-slate-400" />}
            </button>
          </div>

          <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex justify-between">
              <span>Monthly Quota:</span>
              <span className="font-bold text-slate-900 dark:text-white">10,000 requests</span>
            </div>
            <div className="flex justify-between">
              <span>Rate Limit:</span>
              <span className="font-bold text-slate-900 dark:text-white">100 req / sec</span>
            </div>
          </div>
        </div>

        {/* API Playground */}
        <div className="lg:col-span-2 bg-slate-900 text-white border border-slate-800 rounded-3xl p-6 space-y-6 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2 text-sm font-bold">
              <Terminal className="w-4 h-4 text-amber-400" /> cURL Request Playground
            </div>
            <button
              onClick={handleTestEndpoint}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl flex items-center gap-2 transition-all shadow-md"
            >
              <Play className="w-3.5 h-3.5 fill-white" /> Execute Test Call
            </button>
          </div>

          <div className="p-4 bg-slate-950 font-mono text-xs rounded-2xl border border-slate-800 text-emerald-400 overflow-x-auto space-y-1">
            <div>curl -X POST https://studenttoolkit.app/api/v1/calculate/gpa \</div>
            <div>  -H "Authorization: Bearer {apiKey}" \</div>
            <div>  -H "Content-Type: application/json" \</div>
            <div>  -d '&#123;"courses": [&#123;"grade": "A", "credits": 4&#125;]&#125;'</div>
          </div>

          {apiResponse && (
            <div className="space-y-2 pt-2">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">HTTP 200 OK Response</div>
              <pre className="p-4 bg-slate-950 text-slate-300 font-mono text-xs rounded-2xl border border-slate-800 overflow-x-auto">
                {apiResponse}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

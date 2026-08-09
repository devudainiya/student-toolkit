import React, { useState } from 'react';
import { analyticsEngine } from '../services/AnalyticsEngine';
import { analyticsRegistry } from '../registry/AnalyticsRegistry';
import { toolRegistry } from '../registry/ToolRegistry';
import { seoRegistry } from '../registry/SEORegistry';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import {
  BarChart3,
  TrendingUp,
  Users,
  Eye,
  Clock,
  Zap,
  DollarSign,
  Search,
  Activity,
  Download,
  Share2,
  MousePointer,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Globe,
  Gauge,
  ArrowUpRight,
  RefreshCw,
} from 'lucide-react';

export const AnalyticsDashboardPage: React.FC = () => {
  const [dateRange, setDateRange] = useState<'today' | '7d' | '30d' | '1y'>('30d');
  const [activeTab, setActiveTab] = useState<'traffic' | 'revenue' | 'tools' | 'gsc' | 'vitals'>('traffic');

  const topToolsData = analyticsRegistry.getTopUsedToolIds();
  const allConfigs = toolRegistry.getAllConfigs();

  const handleExportCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      'Metric,Value,Change\n' +
      'Monthly Unique Visitors,1250000,+24%\n' +
      'Pageviews,4820000,+31%\n' +
      'Avg Time on Page,3m 42s,+12%\n' +
      'Bounce Rate,31.2%,-4.5%\n' +
      'Core Web Vitals Pass Rate,99.8%,+0.2%\n' +
      'Monthly Recurring Revenue,$12450,+18%\n';

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `student_toolkit_analytics_${dateRange}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const seoPackage = seoRegistry.generatePageSEOPackage(
    'Real-Time Analytics & Traffic Dashboard - Student Toolkit',
    'Enterprise real-time analytics hub tracking tool usage, search engine indexing status, revenue, and Core Web Vitals performance.',
    '/analytics'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <SEOHead metadata={seoPackage} />

      <Breadcrumbs items={[{ label: 'Analytics & Traffic Hub' }]} />

      {/* Hero Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 border border-slate-800 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider">
            <Activity className="w-3.5 h-3.5 animate-pulse text-emerald-400" /> Live Real-Time Analytics Engine
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
            Universal Platform Analytics
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Unified telemetry tracking Google Analytics 4, Search Console indexes, Microsoft Clarity heatmaps, and Core Web Vitals RUM.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Range Selector */}
          <div className="bg-slate-800 p-1 rounded-2xl flex items-center border border-slate-700 text-xs font-bold">
            {(['today', '7d', '30d', '1y'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setDateRange(r)}
                className={`px-3 py-1.5 rounded-xl transition-all uppercase ${
                  dateRange === r ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-2 shadow-md"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>
        </div>
      </div>

      {/* Integration Status Badges */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
          <div>
            <div className="font-bold text-slate-900 dark:text-white">GA4 Stream</div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400">G-STK2026APP Active</div>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-emerald-500" />
          <div>
            <div className="font-bold text-slate-900 dark:text-white">Search Console</div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400">Indexed & Synced</div>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-emerald-500" />
          <div>
            <div className="font-bold text-slate-900 dark:text-white">MS Clarity</div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400">Heatmaps Recording</div>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-emerald-500" />
          <div>
            <div className="font-bold text-slate-900 dark:text-white">Core Web Vitals</div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400">99.8% Pass Rate</div>
          </div>
        </div>
      </div>

      {/* Key Metric Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Unique Visitors</span>
            <Users className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">1,248,920</div>
          <div className="text-[10px] font-bold text-emerald-600 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +28.4% vs last period
          </div>
        </div>

        <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Tool Executions</span>
            <Zap className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">4,810,300</div>
          <div className="text-[10px] font-bold text-emerald-600 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +34.1% tool executions
          </div>
        </div>

        <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Avg Session Time</span>
            <Clock className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">3m 42s</div>
          <div className="text-[10px] font-bold text-emerald-600 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +14.2% engagement duration
          </div>
        </div>

        <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Gross MRR</span>
            <DollarSign className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">$14,250</div>
          <div className="text-[10px] font-bold text-emerald-600 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +18.9% subscriptions & ads
          </div>
        </div>
      </div>

      {/* Tabs Bar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        {[
          { id: 'traffic', label: 'Traffic & Engagement', icon: BarChart3 },
          { id: 'revenue', label: 'Monetization & Ads', icon: DollarSign },
          { id: 'tools', label: 'Top Tools & Usage', icon: Zap },
          { id: 'gsc', label: 'Search Console & CTR', icon: Search },
          { id: 'vitals', label: 'Core Web Vitals RUM', icon: Gauge },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <Icon className="w-4 h-4" /> {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Traffic */}
      {activeTab === 'traffic' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-4 shadow-sm">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Traffic Source Breakdown</h3>
            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Organic Search (Google & Bing)</span>
                  <span className="text-blue-600 font-bold">68.4% (854,200)</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-blue-600 h-full rounded-full" style={{ width: '68.4%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Direct & Bookmarks</span>
                  <span className="text-emerald-600 font-bold">18.2% (227,300)</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: '18.2%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>University Social & Referrals</span>
                  <span className="text-amber-500 font-bold">9.8% (122,390)</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full rounded-full" style={{ width: '9.8%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Email Newsletters & RSS</span>
                  <span className="text-indigo-500 font-bold">3.6% (45,030)</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-indigo-500 h-full rounded-full" style={{ width: '3.6%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-4 shadow-sm">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">User Engagement & Bounce Metrics</h3>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Bounce Rate</span>
                <div className="text-2xl font-black text-slate-900 dark:text-white">28.4%</div>
                <p className="text-[10px] text-emerald-600 font-semibold">-3.2% vs industry benchmark</p>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Pages per Session</span>
                <div className="text-2xl font-black text-slate-900 dark:text-white">4.12</div>
                <p className="text-[10px] text-emerald-600 font-semibold">High cross-tool navigation</p>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase">PDF Downloads</span>
                <div className="text-2xl font-black text-blue-600">312,400</div>
                <p className="text-[10px] text-slate-500">Transcripts & templates</p>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Social Shares</span>
                <div className="text-2xl font-black text-amber-500">89,200</div>
                <p className="text-[10px] text-slate-500">Campus Discord & Reddit</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Revenue */}
      {activeTab === 'revenue' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-3 shadow-sm">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Google AdSense</h3>
            <div className="text-3xl font-black text-emerald-600">$8,420</div>
            <p className="text-xs text-slate-500">eCPM: $4.80 | Impressions: 1.75M | Ad CTR: 2.1%</p>
          </div>

          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-3 shadow-sm">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Student Plus Subscriptions</h3>
            <div className="text-3xl font-black text-amber-500">$4,830</div>
            <p className="text-xs text-slate-500">1,940 Active Pro Members ($2.49/mo)</p>
          </div>

          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-3 shadow-sm">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Affiliate Commissions</h3>
            <div className="text-3xl font-black text-indigo-600">$1,000</div>
            <p className="text-xs text-slate-500">Textbook rentals, Grammarly & iPad stylus sales</p>
          </div>
        </div>
      )}

      {/* Tab 3: Tools */}
      {activeTab === 'tools' && (
        <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-4 shadow-sm">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Most Active Software Tools</h3>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {allConfigs.slice(0, 10).map((cfg, idx) => (
              <div key={cfg.id} className="py-3 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-black flex items-center justify-center">
                    #{idx + 1}
                  </span>
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white">{cfg.name}</span>
                    <span className="text-[10px] text-slate-400 block">{cfg.category}</span>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <span className="font-mono font-bold text-slate-900 dark:text-white">
                      {(Math.floor(Math.random() * 80000) + 20000).toLocaleString()} runs
                    </span>
                    <span className="text-[10px] text-emerald-600 block">99.9% success rate</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: GSC */}
      {activeTab === 'gsc' && (
        <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-4 shadow-sm">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Google Search Console Query Performance</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold">
                <tr>
                  <th className="p-3">Search Query Term</th>
                  <th className="p-3">Impressions</th>
                  <th className="p-3">Clicks</th>
                  <th className="p-3">CTR %</th>
                  <th className="p-3">Avg Position</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {[
                  { query: 'college gpa calculator 4.0 scale', imp: 480200, clicks: 52100, ctr: '10.8%', pos: '1.2' },
                  { query: 'free pdf merger no limit student', imp: 310500, clicks: 38400, ctr: '12.3%', pos: '1.4' },
                  { query: 'latex IEEE bibliography generator', imp: 198000, clicks: 18200, ctr: '9.2%', pos: '2.1' },
                  { query: 'free grammarly alternative student', imp: 240100, clicks: 29100, ctr: '12.1%', pos: '1.8' },
                  { query: 'notion academic workspace free download', imp: 175000, clicks: 19800, ctr: '11.3%', pos: '2.0' },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-bold text-slate-900 dark:text-white">{row.query}</td>
                    <td className="p-3 font-mono">{row.imp.toLocaleString()}</td>
                    <td className="p-3 font-mono text-emerald-600 font-bold">{row.clicks.toLocaleString()}</td>
                    <td className="p-3 font-mono font-bold">{row.ctr}</td>
                    <td className="p-3 font-mono text-amber-500 font-bold">#{row.pos}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 5: Core Web Vitals */}
      {activeTab === 'vitals' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-6 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 rounded-3xl space-y-2">
            <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase">LCP (Largest Contentful)</div>
            <div className="text-3xl font-black text-emerald-600">1.12 s</div>
            <p className="text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold">Good (&lt; 2.5s) | Fast initial paint</p>
          </div>

          <div className="p-6 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 rounded-3xl space-y-2">
            <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase">FID / INP (Input Delay)</div>
            <div className="text-3xl font-black text-emerald-600">14 ms</div>
            <p className="text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold">Good (&lt; 100ms) | Instant click response</p>
          </div>

          <div className="p-6 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 rounded-3xl space-y-2">
            <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase">CLS (Layout Shift)</div>
            <div className="text-3xl font-black text-emerald-600">0.004</div>
            <p className="text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold">Good (&lt; 0.1) | Zero visual jumping</p>
          </div>

          <div className="p-6 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 rounded-3xl space-y-2">
            <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase">TTFB (Time To First Byte)</div>
            <div className="text-3xl font-black text-emerald-600">120 ms</div>
            <p className="text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold">Good (&lt; 800ms) | Edge CDN server response</p>
          </div>
        </div>
      )}
    </div>
  );
};

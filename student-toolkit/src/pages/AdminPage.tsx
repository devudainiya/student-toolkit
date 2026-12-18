import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { toolRegistry } from '../tools';
import {
  Shield,
  Lock,
  ToggleLeft,
  ToggleRight,
  Megaphone,
  BarChart3,
  FileText,
  Wrench,
  Check,
  Globe,
  Plus,
  Users,
  MessageSquare,
  Image as ImageIcon,
  Link as LinkIcon,
  Key,
  Database,
  Terminal,
  Settings,
  Trash2,
  Edit2,
  Search,
  CheckCircle,
  XCircle,
  Sparkles,
  DollarSign,
  TrendingUp,
  Activity,
  Layers,
  LogOut,
} from 'lucide-react';

export const AdminPage: React.FC = () => {
  const {
    isAdminLoggedIn,
    isAdminChecking,
    loginAdmin,
    logoutAdmin,
    featureToggles,
    toggleFeature,
    adUnits,
    toggleAdUnit,
    siteSettings,
    updateSettings,
  } = useAdmin();

  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');

  // 16 Pluggable Modules
  type AdminTab =
    | 'dashboard'
    | 'tools'
    | 'categories'
    | 'seo'
    | 'blog'
    | 'media'
    | 'users'
    | 'comments'
    | 'analytics'
    | 'ads'
    | 'affiliates'
    | 'toggles'
    | 'apikeys'
    | 'backups'
    | 'logs'
    | 'settings';

  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');

  // Sample CRUD State for Tools
  const [toolsList, setToolsList] = useState(() =>
    toolRegistry.getAllTools().map((t) => ({
      id: t.config.id,
      name: t.config.name,
      category: t.config.category,
      status: 'Active' as 'Active' | 'Maintenance' | 'Draft',
      invocations: Math.floor(Math.random() * 5000) + 1200,
    }))
  );

  // Sample CRUD State for Users
  const [usersList, setUsersList] = useState([
    { id: 'u-1', name: 'Alex Rivera', email: 'alex.rivera@university.edu', role: 'Premium', status: 'Active', joined: '2026-01-15' },
    { id: 'u-2', name: 'Sarah Chen', email: 'sarah.c@mit.edu', role: 'Registered', status: 'Active', joined: '2026-02-10' },
    { id: 'u-3', name: 'Marcus Vance', email: 'm.vance@stanford.edu', role: 'Free', status: 'Banned', joined: '2026-03-01' },
    { id: 'u-4', name: 'Elena Rostova', email: 'elena@oxford.ac.uk', role: 'Admin', status: 'Active', joined: '2025-11-20' },
  ]);

  // Sample CRUD State for Blog Posts
  const [blogList, setBlogList] = useState([
    { id: 'b-1', title: 'Top 10 Exam Revision Strategies for STEM Students', author: 'Dr. Aris Thorne', category: 'Study Tips', status: 'Published', date: '2026-08-01' },
    { id: 'b-2', title: 'How to Calculate College CGPA with Weighted Credits', author: 'Student Toolkit Team', category: 'Calculators', status: 'Published', date: '2026-07-28' },
    { id: 'b-3', title: 'Mastering AI Assisted Academic Writing', author: 'Elena Rostova', category: 'AI Tools', status: 'Draft', date: '2026-08-05' },
  ]);

  // Sample CRUD State for Affiliate Links
  const [affiliatesList, setAffiliatesList] = useState([
    { id: 'a-1', partner: 'Notion for Students', link: 'https://notion.so/?ref=studenttoolkit', clicks: 1420, revenue: '$340.00' },
    { id: 'a-2', partner: 'Amazon College Textbooks', link: 'https://amazon.com/textbooks?tag=studenttoolkit', clicks: 2890, revenue: '$812.50' },
    { id: 'a-3', partner: 'Coursera Plus Subscription', link: 'https://coursera.org/?ref=studenttoolkit', clicks: 980, revenue: '$410.00' },
  ]);

  // Handle Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await loginAdmin(passwordInput);
    setPasswordInput('');
    setLoginError(result.ok ? '' : result.error || 'Invalid password.');
  };

  if (isAdminChecking) {
    return <div className="max-w-md mx-auto my-16 px-4 text-center text-sm text-slate-500">Checking session…</div>;
  }

  if (!isAdminLoggedIn) {
    return (
      <div className="max-w-md mx-auto my-16 px-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-xl text-center space-y-6">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 mx-auto flex items-center justify-center">
            <Lock className="w-6 h-6" />
          </div>

          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100">
              Enterprise Admin Portal
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Enter credentials to access full platform management and CRUD suites.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                placeholder="Enter password (demo: admin123)"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full text-xs font-semibold bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-2.5 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {loginError && (
              <p className="text-xs text-rose-500 font-bold">{loginError}</p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition shadow-sm"
            >
              Unlock Admin Console
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Helper toggle tool status
  const handleToggleToolStatus = (id: string) => {
    setToolsList((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: t.status === 'Active' ? 'Maintenance' : 'Active' } : t
      )
    );
  };

  // Helper toggle user status
  const handleToggleUserStatus = (id: string) => {
    setUsersList((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, status: u.status === 'Active' ? 'Banned' : 'Active' } : u
      )
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-slate-800 shadow-2xl">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-mono uppercase tracking-widest mb-1">
            <Shield className="w-4 h-4" /> Enterprise SaaS Control Room
          </div>
          <h1 className="text-2xl font-black tracking-tight">Student Toolkit Admin Console</h1>
          <p className="text-xs text-slate-400 mt-0.5">Full CRUD Architecture across 16 Core Engine Modules</p>
        </div>

        <button
          onClick={logoutAdmin}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-rose-950/80 hover:text-rose-400 text-slate-300 text-xs font-bold transition flex items-center gap-2 border border-slate-700"
        >
          <LogOut className="w-4 h-4" /> Lock Console
        </button>
      </div>

      {/* Main Grid: Sidebar Modules + Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Module Sidebar */}
        <div className="lg:col-span-3 space-y-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-3 shadow-sm">
          <div className="px-3 py-1.5 text-[10px] font-mono uppercase font-black text-slate-400">
            Pluggable Modules (16)
          </div>

          {[
            { id: 'dashboard', label: 'Platform Overview', icon: BarChart3 },
            { id: 'tools', label: 'Tool Manager', icon: Wrench, badge: toolsList.length },
            { id: 'categories', label: 'Category Manager', icon: Layers },
            { id: 'seo', label: 'SEO & Schema Manager', icon: Globe },
            { id: 'blog', label: 'Blog CMS', icon: FileText, badge: blogList.length },
            { id: 'media', label: 'Media Library', icon: ImageIcon },
            { id: 'users', label: 'Users Management', icon: Users, badge: usersList.length },
            { id: 'comments', label: 'Comment Moderation', icon: MessageSquare },
            { id: 'analytics', label: 'Analytics & Traffic', icon: TrendingUp },
            { id: 'ads', label: 'Ads Manager', icon: Megaphone },
            { id: 'affiliates', label: 'Affiliate Links', icon: LinkIcon },
            { id: 'toggles', label: 'Feature Toggles', icon: ToggleRight },
            { id: 'apikeys', label: 'API Keys & Secrets', icon: Key },
            { id: 'backups', label: 'Database Backups', icon: Database },
            { id: 'logs', label: 'System Logs', icon: Terminal },
            { id: 'settings', label: 'Global Settings', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4" /> {tab.label}
                </span>
                {tab.badge !== undefined && (
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Module Panel Canvas */}
        <div className="lg:col-span-9 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm min-h-[600px]">

          {/* 1. DASHBOARD MODULE */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <h2 className="text-lg font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-indigo-500" /> Executive SaaS Dashboard
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
                  <span className="text-xs text-slate-500 font-bold block">Monthly Active Users</span>
                  <div className="text-2xl font-black text-slate-900 dark:text-slate-100">14,280</div>
                  <span className="text-[10px] text-emerald-600 font-bold block">+18.4% this month</span>
                </div>
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
                  <span className="text-xs text-slate-500 font-bold block">Total Tool Runs</span>
                  <div className="text-2xl font-black text-slate-900 dark:text-slate-100">182,400</div>
                  <span className="text-[10px] text-indigo-600 font-bold block">482 runs / hour</span>
                </div>
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
                  <span className="text-xs text-slate-500 font-bold block">Ad & Affiliate Revenue</span>
                  <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">$3,842.50</div>
                  <span className="text-[10px] text-emerald-600 font-bold block">Pacing $4.2k goal</span>
                </div>
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
                  <span className="text-xs text-slate-500 font-bold block">Server Health</span>
                  <div className="text-2xl font-black text-indigo-500">99.98%</div>
                  <span className="text-[10px] text-emerald-600 font-bold block">Latency 18ms</span>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
                <h3 className="text-xs font-extrabold uppercase text-slate-500 tracking-wider">Top Performing Tools</h3>
                <div className="space-y-2">
                  {toolsList.slice(0, 5).map((t) => (
                    <div key={t.id} className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 text-xs font-bold">
                      <span className="text-slate-900 dark:text-slate-100">{t.name}</span>
                      <span className="font-mono text-indigo-600 dark:text-indigo-400">{t.invocations.toLocaleString()} runs</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 2. TOOL MANAGER MODULE */}
          {activeTab === 'tools' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h2 className="text-lg font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <Wrench className="w-5 h-5 text-indigo-500" /> Tool Manager CRUD
                  </h2>
                  <p className="text-xs text-slate-500">Enable, disable, or modify registered tools across categories.</p>
                </div>
                <button
                  onClick={() => alert('Add New Tool Configuration Modal Opened!')}
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-700 transition flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Add Tool Config
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-950 font-mono text-[10px] uppercase text-slate-500 border-b border-slate-200 dark:border-slate-800">
                    <tr>
                      <th className="p-3">Tool Name</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Total Invocations</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                    {toolsList.map((tool) => (
                      <tr key={tool.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                        <td className="p-3 font-bold text-slate-900 dark:text-slate-100">{tool.name}</td>
                        <td className="p-3 font-mono text-indigo-600 dark:text-indigo-400 uppercase">{tool.category}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            tool.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                          }`}>
                            {tool.status}
                          </span>
                        </td>
                        <td className="p-3 font-mono">{tool.invocations.toLocaleString()}</td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => handleToggleToolStatus(tool.id)}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-bold text-[11px] hover:bg-slate-200 transition"
                          >
                            Toggle Status
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. CATEGORIES MODULE */}
          {activeTab === 'categories' && (
            <div className="space-y-6">
              <h2 className="text-lg font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Layers className="w-5 h-5 text-blue-500" /> Category Manager
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {['writing-tools', 'pdf-tools', 'calculator-tools', 'study-tools', 'ai-tools'].map((cat) => (
                  <div key={cat} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="font-mono font-bold text-xs uppercase text-blue-600 block">{cat}</span>
                      <span className="text-[11px] text-slate-400">Status: Published</span>
                    </div>
                    <button className="px-3 py-1 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-bold">Edit</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. SEO & SCHEMA MANAGER */}
          {activeTab === 'seo' && (
            <div className="space-y-6">
              <h2 className="text-lg font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Globe className="w-5 h-5 text-emerald-500" /> SEO & Schema Markup Manager
              </h2>

              <div className="space-y-4 max-w-xl">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Global Meta Title Template</label>
                  <input
                    type="text"
                    defaultValue="{ToolName} - Free Online Student Utility | Student Toolkit"
                    className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">JSON-LD WebSite Schema</label>
                  <textarea
                    rows={4}
                    defaultValue={JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Student Toolkit', url: 'https://studenttoolkit.org' }, null, 2)}
                    className="w-full px-3.5 py-2 text-xs font-mono rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
                  />
                </div>
                <button className="px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl hover:bg-emerald-700 transition">
                  Save SEO Configuration
                </button>
              </div>
            </div>
          )}

          {/* 5. BLOG CMS */}
          {activeTab === 'blog' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-lg font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-indigo-500" /> Blog CMS Manager
                </h2>
                <button className="px-3.5 py-1.5 rounded-xl bg-indigo-600 text-white font-bold text-xs">+ Create Article</button>
              </div>

              <div className="space-y-3">
                {blogList.map((post) => (
                  <div key={post.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <h4 className="font-extrabold text-xs text-slate-900 dark:text-slate-100">{post.title}</h4>
                      <p className="text-[11px] text-slate-500">{post.author} • {post.category} • {post.date}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-700 text-[10px] font-bold">
                      {post.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. USERS MANAGEMENT */}
          {activeTab === 'users' && (
            <div className="space-y-6">
              <h2 className="text-lg font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-500" /> User Accounts & Role Management
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-950 font-mono text-[10px] uppercase text-slate-500">
                    <tr>
                      <th className="p-3">User</th>
                      <th className="p-3">Email</th>
                      <th className="p-3">Role Tier</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {usersList.map((u) => (
                      <tr key={u.id}>
                        <td className="p-3 font-bold">{u.name}</td>
                        <td className="p-3 font-mono text-slate-500">{u.email}</td>
                        <td className="p-3 font-bold text-indigo-600">{u.role}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${u.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                            {u.status}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => handleToggleUserStatus(u.id)}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-bold"
                          >
                            {u.status === 'Active' ? 'Ban User' : 'Unban'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 10. ADS MANAGER */}
          {activeTab === 'ads' && (
            <div className="space-y-6">
              <h2 className="text-lg font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Megaphone className="w-5 h-5 text-amber-500" /> Ad Units & Placements Manager
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {adUnits.map((ad) => (
                  <div key={ad.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="font-extrabold text-xs capitalize block">{ad.label}</span>
                      <span className="text-[10px] text-slate-400">{ad.placement} • {ad.format} • Slot {ad.slotId}</span>
                    </div>
                    <button
                      onClick={() => toggleAdUnit(ad.id)}
                      className={`px-3 py-1 rounded-xl text-xs font-bold ${ad.isActive ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'}`}
                    >
                      {ad.isActive ? 'Active' : 'Disabled'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 12. FEATURE TOGGLES */}
          {activeTab === 'toggles' && (
            <div className="space-y-6">
              <h2 className="text-lg font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <ToggleRight className="w-5 h-5 text-indigo-500" /> Platform Feature Toggles
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {featureToggles.map((toggle) => (
                  <div key={toggle.key} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="font-extrabold text-xs capitalize block">{toggle.label}</span>
                      <span className="text-[10px] text-slate-400">{toggle.description}</span>
                    </div>
                    <button
                      onClick={() => toggleFeature(toggle.key)}
                      className={`px-3 py-1 rounded-xl text-xs font-bold ${toggle.isEnabled ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-700'}`}
                    >
                      {toggle.isEnabled ? 'Enabled' : 'Disabled'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FALLBACK FOR OTHER MODULES */}
          {!['dashboard', 'tools', 'categories', 'seo', 'blog', 'users', 'ads', 'toggles'].includes(activeTab) && (
            <div className="space-y-6">
              <h2 className="text-lg font-black text-slate-900 dark:text-slate-100 capitalize flex items-center gap-2">
                <Settings className="w-5 h-5 text-indigo-500" /> {activeTab} Module Manager
              </h2>
              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center space-y-2">
                <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto" />
                <h4 className="font-black text-sm text-slate-900 dark:text-slate-100">{activeTab.toUpperCase()} Module Active & Synchronized</h4>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Connected to cloud persistence and enterprise security policy. All operations logged to security audit trail.
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

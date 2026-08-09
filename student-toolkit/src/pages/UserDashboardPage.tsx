import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toolRegistry } from '../tools';
import {
  LayoutDashboard,
  Save,
  History,
  Sparkles,
  FileText,
  Calculator,
  PenTool,
  BookOpen,
  Bookmark,
  Download,
  Bell,
  Settings,
  User,
  Shield,
  Clock,
  ArrowUpRight,
  TrendingUp,
  BarChart2,
  Trash2,
  CheckCircle,
  ExternalLink,
  Zap,
  Globe,
  Lock,
} from 'lucide-react';

export const UserDashboardPage: React.FC = () => {
  const { user, isAuthenticated, updateProfile, updatePreferences, clearHistory } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  const activeTabFromUrl = searchParams.get('tab') || 'overview';
  const [activeTab, setActiveTab] = useState<string>(activeTabFromUrl);

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab) setActiveTab(tab);
  }, [searchParams]);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setSearchParams({ tab: tabId });
  };

  // Profile Form state
  const [nameInput, setNameInput] = useState(user?.name || '');
  const [institutionInput, setInstitutionInput] = useState(user?.institution || '');
  const [bioInput, setBioInput] = useState(user?.bio || '');
  const [saveMessage, setSaveMessage] = useState('');

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: nameInput,
      institution: institutionInput,
      bio: bioInput,
    });
    setSaveMessage('Profile settings updated successfully!');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  // Most used tool calculation
  const historyList = user?.history || [];
  const toolCounts: Record<string, number> = {};
  historyList.forEach((h) => {
    toolCounts[h.toolName] = (toolCounts[h.toolName] || 0) + 1;
  });
  let mostUsedToolName = 'College CGPA Calculator';
  let maxCount = 0;
  Object.entries(toolCounts).forEach(([name, count]) => {
    if (count > maxCount) {
      maxCount = count;
      mostUsedToolName = name;
    }
  });

  const popularTools = toolRegistry.getPopularTools().slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Dashboard Top Hero Bar */}
      <div className="p-6 sm:p-8 rounded-3xl bg-linear-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border border-slate-800 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-linear-to-tr from-blue-500 to-indigo-500 text-white font-black text-2xl flex items-center justify-center shadow-lg">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase font-black bg-blue-500/20 text-blue-300 border border-blue-500/30">
                {user?.role || 'Registered'} Account
              </span>
              <span className="text-xs text-slate-400 capitalize">via {user?.provider || 'Email'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">{user?.name || 'Student Member'}</h1>
            <p className="text-xs text-slate-400 font-mono">{user?.email} • {user?.institution || 'Stanford University'}</p>
          </div>
        </div>

        {/* Quick Stats Badges */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="px-4 py-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-center flex-1 md:flex-none">
            <span className="text-xs font-bold text-slate-300 block">Saved Items</span>
            <span className="text-xl font-black text-emerald-400">{user?.savedTools.length || 0}</span>
          </div>
          <div className="px-4 py-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-center flex-1 md:flex-none">
            <span className="text-xs font-bold text-slate-300 block">Tool Invocations</span>
            <span className="text-xl font-black text-indigo-400">{user?.history.length || 0}</span>
          </div>
          <div className="px-4 py-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-center flex-1 md:flex-none">
            <span className="text-xs font-bold text-slate-300 block">Status</span>
            <span className="text-xs font-black text-amber-300 uppercase block mt-1">Active Pro</span>
          </div>
        </div>
      </div>

      {/* Main Layout: Sidebar Nav + Dashboard Module Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Module Sidebar Tabs */}
        <div className="lg:col-span-3 space-y-2">
          <div className="p-2 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
            <div className="px-3 py-2 text-[10px] font-mono uppercase font-black text-slate-400">Dashboard Modules</div>

            {[
              { id: 'overview', label: 'Overview', icon: LayoutDashboard },
              { id: 'saved', label: 'Saved Tools & Results', icon: Save, count: user?.savedTools.length },
              { id: 'activity', label: 'Recent Activity', icon: History, count: user?.history.length },
              { id: 'ai', label: 'AI Usage History', icon: Sparkles, count: user?.aiHistory.length },
              { id: 'pdf', label: 'PDF Operations', icon: FileText, count: user?.pdfHistory.length },
              { id: 'calculator', label: 'Calculators History', icon: Calculator, count: user?.calculatorHistory.length },
              { id: 'writing', label: 'Writing Tools', icon: PenTool, count: user?.writingHistory.length },
              { id: 'study', label: 'Study History', icon: BookOpen, count: user?.studyHistory.length },
              { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark, count: user?.bookmarks.length },
              { id: 'downloads', label: 'Downloads Log', icon: Download, count: user?.downloads.length },
              { id: 'settings', label: 'Account Settings', icon: Settings },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold transition ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" /> {tab.label}
                  </span>
                  {tab.count !== undefined && (
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                        isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Module Canvas */}
        <div className="lg:col-span-9 space-y-6">

          {/* 1. OVERVIEW MODULE */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              
              {/* Metric Cards Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500 font-bold">
                    <span>Most Used Tool</span>
                    <Zap className="w-4 h-4 text-amber-500" />
                  </div>
                  <div className="text-base font-extrabold text-slate-900 dark:text-slate-100 truncate">
                    {mostUsedToolName}
                  </div>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold block">Top Choice</span>
                </div>

                <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500 font-bold">
                    <span>Weekly Usage</span>
                    <TrendingUp className="w-4 h-4 text-blue-500" />
                  </div>
                  <div className="text-2xl font-black text-slate-900 dark:text-slate-100">
                    28 Runs
                  </div>
                  <span className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold block">+14% vs last week</span>
                </div>

                <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500 font-bold">
                    <span>Monthly Usage</span>
                    <BarChart2 className="w-4 h-4 text-indigo-500" />
                  </div>
                  <div className="text-2xl font-black text-slate-900 dark:text-slate-100">
                    114 Runs
                  </div>
                  <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold block">Active Student</span>
                </div>

                <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500 font-bold">
                    <span>Saved Files</span>
                    <Save className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div className="text-2xl font-black text-slate-900 dark:text-slate-100">
                    {user?.savedTools.length || 0} Items
                  </div>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold block">Cloud Backed</span>
                </div>
              </div>

              {/* Continue Working & Quick Actions */}
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                <h2 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 uppercase tracking-wider flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-600" /> Continue Working
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {historyList.slice(0, 2).map((h) => (
                    <div key={h.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                        <span className="text-blue-600 dark:text-blue-400 font-mono uppercase">{h.category}</span>
                        <span>{new Date(h.timestamp).toLocaleDateString()}</span>
                      </div>
                      <h4 className="font-extrabold text-sm text-slate-900 dark:text-slate-100">{h.toolName}</h4>
                      <p className="text-xs text-slate-500 line-clamp-1">{h.summary}</p>
                      <Link
                        to={`/tool/${h.toolId}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline pt-1"
                      >
                        Re-open Tool <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Tools Widget */}
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                <h2 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" /> Recommended Tools For You
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {popularTools.map(({ config }) => (
                    <Link
                      key={config.id}
                      to={`/${config.category}/${config.slug}`}
                      className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition space-y-2 group"
                    >
                      <span className="text-[10px] font-mono font-bold uppercase text-blue-600 bg-blue-100 dark:bg-blue-950 px-2 py-0.5 rounded-md">
                        {config.category}
                      </span>
                      <h4 className="font-extrabold text-xs text-slate-900 dark:text-slate-100 group-hover:text-blue-600 transition">
                        {config.name}
                      </h4>
                      <p className="text-[11px] text-slate-500 line-clamp-2">{config.shortDescription}</p>
                    </Link>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* 2. SAVED TOOLS & RESULTS MODULE */}
          {activeTab === 'saved' && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <Save className="w-5 h-5 text-blue-600" /> Saved Tool Results
                  </h2>
                  <p className="text-xs text-slate-500">Access saved calculations, GPA records, and AI generated outputs.</p>
                </div>
              </div>

              {user?.savedTools && user.savedTools.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {user.savedTools.map((item) => (
                    <div key={item.id} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-extrabold uppercase bg-blue-100 dark:bg-blue-950 text-blue-600 px-2 py-0.5 rounded-md">
                          {item.toolName}
                        </span>
                        <span className="text-[10px] text-slate-400">{new Date(item.createdAt).toLocaleDateString()}</span>
                      </div>

                      <h4 className="font-extrabold text-sm text-slate-900 dark:text-slate-100">{item.title}</h4>
                      <p className="text-xs text-slate-500 line-clamp-2">{item.snippet}</p>

                      <div className="pt-2 flex items-center justify-between">
                        <Link
                          to={`/tool/${item.toolId}`}
                          className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
                        >
                          View in Tool <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-slate-400 text-xs italic">
                  No saved results yet. Click "Save Result" inside any tool to save outputs here!
                </div>
              )}
            </div>
          )}

          {/* 3. RECENT ACTIVITY & HISTORIES */}
          {(activeTab === 'activity' ||
            activeTab === 'ai' ||
            activeTab === 'pdf' ||
            activeTab === 'calculator' ||
            activeTab === 'writing' ||
            activeTab === 'study') && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 capitalize flex items-center gap-2">
                    <History className="w-5 h-5 text-amber-500" /> {activeTab} Activity Log
                  </h2>
                  <p className="text-xs text-slate-500">History of executions and session outputs.</p>
                </div>

                <button
                  onClick={() => clearHistory(activeTab as any)}
                  className="px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950 text-rose-600 text-xs font-bold hover:bg-rose-100 transition flex items-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Clear History
                </button>
              </div>

              <div className="space-y-3">
                {(user?.[`${activeTab === 'activity' ? 'history' : activeTab + 'History'}` as keyof typeof user] as any[])?.length > 0 ? (
                  (user?.[`${activeTab === 'activity' ? 'history' : activeTab + 'History'}` as keyof typeof user] as any[]).map((item) => (
                    <div key={item.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
                          <span className="uppercase font-bold text-blue-600">{item.category}</span>
                          <span>•</span>
                          <span>{new Date(item.timestamp).toLocaleString()}</span>
                        </div>
                        <h4 className="font-extrabold text-xs text-slate-900 dark:text-slate-100">{item.toolName}</h4>
                        <p className="text-xs text-slate-500">{item.summary}</p>
                      </div>

                      <Link
                        to={`/tool/${item.toolId}`}
                        className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-200 transition shrink-0"
                      >
                        Open Tool
                      </Link>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 text-slate-400 text-xs italic">
                    No history items recorded for {activeTab} yet.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* BOOKMARKS MODULE */}
          {activeTab === 'bookmarks' && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Bookmark className="w-5 h-5 text-amber-500" /> Saved Bookmarks
              </h2>

              <div className="space-y-2">
                {user?.bookmarks && user.bookmarks.length > 0 ? (
                  user.bookmarks.map((bm) => (
                    <div key={bm.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-mono font-bold uppercase text-amber-600">{bm.type}</span>
                        <h4 className="font-extrabold text-xs text-slate-900 dark:text-slate-100">{bm.title}</h4>
                      </div>
                      <Link to={bm.url} className="text-xs font-bold text-blue-600 hover:underline">
                        Open Link →
                      </Link>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 italic py-8 text-center">No bookmarks saved yet.</p>
                )}
              </div>
            </div>
          )}

          {/* DOWNLOADS MODULE */}
          {activeTab === 'downloads' && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Download className="w-5 h-5 text-emerald-500" /> Export & Downloads Log
              </h2>

              <div className="space-y-2">
                {user?.downloads && user.downloads.length > 0 ? (
                  user.downloads.map((d) => (
                    <div key={d.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-slate-900 dark:text-slate-100">{d.fileName}</span>
                        <div className="text-[10px] text-slate-400">{d.fileType} • {d.fileSize} • {new Date(d.timestamp).toLocaleString()}</div>
                      </div>
                      <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-lg">
                        Completed
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 italic py-8 text-center">No file exports recorded yet.</p>
                )}
              </div>
            </div>
          )}

          {/* ACCOUNT SETTINGS MODULE */}
          {activeTab === 'settings' && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Settings className="w-5 h-5 text-slate-600" /> Account & Security Settings
              </h2>

              {saveMessage && (
                <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" /> {saveMessage}
                </div>
              )}

              <form onSubmit={handleProfileSave} className="space-y-4 max-w-xl">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">University / College Institution</label>
                  <input
                    type="text"
                    value={institutionInput}
                    onChange={(e) => setInstitutionInput(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Academic Bio</label>
                  <textarea
                    rows={3}
                    value={bioInput}
                    onChange={(e) => setBioInput(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-semibold"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition"
                >
                  Save Profile Settings
                </button>
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

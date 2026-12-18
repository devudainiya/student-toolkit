import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth, AuthProviderType } from '../../context/AuthContext';
import {
  User,
  History,
  Settings,
  LogOut,
  Shield,
  LayoutDashboard,
  Sparkles,
  Save,
  Lock,
  Globe,
  Github,
} from 'lucide-react';

export const UserProfileMenu: React.FC = () => {
  const { user, isAuthenticated, login, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [authProviderTab, setAuthProviderTab] = useState<AuthProviderType>('email');

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput) {
      login(emailInput, nameInput || 'Student Member', authProviderTab);
      setShowLoginModal(false);
      setEmailInput('');
      setNameInput('');
    }
  };

  const handleOAuthLogin = (provider: AuthProviderType, defaultName: string, defaultEmail: string) => {
    login(defaultEmail, defaultName, provider);
    setShowLoginModal(false);
  };

  if (!isAuthenticated) {
    return (
      <>
        <button
          onClick={() => setShowLoginModal(true)}
          className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition flex items-center gap-1.5"
        >
          <User className="w-3.5 h-3.5" />
          <span>Sign In</span>
        </button>

        {showLoginModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-sm w-full p-6 shadow-2xl space-y-4">
              <div className="text-center space-y-1">
                <div className="w-10 h-10 rounded-2xl bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto mb-2">
                  <User className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black text-slate-900 dark:text-slate-100">Student Account Sign In</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Access your saved calculations, AI outputs &amp; study planners.</p>
              </div>

              {/* OAuth Provider Buttons */}
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => handleOAuthLogin('google', 'Alex Rivera', 'alex.rivera@university.edu')}
                  className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 transition flex items-center justify-center gap-2"
                >
                  <Globe className="w-4 h-4 text-rose-500" /> Continue with Google
                </button>
                <button
                  type="button"
                  onClick={() => handleOAuthLogin('github', 'Dev Student', 'dev@student.org')}
                  className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 transition flex items-center justify-center gap-2"
                >
                  <Github className="w-4 h-4 text-slate-900 dark:text-white" /> Continue with GitHub
                </button>
                <button
                  type="button"
                  onClick={() => handleOAuthLogin('microsoft', 'Campus Member', 'member@campus.edu')}
                  className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 transition flex items-center justify-center gap-2"
                >
                  <Lock className="w-4 h-4 text-blue-500" /> Continue with Microsoft
                </button>
              </div>

              <div className="relative flex items-center justify-center my-2">
                <div className="border-t border-slate-200 dark:border-slate-800 w-full" />
                <span className="bg-white dark:bg-slate-900 px-2 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider absolute">
                  Or Email Sign In
                </span>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Alex Rivera"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Student Email</label>
                  <input
                    type="email"
                    required
                    placeholder="student@university.edu"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 font-semibold"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowLoginModal(false)}
                    className="flex-1 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 transition"
                  >
                    Sign In
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
      >
        <div className="w-8 h-8 rounded-xl bg-linear-to-tr from-blue-600 to-indigo-600 text-white text-xs font-black flex items-center justify-center shadow-md">
          {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
        </div>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-[calc(100vw-2rem)] max-w-xs sm:w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl p-3 z-50 space-y-3">
          {/* User Header Badge */}
          <div className="p-3 bg-slate-50 dark:bg-slate-800/80 rounded-2xl space-y-1">
            <div className="font-extrabold text-sm text-slate-900 dark:text-slate-100 truncate">{user?.name}</div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">{user?.email}</div>
            <div className="flex items-center gap-2 pt-1">
              <span className="px-2 py-0.5 rounded-md text-[9px] font-mono uppercase font-extrabold bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                {user?.role} Tier
              </span>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 capitalize">via {user?.provider}</span>
            </div>
          </div>

          {/* Quick Dashboard Links */}
          <div className="space-y-1 text-xs font-bold text-slate-700 dark:text-slate-300">
            <Link
              to="/dashboard"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-950/40 text-blue-600 dark:text-blue-400 transition"
            >
              <span className="flex items-center gap-2">
                <LayoutDashboard className="w-4 h-4" /> User Dashboard
              </span>
              <Sparkles className="w-3.5 h-3.5" />
            </Link>

            <Link
              to="/dashboard?tab=saved"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <span className="flex items-center gap-2">
                <Save className="w-4 h-4 text-emerald-500" /> Saved Results
              </span>
              <span className="text-[10px] font-mono font-bold bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded-full">
                {user?.savedTools.length || 0}
              </span>
            </Link>

            <Link
              to="/dashboard?tab=activity"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <span className="flex items-center gap-2">
                <History className="w-4 h-4 text-amber-500" /> Activity Logs
              </span>
              <span className="text-[10px] font-mono font-bold bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded-full">
                {user?.history.length || 0}
              </span>
            </Link>

            <Link
              to="/dashboard?tab=settings"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <Settings className="w-4 h-4 text-slate-500" /> Account Settings
            </Link>

            <div className="border-t border-slate-100 dark:border-slate-800 my-1 pt-1">
              <Link
                to="/admin"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition text-indigo-600 dark:text-indigo-400"
              >
                <Shield className="w-4 h-4" /> Admin Portal
              </Link>
            </div>
          </div>

          {/* Logout */}
          <div className="border-t border-slate-100 dark:border-slate-800 pt-1">
            <button
              onClick={() => {
                logout();
                setIsOpen(false);
              }}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

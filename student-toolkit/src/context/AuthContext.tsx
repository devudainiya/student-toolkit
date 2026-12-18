import React, { createContext, useContext, useState, useEffect } from 'react';
import { csrfEngine, sanitizeInput } from '../services/security';

export type UserRole = 'free' | 'registered' | 'premium' | 'admin' | 'superadmin';
export type AuthProviderType = 'email' | 'google' | 'github' | 'microsoft' | 'oauth';

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  language: string;
  emailNotifications: boolean;
  toolTipsEnabled: boolean;
  autoSave: boolean;
}

export interface HistoryItem {
  id: string;
  toolId: string;
  toolName: string;
  category: string;
  timestamp: string;
  summary: string;
  data?: any;
}

export interface DownloadItem {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: string;
  toolId: string;
  toolName: string;
  timestamp: string;
}

export interface BookmarkItem {
  id: string;
  title: string;
  url: string;
  type: 'tool' | 'article' | 'collection';
  timestamp: string;
}

export interface SavedToolResult {
  id: string;
  toolId: string;
  toolName: string;
  title: string;
  snippet: string;
  fullContent: any;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  role: UserRole;
  provider: AuthProviderType;
  institution?: string;
  bio?: string;
  createdAt: string;
  preferences: UserPreferences;
  favoriteToolIds: string[];
  savedTools: SavedToolResult[];
  history: HistoryItem[];
  aiHistory: HistoryItem[];
  pdfHistory: HistoryItem[];
  calculatorHistory: HistoryItem[];
  writingHistory: HistoryItem[];
  studyHistory: HistoryItem[];
  bookmarks: BookmarkItem[];
  downloads: DownloadItem[];
}

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isAnonymous: boolean;
  token: string | null;
  csrfToken: string;
  login: (email: string, name?: string, provider?: AuthProviderType, role?: UserRole) => void;
  logout: () => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  updatePreferences: (prefs: Partial<UserPreferences>) => void;
  toggleFavorite: (toolId: string) => void;
  isFavorite: (toolId: string) => boolean;
  saveToolResult: (result: Omit<SavedToolResult, 'id' | 'createdAt'>) => void;
  addHistoryEntry: (entry: Omit<HistoryItem, 'id' | 'timestamp'>) => void;
  addDownload: (download: Omit<DownloadItem, 'id' | 'timestamp'>) => void;
  addBookmark: (bookmark: Omit<BookmarkItem, 'id' | 'timestamp'>) => void;
  clearHistory: (type?: 'all' | 'ai' | 'pdf' | 'calculator' | 'writing' | 'study') => void;
  upgradeRole: (newRole: UserRole) => void;
}

// Only these roles can exist in the browser. 'premium', 'admin' and 'superadmin' require a server to verify.
const clampRole = (role: UserRole | undefined): UserRole => (role === 'free' ? 'free' : 'registered');

const DEFAULT_PREFERENCES: UserPreferences = {
  theme: 'system',
  language: 'en',
  emailNotifications: true,
  toolTipsEnabled: true,
  autoSave: true,
};

const DEMO_REGISTERED_USER: UserProfile = {
  id: 'usr-student-8821',
  name: 'Alex Rivera',
  email: 'alex.rivera@university.edu',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  role: 'registered',
  provider: 'google',
  institution: 'Stanford University',
  bio: 'Computer Science Major | Junior Year',
  createdAt: '2026-01-15',
  preferences: DEFAULT_PREFERENCES,
  favoriteToolIds: ['cgpa-calculator', 'pomodoro-timer', 'flashcard-creator', 'word-counter', 'ai-essay-outliner'],
  savedTools: [
    {
      id: 'saved-1',
      toolId: 'cgpa-calculator',
      toolName: 'College CGPA Calculator',
      title: 'Spring Semester 2026 Transcript',
      snippet: 'CGPA: 3.85 (18 Credits)',
      fullContent: { gpa: 3.85, credits: 18 },
      createdAt: '2026-08-04T10:15:00Z',
    },
    {
      id: 'saved-2',
      toolId: 'formula-sheet-generator',
      toolName: 'STEM Formula Sheet',
      title: 'Physics Mechanics Formula Note',
      snippet: 'E = m · c², F = m · a',
      fullContent: { subject: 'Physics' },
      createdAt: '2026-08-05T14:30:00Z',
    },
  ],
  history: [
    { id: 'h-1', toolId: 'cgpa-calculator', toolName: 'College CGPA Calculator', category: 'study-tools', timestamp: '2026-08-05T18:20:00Z', summary: 'Calculated 3.85 CGPA' },
    { id: 'h-2', toolId: 'word-counter', toolName: 'Word & Character Counter', category: 'writing-tools', timestamp: '2026-08-05T16:10:00Z', summary: 'Analyzed 1,420 words document' },
  ],
  aiHistory: [
    { id: 'ai-1', toolId: 'ai-essay-outliner', toolName: 'AI Essay Outliner', category: 'ai-tools', timestamp: '2026-08-05T12:00:00Z', summary: 'Generated outline for Distributed Systems thesis' },
  ],
  pdfHistory: [
    { id: 'pdf-1', toolId: 'pdf-merger', toolName: 'Client-Side PDF Merger', category: 'pdf-tools', timestamp: '2026-08-04T15:00:00Z', summary: 'Merged 3 PDF chapters into single document' },
  ],
  calculatorHistory: [
    { id: 'calc-1', toolId: 'cgpa-calculator', toolName: 'College CGPA Calculator', category: 'study-tools', timestamp: '2026-08-05T18:20:00Z', summary: 'CGPA calculated: 3.85' },
    { id: 'calc-2', toolId: 'attendance-calculator', toolName: 'College Attendance Calculator', category: 'study-tools', timestamp: '2026-08-03T09:00:00Z', summary: '84.0% Attendance - Safe to bunk 3 lectures' },
  ],
  writingHistory: [
    { id: 'w-1', toolId: 'word-counter', toolName: 'Word Counter', category: 'writing-tools', timestamp: '2026-08-05T16:10:00Z', summary: '1,420 words | 8,920 chars | 12 min read' },
  ],
  studyHistory: [
    { id: 's-1', toolId: 'pomodoro-timer', toolName: 'Pomodoro Focus Timer', category: 'study-tools', timestamp: '2026-08-05T20:00:00Z', summary: 'Completed 4 Focus Cycles (100 mins)' },
  ],
  bookmarks: [
    { id: 'b-1', title: 'Top 10 Exam Revision Strategies for STEM Students', url: '/blog/top-10-exam-revision-strategies', type: 'article', timestamp: '2026-08-02' },
    { id: 'b-2', title: 'Ultimate AI Writing Toolkit', url: '/collections/ai-writing-suite', type: 'collection', timestamp: '2026-08-01' },
  ],
  downloads: [
    { id: 'd-1', fileName: 'Spring_2026_Transcript_Summary.pdf', fileType: 'PDF', fileSize: '142 KB', toolId: 'cgpa-calculator', toolName: 'College CGPA Calculator', timestamp: '2026-08-05T18:25:00Z' },
  ],
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('st_user_session_v2');
      if (saved) {
        const parsed = JSON.parse(saved) as UserProfile;
        // SECURITY: a role stored in the browser can be edited by anyone, so never trust it.
        return { ...parsed, role: clampRole(parsed.role) };
      }
      // Default to DEMO_REGISTERED_USER so user features are immediately visible
      return DEMO_REGISTERED_USER;
    } catch {
      return DEMO_REGISTERED_USER;
    }
  });

  // SECURITY: there is no server-issued token yet. The old fake (unsigned) JWT was removed because it
  // protected nothing. When real accounts are added (e.g. Supabase / Firebase Auth), expose the real token here.
  const token: string | null = null;

  const csrfToken = csrfEngine.getToken();

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('st_user_session_v2', JSON.stringify(user));
      } else {
        localStorage.removeItem('st_user_session_v2');
      }
    } catch {
      // ignore
    }
  }, [user]);

  const login = (
    email: string,
    name: string = 'Student Member',
    provider: AuthProviderType = 'email',
    role: UserRole = 'registered'
  ) => {
    const cleanEmail = sanitizeInput(email);
    const cleanName = sanitizeInput(name);
    const newUser: UserProfile = {
      id: `usr-${Date.now()}`,
      name: cleanName || 'Student Member',
      email: cleanEmail,
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(cleanName)}`,
      role: clampRole(role), // SECURITY: roles are never decided from the email text or by the browser
      provider,
      institution: 'University Student',
      createdAt: new Date().toISOString().split('T')[0],
      preferences: DEFAULT_PREFERENCES,
      favoriteToolIds: ['cgpa-calculator', 'pomodoro-timer', 'word-counter'],
      savedTools: [],
      history: [],
      aiHistory: [],
      pdfHistory: [],
      calculatorHistory: [],
      writingHistory: [],
      studyHistory: [],
      bookmarks: [],
      downloads: [],
    };
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (data: Partial<UserProfile>) => {
    if (!user) return;
    setUser((prev) => (prev ? { ...prev, ...data } : null));
  };

  const updatePreferences = (prefs: Partial<UserPreferences>) => {
    if (!user) return;
    setUser((prev) => (prev ? { ...prev, preferences: { ...prev.preferences, ...prefs } } : null));
  };

  const toggleFavorite = (toolId: string) => {
    if (!user) return;
    setUser((prev) => {
      if (!prev) return null;
      const exists = prev.favoriteToolIds.includes(toolId);
      const updatedFavorites = exists
        ? prev.favoriteToolIds.filter((id) => id !== toolId)
        : [...prev.favoriteToolIds, toolId];
      return { ...prev, favoriteToolIds: updatedFavorites };
    });
  };

  const isFavorite = (toolId: string) => {
    return user ? user.favoriteToolIds.includes(toolId) : false;
  };

  const saveToolResult = (result: Omit<SavedToolResult, 'id' | 'createdAt'>) => {
    if (!user) return;
    const newSaved: SavedToolResult = {
      ...result,
      id: `saved-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setUser((prev) => (prev ? { ...prev, savedTools: [newSaved, ...prev.savedTools] } : null));
  };

  const addHistoryEntry = (entry: Omit<HistoryItem, 'id' | 'timestamp'>) => {
    if (!user) return;
    const newEntry: HistoryItem = {
      ...entry,
      id: `h-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };

    setUser((prev) => {
      if (!prev) return null;
      const updatedHistory = [newEntry, ...prev.history.slice(0, 49)];
      const updated = { ...prev, history: updatedHistory };

      if (entry.category.includes('ai')) {
        updated.aiHistory = [newEntry, ...prev.aiHistory.slice(0, 49)];
      } else if (entry.category.includes('pdf')) {
        updated.pdfHistory = [newEntry, ...prev.pdfHistory.slice(0, 49)];
      } else if (entry.category.includes('study') || entry.toolId.includes('gpa') || entry.toolId.includes('attendance')) {
        updated.calculatorHistory = [newEntry, ...prev.calculatorHistory.slice(0, 49)];
        updated.studyHistory = [newEntry, ...prev.studyHistory.slice(0, 49)];
      } else if (entry.category.includes('writing')) {
        updated.writingHistory = [newEntry, ...prev.writingHistory.slice(0, 49)];
      }

      return updated;
    });
  };

  const addDownload = (download: Omit<DownloadItem, 'id' | 'timestamp'>) => {
    if (!user) return;
    const newDownload: DownloadItem = {
      ...download,
      id: `d-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    setUser((prev) => (prev ? { ...prev, downloads: [newDownload, ...prev.downloads] } : null));
  };

  const addBookmark = (bookmark: Omit<BookmarkItem, 'id' | 'timestamp'>) => {
    if (!user) return;
    const newBookmark: BookmarkItem = {
      ...bookmark,
      id: `b-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    setUser((prev) => (prev ? { ...prev, bookmarks: [newBookmark, ...prev.bookmarks] } : null));
  };

  const clearHistory = (type: 'all' | 'ai' | 'pdf' | 'calculator' | 'writing' | 'study' = 'all') => {
    if (!user) return;
    setUser((prev) => {
      if (!prev) return null;
      if (type === 'all') {
        return {
          ...prev,
          history: [],
          aiHistory: [],
          pdfHistory: [],
          calculatorHistory: [],
          writingHistory: [],
          studyHistory: [],
        };
      }
      return {
        ...prev,
        [`${type}History`]: [],
      };
    });
  };

  const upgradeRole = (_newRole: UserRole) => {
    // SECURITY: paid / elevated roles must be granted by a server after a verified payment or admin action.
    // Changing the role in the browser would let anyone give themselves Premium for free, so this is a no-op.
    console.warn('[Auth] Role upgrades are not available until server-side accounts and billing exist.');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isAnonymous: !user,
        token,
        csrfToken,
        login,
        logout,
        updateProfile,
        updatePreferences,
        toggleFavorite,
        isFavorite,
        saveToolResult,
        addHistoryEntry,
        addDownload,
        addBookmark,
        clearHistory,
        upgradeRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

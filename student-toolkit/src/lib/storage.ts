import { RecentTool, UserBookmark, AdminFeatureToggle } from '../types';
import { INITIAL_FEATURE_TOGGLES } from '../config/siteConfig';

const STORAGE_KEYS = {
  RECENT_TOOLS: 'st_recent_tools',
  BOOKMARKS: 'st_user_bookmarks',
  FEATURE_TOGGLES: 'st_admin_feature_toggles',
  ADMIN_AUTH: 'st_admin_session',
  THEME: 'st_theme_preference',
};

export function getRecentTools(): RecentTool[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RECENT_TOOLS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addRecentTool(toolId: string) {
  try {
    const current = getRecentTools().filter(t => t.toolId !== toolId);
    const updated = [{ toolId, accessedAt: new Date().toISOString() }, ...current].slice(0, 10);
    localStorage.setItem(STORAGE_KEYS.RECENT_TOOLS, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to save recent tool', e);
  }
}

export function getBookmarks(): UserBookmark[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BOOKMARKS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function toggleBookmark(toolId: string): boolean {
  try {
    const current = getBookmarks();
    const exists = current.some(b => b.toolId === toolId);
    let updated: UserBookmark[];
    
    if (exists) {
      updated = current.filter(b => b.toolId !== toolId);
    } else {
      updated = [...current, { toolId, savedAt: new Date().toISOString() }];
    }
    
    localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(updated));
    return !exists;
  } catch {
    return false;
  }
}

export function getFeatureToggles(): AdminFeatureToggle[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.FEATURE_TOGGLES);
    return raw ? JSON.parse(raw) : INITIAL_FEATURE_TOGGLES;
  } catch {
    return INITIAL_FEATURE_TOGGLES;
  }
}

export function saveFeatureToggles(toggles: AdminFeatureToggle[]) {
  try {
    localStorage.setItem(STORAGE_KEYS.FEATURE_TOGGLES, JSON.stringify(toggles));
  } catch (e) {
    console.error('Failed to save feature toggles', e);
  }
}

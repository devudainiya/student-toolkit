import React, { createContext, useContext, useEffect, useState } from 'react';
import { AdminFeatureToggle, AdUnitConfig, SiteSettings } from '../types';
import { INITIAL_FEATURE_TOGGLES, INITIAL_AD_UNITS, SITE_CONFIG } from '../config/siteConfig';
import { getFeatureToggles, saveFeatureToggles } from '../lib/storage';

interface AdminContextType {
  isAdminLoggedIn: boolean;
  isAdminChecking: boolean;
  loginAdmin: (pass: string) => Promise<{ ok: boolean; error?: string }>;
  logoutAdmin: () => Promise<void>;
  featureToggles: AdminFeatureToggle[];
  toggleFeature: (key: string) => void;
  adUnits: AdUnitConfig[];
  toggleAdUnit: (id: string) => void;
  siteSettings: SiteSettings;
  updateSettings: (settings: Partial<SiteSettings>) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // SECURITY: admin login is verified by the server (password in the ADMIN_PASSWORD environment variable).
  // The browser only holds an HttpOnly signed cookie that JavaScript cannot read or forge.
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);
  const [isAdminChecking, setIsAdminChecking] = useState<boolean>(true);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/admin/session', { credentials: 'same-origin' })
      .then((r) => (r.ok ? r.json() : { authenticated: false }))
      .then((d) => { if (!cancelled) setIsAdminLoggedIn(Boolean(d.authenticated)); })
      .catch(() => { if (!cancelled) setIsAdminLoggedIn(false); })
      .finally(() => { if (!cancelled) setIsAdminChecking(false); });
    return () => { cancelled = true; };
  }, []);

  const [featureToggles, setFeatureToggles] = useState<AdminFeatureToggle[]>(getFeatureToggles);
  const [adUnits, setAdUnits] = useState<AdUnitConfig[]>(INITIAL_AD_UNITS);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(SITE_CONFIG);

  const loginAdmin = async (pass: string): Promise<{ ok: boolean; error?: string }> => {
    try {
      const r = await fetch('/api/admin/login', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: pass }),
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.authenticated) {
        setIsAdminLoggedIn(true);
        return { ok: true };
      }
      return { ok: false, error: d.error || 'Login failed.' };
    } catch {
      return { ok: false, error: 'Could not reach the server.' };
    }
  };

  const logoutAdmin = async () => {
    setIsAdminLoggedIn(false);
    try {
      await fetch('/api/admin/logout', { method: 'POST', credentials: 'same-origin' });
    } catch {
      /* ignore */
    }
  };

  const toggleFeature = (key: string) => {
    const updated = featureToggles.map((f) =>
      f.key === key ? { ...f, isEnabled: !f.isEnabled } : f
    );
    setFeatureToggles(updated);
    saveFeatureToggles(updated);
  };

  const toggleAdUnit = (id: string) => {
    setAdUnits((prev) =>
      prev.map((ad) => (ad.id === id ? { ...ad, isActive: !ad.isActive } : ad))
    );
  };

  const updateSettings = (newSettings: Partial<SiteSettings>) => {
    setSiteSettings((prev) => ({ ...prev, ...newSettings }));
  };

  return (
    <AdminContext.Provider
      value={{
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
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) throw new Error('useAdmin must be used within AdminProvider');
  return context;
};

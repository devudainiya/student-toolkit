import React, { createContext, useContext, useState } from 'react';
import { AdminFeatureToggle, AdUnitConfig, SiteSettings } from '../types';
import { INITIAL_FEATURE_TOGGLES, INITIAL_AD_UNITS, SITE_CONFIG } from '../config/siteConfig';
import { getFeatureToggles, saveFeatureToggles } from '../lib/storage';

interface AdminContextType {
  isAdminLoggedIn: boolean;
  loginAdmin: (pass: string) => boolean;
  logoutAdmin: () => void;
  featureToggles: AdminFeatureToggle[];
  toggleFeature: (key: string) => void;
  adUnits: AdUnitConfig[];
  toggleAdUnit: (id: string) => void;
  siteSettings: SiteSettings;
  updateSettings: (settings: Partial<SiteSettings>) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('st_admin_token') === 'active_admin_session';
  });

  const [featureToggles, setFeatureToggles] = useState<AdminFeatureToggle[]>(getFeatureToggles);
  const [adUnits, setAdUnits] = useState<AdUnitConfig[]>(INITIAL_AD_UNITS);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(SITE_CONFIG);

  const loginAdmin = (pass: string): boolean => {
    // Admin password for SaaS demo portal
    if (pass === 'admin123' || pass === 'admin') {
      setIsAdminLoggedIn(true);
      localStorage.setItem('st_admin_token', 'active_admin_session');
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem('st_admin_token');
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

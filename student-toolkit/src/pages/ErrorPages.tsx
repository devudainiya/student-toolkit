import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Wrench, Home, Search } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto my-16 px-4 text-center space-y-6">
      <div className="w-16 h-16 rounded-3xl bg-amber-50 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 mx-auto flex items-center justify-center">
        <AlertTriangle className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-slate-100">404 - Page Not Found</h1>
        <p className="text-sm text-slate-500 max-w-md mx-auto">
          The tool or page you requested does not exist or may have been relocated.
        </p>
      </div>

      <div className="flex items-center justify-center gap-3">
        <Link
          to="/"
          className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-semibold hover:bg-blue-700 transition flex items-center gap-1.5"
        >
          <Home className="w-4 h-4" /> Go to Homepage
        </Link>
        <Link
          to="/search"
          className="px-5 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-200 transition flex items-center gap-1.5"
        >
          <Search className="w-4 h-4" /> Search All Tools
        </Link>
      </div>
    </div>
  );
};

export const ServerErrorPage: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto my-16 px-4 text-center space-y-6">
      <div className="w-16 h-16 rounded-3xl bg-red-50 dark:bg-red-950/80 text-red-600 dark:text-red-400 mx-auto flex items-center justify-center">
        <AlertTriangle className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-slate-100">500 - Internal Server Error</h1>
        <p className="text-sm text-slate-500 max-w-md mx-auto">
          An unexpected system issue occurred. Our automated error logging system has recorded the event.
        </p>
      </div>

      <button
        onClick={() => window.location.reload()}
        className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-semibold hover:bg-blue-700 transition"
      >
        Reload Application
      </button>
    </div>
  );
};

export const MaintenancePage: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto my-16 px-4 text-center space-y-6">
      <div className="w-16 h-16 rounded-3xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 mx-auto flex items-center justify-center">
        <Wrench className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-slate-100">Scheduled Maintenance</h1>
        <p className="text-sm text-slate-500 max-w-md mx-auto">
          Student Toolkit is currently deploying performance upgrades to support 250+ new tools. Please check back shortly!
        </p>
      </div>
    </div>
  );
};

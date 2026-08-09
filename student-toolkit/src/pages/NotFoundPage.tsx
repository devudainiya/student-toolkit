import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Home, ArrowRight, HelpCircle, GraduationCap } from 'lucide-react';
import { useSearch } from '../context/SearchContext';

export const NotFoundPage: React.FC = () => {
  const { openSearch } = useSearch();

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-16 px-4 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-xl w-full text-center space-y-6">
        
        <div className="relative inline-block">
          <div className="text-8xl sm:text-9xl font-black text-slate-200 dark:text-slate-800 tracking-tighter select-none">
            404
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="p-4 rounded-2xl bg-blue-600 text-white shadow-xl shadow-blue-500/30">
              <GraduationCap className="w-10 h-10" />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            Tool or Page Not Found
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
            The study tool or directory page you requested couldn't be located. It might have been moved or updated in our 250+ suite catalog.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={openSearch}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
          >
            <Search className="w-4 h-4" />
            <span>Search 250+ Tools</span>
          </button>

          <Link
            to="/"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 text-xs font-bold transition flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>Back to Homepage</span>
          </Link>
        </div>

        <div className="pt-8 border-t border-slate-200 dark:border-slate-800/80">
          <span className="text-xs font-semibold text-slate-400 block mb-3">Or explore top categories:</span>
          <div className="flex flex-wrap justify-center gap-2 text-xs">
            <Link to="/calculators" className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border text-slate-700 dark:text-slate-300 hover:border-blue-500">
              GPA Calculators
            </Link>
            <Link to="/pdf-tools" className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border text-slate-700 dark:text-slate-300 hover:border-blue-500">
              PDF Utilities
            </Link>
            <Link to="/ai-assistants" className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border text-slate-700 dark:text-slate-300 hover:border-blue-500">
              AI Writers
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

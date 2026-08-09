import React from 'react';

export const PageSkeleton: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-pulse">
      <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded-lg w-1/3"></div>
      <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-lg w-2/3"></div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="h-44 bg-slate-200 dark:bg-slate-800 rounded-2xl"></div>
        ))}
      </div>
    </div>
  );
};

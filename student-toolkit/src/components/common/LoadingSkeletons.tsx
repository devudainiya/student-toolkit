import React from 'react';

export const ToolCardSkeleton: React.FC = () => (
  <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 animate-pulse">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-slate-200 dark:bg-slate-800" />
      <div className="space-y-1.5 flex-1">
        <div className="h-4 w-3/4 bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="h-3 w-1/2 bg-slate-200 dark:bg-slate-800 rounded" />
      </div>
    </div>
    <div className="h-10 w-full bg-slate-100 dark:bg-slate-800/60 rounded-xl" />
    <div className="flex justify-between pt-2">
      <div className="h-3 w-16 bg-slate-200 dark:bg-slate-800 rounded" />
      <div className="h-3 w-12 bg-slate-200 dark:bg-slate-800 rounded" />
    </div>
  </div>
);

export const ToolPageSkeleton: React.FC = () => (
  <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-pulse">
    <div className="space-y-3">
      <div className="h-4 w-32 bg-slate-200 dark:bg-slate-800 rounded" />
      <div className="h-8 w-2/3 bg-slate-200 dark:bg-slate-800 rounded" />
      <div className="h-4 w-1/2 bg-slate-200 dark:bg-slate-800 rounded" />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-8 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-6">
        <div className="h-12 w-full bg-slate-100 dark:bg-slate-800 rounded-xl" />
        <div className="grid grid-cols-2 gap-4">
          <div className="h-10 bg-slate-100 dark:bg-slate-800 rounded-xl" />
          <div className="h-10 bg-slate-100 dark:bg-slate-800 rounded-xl" />
        </div>
        <div className="h-32 bg-slate-100 dark:bg-slate-800 rounded-2xl" />
      </div>

      <div className="lg:col-span-4 space-y-4">
        <div className="h-48 rounded-2xl bg-slate-100 dark:bg-slate-800" />
        <div className="h-32 rounded-2xl bg-slate-100 dark:bg-slate-800" />
      </div>
    </div>
  </div>
);

export const TableSkeleton: React.FC = () => (
  <div className="w-full space-y-3 animate-pulse">
    <div className="h-10 w-full bg-slate-200 dark:bg-slate-800 rounded-xl" />
    {[...Array(5)].map((_, i) => (
      <div key={i} className="h-12 w-full bg-slate-100 dark:bg-slate-900 rounded-xl flex items-center justify-between px-4 gap-4">
        <div className="h-4 w-1/4 bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="h-4 w-1/3 bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="h-4 w-1/6 bg-slate-200 dark:bg-slate-800 rounded" />
      </div>
    ))}
  </div>
);

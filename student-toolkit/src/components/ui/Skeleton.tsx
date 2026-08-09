import React from 'react';

export interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'card' | 'avatar' | 'button';
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = '', variant = 'text' }) => {
  const baseStyles = 'animate-pulse bg-slate-200 dark:bg-slate-800 rounded-xl';

  const variants = {
    text: 'h-4 w-full',
    card: 'h-48 w-full rounded-2xl',
    avatar: 'w-10 h-10 rounded-full shrink-0',
    button: 'h-10 w-28 rounded-xl',
  };

  return <div className={`${baseStyles} ${variants[variant]} ${className}`} />;
};

export const CardSkeletonGrid: React.FC<{ count?: number }> = ({ count = 3 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <Skeleton variant="avatar" />
            <Skeleton className="w-16 h-5" />
          </div>
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between">
            <Skeleton className="w-20 h-4" />
            <Skeleton className="w-12 h-4" />
          </div>
        </div>
      ))}
    </div>
  );
};

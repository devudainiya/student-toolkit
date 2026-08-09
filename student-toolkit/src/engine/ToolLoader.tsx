import React, { ComponentType } from 'react';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { UniversalToolDefinition } from '../types';

interface ToolLoaderProps {
  toolDefinition: UniversalToolDefinition;
  fallback?: React.ReactNode;
}

class ToolCacheRegistry {
  private cache: Map<string, ComponentType<any>> = new Map();
  private prefetchQueue: Set<string> = new Set();

  public getCached(id: string): ComponentType<any> | undefined {
    return this.cache.get(id);
  }

  public setCache(id: string, Component: ComponentType<any>): void {
    this.cache.set(id, Component);
  }

  public prefetch(id: string, pageLoader: () => Promise<{ default: ComponentType<any> }>): void {
    if (this.cache.has(id) || this.prefetchQueue.has(id)) return;
    this.prefetchQueue.add(id);

    pageLoader()
      .then((mod) => {
        this.cache.set(id, mod.default);
        this.prefetchQueue.delete(id);
      })
      .catch((err) => {
        console.warn(`[ToolLoader] Prefetch failed for tool ${id}:`, err);
        this.prefetchQueue.delete(id);
      });
  }
}

export const toolCacheRegistry = new ToolCacheRegistry();

/**
 * Sleek Tool Loading Skeleton
 */
export const ToolSkeleton: React.FC = () => {
  return (
    <div className="w-full max-w-5xl mx-auto p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 animate-pulse">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-slate-200 dark:bg-slate-800" />
        <div className="space-y-2 flex-1">
          <div className="h-6 w-1/3 bg-slate-200 dark:bg-slate-800 rounded-lg" />
          <div className="h-4 w-2/3 bg-slate-100 dark:bg-slate-800/60 rounded-md" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
        <div className="h-32 bg-slate-100 dark:bg-slate-800/40 rounded-2xl col-span-2" />
        <div className="h-32 bg-slate-100 dark:bg-slate-800/40 rounded-2xl" />
      </div>

      <div className="h-48 bg-slate-100 dark:bg-slate-800/50 rounded-2xl w-full" />
    </div>
  );
};

/**
 * Universal Tool Loader Component with Error Boundary
 *
 * Note: every tool.page in this codebase is already a ready-to-render React
 * component (never a `() => import(...)` lazy loader). This used to guess
 * between the two and, when it guessed wrong, called a component as a plain
 * JS function instead of rendering it via React — which breaks any hook the
 * component calls (e.g. useState) because no render is in progress at that
 * point. Rendering directly avoids that class of bug entirely. If a genuinely
 * lazy-loaded tool is introduced later, wrap it with React.lazy() at the
 * point it's registered and pair this component with <Suspense> — don't
 * reintroduce manual promise/then guessing here.
 */
export const ToolLoader: React.FC<ToolLoaderProps> = ({ toolDefinition, fallback }) => {
  const Component = toolDefinition.page as ComponentType<any>;

  if (!Component) {
    return (
      <div className="p-8 rounded-3xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-center space-y-4 text-rose-800 dark:text-rose-200">
        <h3 className="text-lg font-bold">Failed to Load Tool Module</h3>
        <p className="text-xs max-w-md mx-auto">This tool has no page component registered.</p>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <React.Suspense fallback={fallback || <ToolSkeleton />}>
        <Component />
      </React.Suspense>
    </ErrorBoundary>
  );
};
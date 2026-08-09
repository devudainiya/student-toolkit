import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { BreadcrumbStep } from '../../types/seo';

export interface BreadcrumbsProps {
  steps: BreadcrumbStep[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ steps }) => {
  if (!steps || steps.length === 0) return null;

  return (
    <nav
      aria-label="Breadcrumb navigation"
      id="visual-breadcrumbs-nav"
      className="flex items-center space-x-2 text-sm text-slate-400 py-3 overflow-x-auto whitespace-nowrap scrollbar-none"
    >
      <ol className="flex items-center space-x-2">
        {steps.map((step, idx) => {
          const isLast = idx === steps.length - 1;
          const isHome = idx === 0;

          return (
            <li key={step.position} className="flex items-center space-x-2">
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-600 flex-shrink-0" />}
              {isLast ? (
                <span
                  className="font-medium text-slate-200 truncate max-w-[200px] sm:max-w-[300px]"
                  aria-current="page"
                >
                  {step.name}
                </span>
              ) : (
                <a
                  href={step.url}
                  className="hover:text-cyan-400 transition-colors flex items-center gap-1.5"
                >
                  {isHome && <Home className="w-3.5 h-3.5" />}
                  <span>{step.name}</span>
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

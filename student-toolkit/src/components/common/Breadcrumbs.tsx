import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  url?: string;
  path?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb" className="my-3">
      <ol className="flex items-center flex-wrap text-xs text-slate-500 dark:text-slate-400 gap-1.5">
        <li className="flex items-center gap-1.5">
          <Link
            to="/"
            className="hover:text-slate-900 dark:hover:text-slate-100 transition flex items-center gap-1"
          >
            <Home className="w-3.5 h-3.5" /> Home
          </Link>
        </li>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const target = item.path || item.url;
          return (
            <li key={index} className="flex items-center gap-1.5">
              <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
              {isLast || !target ? (
                <span className="font-semibold text-slate-900 dark:text-slate-100 truncate max-w-[200px]">
                  {item.label}
                </span>
              ) : (
                <Link
                  to={target}
                  className="hover:text-slate-900 dark:hover:text-slate-100 transition truncate max-w-[150px]"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

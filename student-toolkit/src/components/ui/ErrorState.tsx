import React from 'react';
import { Button } from './Button';
import { GradientText } from './Typography';
import { Home, RefreshCw, AlertTriangle } from 'lucide-react';

export interface ErrorStateProps {
  code?: string;
  title?: string;
  description?: string;
  onRetry?: () => void;
  onGoHome?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  code = '404',
  title = 'Page Not Found',
  description = 'The requested resource or tool page does not exist or has been moved.',
  onRetry,
  onGoHome = () => (window.location.href = '/'),
}) => {
  return (
    <div className="py-16 px-4 text-center max-w-lg mx-auto space-y-6">
      <div className="space-y-2">
        <h1 className="text-7xl sm:text-9xl font-black tracking-tighter text-slate-200 dark:text-slate-800 font-mono">
          {code}
        </h1>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{title}</h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-md mx-auto">
          {description}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button variant="primary" size="md" iconLeft={<Home className="w-4 h-4" />} onClick={onGoHome}>
          Back to Dashboard
        </Button>
        {onRetry && (
          <Button variant="outline" size="md" iconLeft={<RefreshCw className="w-4 h-4" />} onClick={onRetry}>
            Retry Request
          </Button>
        )}
      </div>
    </div>
  );
};

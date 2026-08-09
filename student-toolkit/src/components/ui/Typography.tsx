import React from 'react';

export interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
}

export const Heading1: React.FC<TypographyProps> = ({ children, className = '', ...props }) => (
  <h1
    className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 leading-[1.15] ${className}`}
    {...props}
  >
    {children}
  </h1>
);

export const Heading2: React.FC<TypographyProps> = ({ children, className = '', ...props }) => (
  <h2
    className={`text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-snug ${className}`}
    {...props}
  >
    {children}
  </h2>
);

export const Heading3: React.FC<TypographyProps> = ({ children, className = '', ...props }) => (
  <h3
    className={`text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-snug ${className}`}
    {...props}
  >
    {children}
  </h3>
);

export const Heading4: React.FC<TypographyProps> = ({ children, className = '', ...props }) => (
  <h4
    className={`text-base sm:text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100 ${className}`}
    {...props}
  >
    {children}
  </h4>
);

export const LeadText: React.FC<TypographyProps> = ({ children, className = '', ...props }) => (
  <p
    className={`text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal ${className}`}
    {...props}
  >
    {children}
  </p>
);

export const BodyText: React.FC<TypographyProps> = ({ children, className = '', ...props }) => (
  <p
    className={`text-sm text-slate-600 dark:text-slate-400 leading-relaxed ${className}`}
    {...props}
  >
    {children}
  </p>
);

export const CaptionText: React.FC<TypographyProps> = ({ children, className = '', ...props }) => (
  <span
    className={`text-xs text-slate-500 dark:text-slate-400 font-medium ${className}`}
    {...props}
  >
    {children}
  </span>
);

export const Eyebrow: React.FC<TypographyProps> = ({ children, className = '', ...props }) => (
  <span
    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200/80 dark:border-indigo-800/80 ${className}`}
    {...props}
  >
    {children}
  </span>
);

export const GradientText: React.FC<TypographyProps & { from?: string; via?: string; to?: string }> = ({
  children,
  className = '',
  from = 'from-slate-900 dark:from-white',
  via = 'via-blue-600 dark:via-blue-400',
  to = 'to-indigo-600 dark:to-indigo-400',
  ...props
}) => (
  <span
    className={`bg-clip-text text-transparent bg-linear-to-r ${from} ${via} ${to} ${className}`}
    {...props}
  >
    {children}
  </span>
);

export const CodeText: React.FC<TypographyProps> = ({ children, className = '', ...props }) => (
  <code
    className={`font-mono text-xs px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80 ${className}`}
    {...props}
  >
    {children}
  </code>
);

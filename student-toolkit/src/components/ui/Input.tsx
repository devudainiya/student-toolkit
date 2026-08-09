import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Check } from 'lucide-react';

// 1. Text Input
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  onClear?: () => void;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, iconLeft, iconRight, onClear, className = '', value, onChange, id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label htmlFor={inputId} className="block text-xs font-bold text-slate-700 dark:text-slate-300">
            {label}
          </label>
        )}

        <div className="relative flex items-center">
          {iconLeft && (
            <div className="absolute left-3 text-slate-400 pointer-events-none shrink-0">{iconLeft}</div>
          )}

          <input
            id={inputId}
            ref={ref}
            value={value}
            onChange={onChange}
            className={`w-full text-sm bg-white dark:bg-slate-900 border rounded-xl py-2.5 transition-all text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 ${
              iconLeft ? 'pl-9' : 'pl-3.5'
            } ${iconRight || onClear ? 'pr-9' : 'pr-3.5'} ${
              error
                ? 'border-rose-500 focus:ring-rose-500/20'
                : 'border-slate-300 dark:border-slate-700/80 focus:border-blue-600 dark:focus:border-blue-400 focus:ring-blue-500/20'
            } ${className}`}
            {...props}
          />

          {onClear && value && (
            <button
              type="button"
              onClick={onClear}
              className="absolute right-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition p-0.5 rounded-full"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {!onClear && iconRight && (
            <div className="absolute right-3 text-slate-400 pointer-events-none shrink-0">{iconRight}</div>
          )}
        </div>

        {error ? (
          <p className="text-xs font-semibold text-rose-500">{error}</p>
        ) : helperText ? (
          <p className="text-[11px] text-slate-500 dark:text-slate-400">{helperText}</p>
        ) : null}
      </div>
    );
  }
);
Input.displayName = 'Input';

// 2. Textarea
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  maxLength?: number;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helperText, maxLength, className = '', value, onChange, id, ...props }, ref) => {
    const textareaId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
    const charCount = typeof value === 'string' ? value.length : 0;

    return (
      <div className="w-full space-y-1.5">
        <div className="flex items-center justify-between">
          {label && (
            <label htmlFor={textareaId} className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              {label}
            </label>
          )}
          {maxLength && (
            <span className="text-[11px] font-mono text-slate-400">
              {charCount}/{maxLength}
            </span>
          )}
        </div>

        <textarea
          id={textareaId}
          ref={ref}
          value={value}
          onChange={onChange}
          maxLength={maxLength}
          className={`w-full text-sm bg-white dark:bg-slate-900 border rounded-xl p-3.5 transition-all text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 min-h-[100px] ${
            error
              ? 'border-rose-500 focus:ring-rose-500/20'
              : 'border-slate-300 dark:border-slate-700/80 focus:border-blue-600 dark:focus:border-blue-400 focus:ring-blue-500/20'
          } ${className}`}
          {...props}
        />

        {error ? (
          <p className="text-xs font-semibold text-rose-500">{error}</p>
        ) : helperText ? (
          <p className="text-[11px] text-slate-500 dark:text-slate-400">{helperText}</p>
        ) : null}
      </div>
    );
  }
);
Textarea.displayName = 'Textarea';

// 3. Switch (Toggle Button)
export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  id?: string;
}

export const Switch: React.FC<SwitchProps> = ({ checked, onChange, label, description, disabled = false, id }) => {
  return (
    <label htmlFor={id} className={`flex items-start gap-3 cursor-pointer select-none ${disabled ? 'opacity-50 pointer-events-none' : ''}`}>
      <div
        onClick={() => !disabled && onChange(!checked)}
        className={`relative w-11 h-6 rounded-full transition-colors duration-200 p-0.5 flex items-center shrink-0 ${
          checked ? 'bg-blue-600 dark:bg-blue-500' : 'bg-slate-300 dark:bg-slate-700'
        }`}
      >
        <motion.div
          animate={{ x: checked ? 20 : 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="w-5 h-5 rounded-full bg-white shadow-md"
        />
      </div>
      {(label || description) && (
        <div className="text-xs">
          {label && <div className="font-bold text-slate-900 dark:text-slate-100">{label}</div>}
          {description && <div className="text-slate-500 dark:text-slate-400 mt-0.5">{description}</div>}
        </div>
      )}
    </label>
  );
};

// 4. Custom Checkbox
export interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  id?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({ checked, onChange, label, disabled = false, id }) => {
  return (
    <label htmlFor={id} className={`flex items-center gap-2.5 cursor-pointer select-none ${disabled ? 'opacity-50 pointer-events-none' : ''}`}>
      <div
        onClick={() => !disabled && onChange(!checked)}
        className={`w-5 h-5 rounded-lg border transition-all flex items-center justify-center shrink-0 ${
          checked
            ? 'bg-blue-600 border-blue-600 text-white'
            : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 hover:border-slate-400'
        }`}
      >
        {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
      </div>
      {label && <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">{label}</span>}
    </label>
  );
};

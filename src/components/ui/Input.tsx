/**
 * Input — The Wizard Music Academy
 * Soporta tema light (formularios en card clara) y dark (sobre navy)
 */

import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  variant?: 'light' | 'dark';
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, variant = 'light', className = '', ...props }, ref) => {
    const isDark = variant === 'dark';
    const labelClass = isDark
      ? 'text-sm font-semibold text-[var(--gray-light)]'
      : 'text-sm font-semibold text-gray-900';
    const inputClass = isDark
      ? `px-3 py-2.5 bg-[var(--navy-900)] border border-[var(--gold-muted)]/30 rounded-lg text-[var(--white)] placeholder-[var(--gray-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/50 focus:border-[var(--gold)]/50 ${
          error ? 'border-red-500/70' : ''
        } ${className}`
      : `px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/50 ${
          error ? 'border-red-500 bg-red-50' : 'border-gray-300'
        } ${className}`;

    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label className={labelClass}>
            {label}
            {props.required && <span className="text-red-400">*</span>}
          </label>
        )}
        <input ref={ref} className={inputClass} {...props} />
        {error && <span className="text-sm text-red-400">{error}</span>}
        {helperText && (
          <span className={`text-sm ${isDark ? 'text-[var(--gray-muted)]' : 'text-gray-500'}`}>
            {helperText}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

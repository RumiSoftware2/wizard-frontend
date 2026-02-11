/**
 * Button — The Wizard Music Academy
 * primary: gold; outline: gold border
 */

import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      fullWidth = false,
      children,
      disabled,
      className = '',
      ...props
    },
    ref
  ) => {
    const baseClass =
      'font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2';

    const variantClass = {
      primary:
        'bg-[var(--gold)] text-[var(--navy-950)] hover:bg-[var(--gold-light)] disabled:bg-[var(--gold-muted)] disabled:opacity-60 border-0',
      secondary:
        'bg-[var(--navy-700)] text-[var(--white)] hover:bg-[var(--navy-800)] disabled:opacity-50 border-0',
      outline:
        'border-2 border-[var(--gold)] text-[var(--gold)] hover:bg-[var(--gold)]/10 disabled:border-[var(--gray-muted)] disabled:text-[var(--gray-muted)] bg-transparent',
      ghost:
        'text-[var(--gray-light)] hover:bg-[var(--navy-800)] hover:text-[var(--gold)] disabled:text-[var(--gray-muted)] bg-transparent border-0',
    };

    const sizeClass = {
      sm: 'px-3 py-2 text-sm',
      md: 'px-4 py-2.5 text-base',
      lg: 'px-6 py-3 text-lg',
    };

    const widthClass = fullWidth ? 'w-full' : '';

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={`${baseClass} ${variantClass[variant]} ${sizeClass[size]} ${widthClass} ${className}`}
        {...props}
      >
        {loading && <span className="animate-spin inline-block w-5 h-5 border-2 border-current border-t-transparent rounded-full" />}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

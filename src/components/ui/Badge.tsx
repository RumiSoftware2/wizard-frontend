/**
 * Badge — The Wizard Music Academy
 * Soporta tema claro y oscuro (navy/gold)
 */

import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  className = '',
}) => {
  const variantClass = {
    primary: 'bg-[var(--gold)]/20 text-[var(--gold)] border border-[var(--gold)]/40',
    secondary: 'bg-[var(--navy-700)] text-[var(--gray-light)] border border-[var(--gold-muted)]/30',
    success: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40',
    warning: 'bg-amber-500/20 text-amber-300 border border-amber-500/40',
    error: 'bg-red-500/20 text-red-300 border border-red-500/40',
  };

  return (
    <span
      className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${variantClass[variant]} ${className}`}
    >
      {children}
    </span>
  );
};

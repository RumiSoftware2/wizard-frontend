/**
 * Card — The Wizard Music Academy
 * Soporta tema claro (formularios) y oscuro (tienda)
 */

import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hoverable = false,
  padding = 'md',
  variant = 'light',
}) => {
  const paddingClass = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
  };

  const hoverClass = hoverable
    ? 'hover:shadow-xl hover:border-[var(--gold)]/40 transition-all duration-300'
    : '';

  const variantClass =
    variant === 'dark'
      ? 'bg-[var(--navy-800)]/80 border border-[var(--gold-muted)]/20 text-[var(--white)]'
      : 'bg-white border border-[var(--navy-700)]/20 text-[var(--navy-900)]';

  return (
    <div
      className={`rounded-xl shadow-sm ${paddingClass[padding]} ${variantClass} ${hoverClass} ${className}`}
    >
      {children}
    </div>
  );
};

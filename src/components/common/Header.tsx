/**
 * Header — The Wizard Music Academy
 * Identidad: navy + gold, dinámico y responsive
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../../store';
import { useAuthStore } from '../../store';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const cart = useCartStore((state) => state.cart);
  const { user, isAuthenticated, logout } = useAuthStore();
  const cartItemsCount = cart?.items.length || 0;

  return (
    <header className="sticky top-0 z-50 w-full bg-[var(--navy-950)]/95 border-b border-gold-muted backdrop-blur-md">
      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex flex-col shrink-0 group"
          >
            <span className="text-lg sm:text-xl font-black uppercase tracking-tight text-[var(--gold-bright)] group-hover:text-[var(--gold-light)] transition-colors">
              The Wizard Music Academy
            </span>
            <span className="text-[10px] sm:text-xs font-medium uppercase tracking-[0.2em] text-[var(--gold-tagline)] opacity-90">
              Professional Music Coaching
            </span>
          </Link>

          {/* Navigation — Desktop */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            <Link
              to="/shop"
              className="text-[var(--gray-light)] hover:text-[var(--gold)] transition-colors relative py-2 text-sm font-medium uppercase tracking-wider after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-[var(--gold)] after:transition-all after:duration-300 hover:after:w-full"
            >
              Muestras
            </Link>
            <Link
              to="/about"
              className="text-[var(--gray-light)] hover:text-[var(--gold)] transition-colors relative py-2 text-sm font-medium uppercase tracking-wider after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-[var(--gold)] after:transition-all after:duration-300 hover:after:w-full"
            >
              Acerca De
            </Link>
            <Link
              to="/contact"
              className="text-[var(--gray-light)] hover:text-[var(--gold)] transition-colors relative py-2 text-sm font-medium uppercase tracking-wider after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-[var(--gold)] after:transition-all after:duration-300 hover:after:w-full"
            >
              Contacto
            </Link>
          </nav>

          {/* Right: search, auth, cart */}
          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden sm:block flex-1 min-w-0 max-w-[200px] lg:max-w-[240px]">
              <input
                type="text"
                placeholder="Buscar..."
                className="w-full px-3 py-2 bg-[var(--navy-800)] border border-[var(--gold-muted)]/30 rounded-lg text-[var(--white)] placeholder-[var(--gray-muted)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/50 focus:border-[var(--gold)]/50 transition"
              />
            </div>

            {isAuthenticated && user ? (
              <div className="hidden sm:flex items-center gap-3">
                <span className="text-sm text-[var(--gray-light)]">{user.firstName}</span>
                <button
                  onClick={() => logout()}
                  className="text-sm text-[var(--gray-light)] hover:text-[var(--gold)] transition"
                >
                  Salir
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden sm:block text-sm font-medium text-[var(--gray-light)] hover:text-[var(--gold)] transition uppercase tracking-wider"
              >
                Acceder
              </Link>
            )}

            <Link
              to="/cart"
              className="relative p-2 text-[var(--gray-light)] hover:text-[var(--gold)] transition rounded-lg hover:bg-[var(--navy-800)]"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {cartItemsCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[var(--gold)] text-[var(--navy-950)] text-xs font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                  {cartItemsCount}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-[var(--gray-light)] hover:text-[var(--gold)] rounded-lg hover:bg-[var(--navy-800)] transition"
              aria-label="Menú"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pt-4 border-t border-[var(--gold-muted)]/20 flex flex-col gap-2 pb-4 animate-fadeIn">
            <Link to="/shop" className="py-2 text-[var(--gray-light)] hover:text-[var(--gold)] transition uppercase tracking-wider text-sm" onClick={() => setIsMenuOpen(false)}>
              Muestras
            </Link>
            <Link to="/about" className="py-2 text-[var(--gray-light)] hover:text-[var(--gold)] transition uppercase tracking-wider text-sm" onClick={() => setIsMenuOpen(false)}>
              Acerca De
            </Link>
            <Link to="/contact" className="py-2 text-[var(--gray-light)] hover:text-[var(--gold)] transition uppercase tracking-wider text-sm" onClick={() => setIsMenuOpen(false)}>
              Contacto
            </Link>
            {!isAuthenticated && (
              <Link to="/login" className="py-2 text-[var(--gold)] font-medium uppercase tracking-wider text-sm" onClick={() => setIsMenuOpen(false)}>
                Acceder
              </Link>
            )}
          </nav>
        )}
      </div>
    </header>
  );
};

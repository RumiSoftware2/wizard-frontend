/**
 * Footer — The Wizard Music Academy
 * Navy + gold, onda decorativa, responsive
 */

import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[var(--navy-950)] text-[var(--white)] border-t border-[var(--gold-muted)]/20 relative overflow-hidden">
      {/* Decorative wave line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--gold)]/50 to-transparent" aria-hidden />
      <div className="absolute top-0 left-0 right-0 h-12 overflow-hidden pointer-events-none">
        <svg className="w-full h-full text-[var(--gold)]/10" viewBox="0 0 1200 40" preserveAspectRatio="none">
          <path fill="currentColor" d="M0,20 Q300,0 600,20 T1200,20 L1200,40 L0,40 Z" className="animate-wave opacity-60" />
        </svg>
      </div>

      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 sm:pt-20 sm:pb-10 relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <span className="text-lg font-black uppercase tracking-tight text-[var(--gold-bright)] block">
                The Wizard Music Academy
              </span>
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--gold-tagline)]">
                Professional Music Coaching
              </span>
            </Link>
            <p className="text-sm text-[var(--gray-muted)] leading-relaxed max-w-xs">
              Sesiones de coaching musical profesional, muestras premium y recursos para productores.
            </p>
          </div>

          {/* Tienda */}
          <div>
            <h4 className="font-bold text-[var(--gold)] uppercase text-xs tracking-[0.2em] mb-4">Tienda</h4>
            <ul className="space-y-3 text-sm text-[var(--gray-muted)]">
              <li><Link to="/shop" className="hover:text-[var(--gold)] transition">Todos los productos</Link></li>
              <li><Link to="/shop?category=samples" className="hover:text-[var(--gold)] transition">Muestras Vocales</Link></li>
              <li><Link to="/shop?category=presets" className="hover:text-[var(--gold)] transition">Presets</Link></li>
              <li><Link to="/shop?category=templates" className="hover:text-[var(--gold)] transition">Templates</Link></li>
            </ul>
          </div>

          {/* Soporte */}
          <div>
            <h4 className="font-bold text-[var(--gold)] uppercase text-xs tracking-[0.2em] mb-4">Soporte</h4>
            <ul className="space-y-3 text-sm text-[var(--gray-muted)]">
              <li><Link to="/contact" className="hover:text-[var(--gold)] transition">Contacto</Link></li>
              <li><Link to="/faq" className="hover:text-[var(--gold)] transition">Preguntas Frecuentes</Link></li>
              <li><Link to="/shipping" className="hover:text-[var(--gold)] transition">Envíos</Link></li>
              <li><Link to="/returns" className="hover:text-[var(--gold)] transition">Devoluciones</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h4 className="font-bold text-[var(--gold)] uppercase text-xs tracking-[0.2em] mb-4">Newsletter</h4>
            <p className="text-sm text-[var(--gray-muted)] mb-4">
              Ofertas exclusivas y novedades en tu correo.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 min-w-0 px-4 py-3 bg-[var(--navy-800)] border border-[var(--gold-muted)]/30 rounded-lg text-[var(--white)] placeholder-[var(--gray-muted)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/50 focus:border-[var(--gold)]/50 transition"
              />
              <button type="button" className="px-5 py-3 bg-[var(--gold)] text-[var(--navy-950)] font-bold rounded-lg hover:bg-[var(--gold-light)] transition text-sm uppercase tracking-wider shrink-0">
                Ok
              </button>
            </div>
          </div>
        </div>

        {/* Payment */}
        <div className="border-t border-[var(--gold-muted)]/20 pt-8 mb-8">
          <p className="text-xs text-[var(--gray-muted)] uppercase tracking-wider font-semibold mb-4">Métodos de pago</p>
          <div className="flex flex-wrap gap-3">
            <span className="px-4 py-2 bg-[var(--navy-800)] border border-[var(--gold-muted)]/20 rounded-lg text-sm text-[var(--gray-light)]">Tarjeta</span>
            <span className="px-4 py-2 bg-[var(--navy-800)] border border-[var(--gold-muted)]/20 rounded-lg text-sm text-[var(--gray-light)]">Transferencia</span>
            <span className="px-4 py-2 bg-[var(--navy-800)] border border-[var(--gold-muted)]/20 rounded-lg text-sm text-[var(--gray-light)]">PayPal</span>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-[var(--gold-muted)]/20 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[var(--gray-muted)]">
            © {new Date().getFullYear()} The Wizard Music Academy. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-sm">
            <Link to="/privacy" className="text-[var(--gray-muted)] hover:text-[var(--gold)] transition">Privacidad</Link>
            <Link to="/terms" className="text-[var(--gray-muted)] hover:text-[var(--gold)] transition">Términos</Link>
            <Link to="/cookies" className="text-[var(--gray-muted)] hover:text-[var(--gold)] transition">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

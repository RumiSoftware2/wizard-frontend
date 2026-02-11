/**
 * Home — The Wizard Music Academy
 * Pantalla completa, hero con ondas y partículas doradas, animaciones, responsive
 */

import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useProductStore } from '../store';
import { ProductGrid } from '../components/product';
import { Button } from '../components/ui';

export const HomePage: React.FC = () => {
  const { fetchProducts, products, isLoading } = useProductStore();

  useEffect(() => {
    fetchProducts(1, 8);
  }, []);

  return (
    <main className="w-full min-h-screen bg-[var(--navy-900)]">
      {/* ===== HERO — Full viewport, ondas y sparkles ===== */}
      <section className="relative min-h-[100vh] w-full flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
        {/* Fondo con gradiente sutil */}
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--navy-950)] via-[var(--navy-900)] to-[var(--navy-900)]" />

        {/* Ondas decorativas (estilo logo) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <svg className="absolute w-full h-full opacity-[0.12]" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="waveGold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--gold-muted)" />
                <stop offset="50%" stopColor="var(--gold)" />
                <stop offset="100%" stopColor="var(--gold-muted)" />
              </linearGradient>
            </defs>
            <path fill="none" stroke="url(#waveGold)" strokeWidth="1.5" className="animate-wave" d="M0,200 Q300,120 600,200 T1200,200 T1800,200" />
            <path fill="none" stroke="url(#waveGold)" strokeWidth="1" opacity="0.7" className="animate-wave" style={{ animationDelay: '1s' }} d="M0,320 Q400,260 800,320 T1600,320" />
            <path fill="none" stroke="url(#waveGold)" strokeWidth="1" opacity="0.5" className="animate-wave" style={{ animationDelay: '2s' }} d="M-100,440 Q200,380 600,440 T1200,440" />
          </svg>
          {/* Sparkles / partículas doradas */}
          <div className="absolute bottom-0 right-0 w-[80%] max-w-2xl h-[40%] max-h-80 opacity-40">
            {[...Array(24)].map((_, i) => (
              <span
                key={i}
                className="absolute w-1 h-1 rounded-full bg-[var(--gold)] animate-sparkle"
                style={{
                  left: `${10 + (i * 4) % 90}%`,
                  bottom: `${5 + (i * 7) % 80}%`,
                  animationDelay: `${i * 0.15}s`,
                }}
              />
            ))}
          </div>
        </div>

        <div className="relative z-10 w-full max-w-6xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black uppercase tracking-tight text-[var(--gold-bright)] mb-4 animate-fadeIn leading-tight">
            The Wizard Music Academy
          </h1>
          <p className="text-sm sm:text-base md:text-lg uppercase tracking-[0.25em] text-[var(--gold-tagline)] mb-10 md:mb-14 animate-fadeIn stagger-1 opacity-0 animate-fill-forwards" style={{ animationDelay: '0.15s' }}>
            Professional Music Coaching Sessions
          </p>
          <p className="text-lg sm:text-xl md:text-2xl text-[var(--gray-light)] max-w-2xl mx-auto mb-10 md:mb-14 animate-slideUp opacity-0 animate-fill-forwards" style={{ animationDelay: '0.3s' }}>
            Muestras vocales premium, presets exclusivos y sesiones de coaching para tu producción musical.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slideUp opacity-0 animate-fill-forwards" style={{ animationDelay: '0.45s' }}>
            <Link to="/shop" className="w-full sm:w-auto">
              <Button
                variant="primary"
                size="lg"
                className="w-full sm:w-auto bg-[var(--gold)] text-[var(--navy-950)] hover:bg-[var(--gold-light)] border-0 font-bold uppercase tracking-wider"
              >
                Explorar Tienda
              </Button>
            </Link>
            <Link to="/about" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto border-2 border-[var(--gold)] text-[var(--gold)] hover:bg-[var(--gold)]/10 font-bold uppercase tracking-wider"
              >
                Descubre Más
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="w-full py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[var(--navy-950)]">
        <div className="w-full max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-center mb-14 md:mb-20 text-[var(--gold)] uppercase tracking-tight">
            ¿Por qué elegirnos?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              { icon: '✨', title: 'Muestras Premium', description: 'Más de 500 muestras vocales de calidad profesional, 100% royalty-free.' },
              { icon: '🎛️', title: 'Presets Exclusivos', description: 'Presets profesionales para Serum, Wavetable y otros sintetizadores.' },
              { icon: '🎧', title: 'Templates Listos', description: 'Templates para Logic Pro, Ableton, FL Studio y más DAWs.' },
            ].map((feature, i) => (
              <div
                key={i}
                className="group relative bg-[var(--navy-800)]/60 border border-[var(--gold-muted)]/20 rounded-2xl p-8 lg:p-10 hover:border-[var(--gold)]/50 transition-all duration-300 backdrop-blur-sm hover:shadow-lg hover:shadow-[var(--gold)]/5 animate-slideUp opacity-0"
                style={{ animationDelay: `${i * 0.1}s`, animationFillMode: 'forwards' }}
              >
                <div className="text-5xl md:text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
                <h3 className="text-xl md:text-2xl font-bold text-[var(--white)] mb-3">{feature.title}</h3>
                <p className="text-[var(--gray-muted)] leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRODUCTOS DESTACADOS ===== */}
      <section className="w-full py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[var(--navy-900)]">
        <div className="w-full max-w-7xl mx-auto">
          <div className="text-center mb-14 md:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 text-[var(--gold)] uppercase tracking-tight">
              Productos Destacados
            </h2>
            <p className="text-[var(--gray-muted)] text-lg max-w-2xl mx-auto">
              Explora nuestra colección de muestras y presets más populares
            </p>
          </div>
          <ProductGrid products={products} isLoading={isLoading} />
          <div className="text-center mt-12 md:mt-16">
            <Link to="/shop">
              <Button
                variant="primary"
                size="lg"
                className="bg-[var(--gold)] text-[var(--navy-950)] hover:bg-[var(--gold-light)] border-0 font-bold uppercase tracking-wider"
              >
                Ver Todos los Productos
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== NEWSLETTER CTA ===== */}
      <section className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-y border-[var(--gold-muted)]/20 bg-[var(--navy-950)]">
        <div className="w-full max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--white)] mb-4 uppercase tracking-tight">
            Suscríbete al Newsletter
          </h2>
          <p className="text-[var(--gray-light)] mb-8">
            Descuentos exclusivos, nuevas muestras y actualizaciones en tu correo.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="tu@email.com"
              className="flex-1 min-w-0 px-6 py-3 bg-[var(--navy-800)] border border-[var(--gold-muted)]/30 rounded-lg text-[var(--white)] placeholder-[var(--gray-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/50 focus:border-[var(--gold)]/50 transition"
            />
            <Button
              variant="primary"
              className="bg-[var(--gold)] text-[var(--navy-950)] border-0 font-bold uppercase tracking-wider hover:bg-[var(--gold-light)] shrink-0"
            >
              Suscribirse
            </Button>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[var(--navy-900)]">
        <div className="w-full max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { label: 'Muestras', value: '+500' },
              { label: 'Productores', value: '+2K' },
              { label: 'Presets', value: '+100' },
              { label: 'Satisfacción', value: '5⭐' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl sm:text-5xl font-black text-[var(--gold-bright)] mb-2">
                  {stat.value}
                </div>
                <p className="text-[var(--gray-muted)] text-sm uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

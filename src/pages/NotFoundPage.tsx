/**
 * 404 — The Wizard Music Academy
 * Full viewport, navy/gold, responsive
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui';

export const NotFoundPage: React.FC = () => {
  return (
    <main className="w-full min-h-[100vh] bg-[var(--navy-900)] flex items-center justify-center py-12 px-4">
      <div className="max-w-lg mx-auto text-center">
        <div className="text-7xl sm:text-8xl font-black text-[var(--gold)] mb-4 tracking-tight">404</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--white)] mb-4">
          Página no encontrada
        </h1>
        <p className="text-[var(--gray-muted)] mb-8 text-lg">
          Lo sentimos, no pudimos encontrar la página que buscabas.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <Button
              variant="primary"
              size="lg"
              className="w-full sm:w-auto bg-[var(--gold)] text-[var(--navy-950)] hover:bg-[var(--gold-light)]"
            >
              Ir al Inicio
            </Button>
          </Link>
          <Link to="/shop">
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto border-[var(--gold)] text-[var(--gold)] hover:bg-[var(--gold)]/10"
            >
              Ver Tienda
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
};

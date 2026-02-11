/**
 * Login — The Wizard Music Academy
 * Fondo navy full viewport, card centrada, responsive
 */

import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store';
import { Button, Input, Card } from '../components/ui';
import { useForm } from '../hooks';

interface LoginForm {
  email: string;
  password: string;
}

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, isLoading, error } = useAuthStore();
  const form = useForm<LoginForm>({ email: '', password: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(form.values as { email: string; password: string });
      navigate('/');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <main className="w-full min-h-[calc(100vh-80px)] bg-[var(--navy-900)] flex items-center justify-center py-12 px-4 sm:px-6">
      <div className="w-full max-w-md">
        <Card padding="lg" variant="light" className="shadow-xl border-[var(--gold-muted)]/30">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2 text-center text-[var(--navy-900)]">
            Iniciar Sesión
          </h1>
          <p className="text-[var(--navy-700)] text-center mb-8">
            Accede a tu cuenta para continuar
          </p>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-6 text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 mb-6">
            <Input
              label="Email"
              type="email"
              name="email"
              placeholder="tu@email.com"
              value={form.values.email}
              onChange={form.handleChange}
              error={form.errors.email}
              required
            />
            <Input
              label="Contraseña"
              type="password"
              name="password"
              placeholder="••••••••"
              value={form.values.password}
              onChange={form.handleChange}
              error={form.errors.password}
              required
            />
            <Button
              variant="primary"
              fullWidth
              size="lg"
              loading={isLoading}
              type="submit"
              className="bg-[var(--gold)] text-[var(--navy-950)] hover:bg-[var(--gold-light)]"
            >
              Iniciar Sesión
            </Button>
          </form>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[var(--navy-700)]/30" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-[var(--gray-muted)]">O</span>
            </div>
          </div>

          <p className="text-center text-[var(--navy-700)] mb-4">
            ¿No tienes cuenta?{' '}
            <Link to="/register" className="text-[var(--gold-muted)] hover:text-[var(--gold)] font-semibold">
              Regístrate aquí
            </Link>
          </p>
          <Link to="/" className="block text-center text-[var(--navy-700)] hover:text-[var(--navy-900)]">
            Volver al inicio
          </Link>
        </Card>
      </div>
    </main>
  );
};

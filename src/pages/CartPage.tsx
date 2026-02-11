/**
 * Cart — The Wizard Music Academy
 * Full viewport, tema navy/gold, responsive
 */

import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../store';
import { Button, Card } from '../components/ui';

export const CartPage: React.FC = () => {
  const { cart, isLoading, fetchCart, removeFromCart, updateCartItem, clearCart } =
    useCartStore();

  useEffect(() => {
    fetchCart();
  }, []);

  const handleQuantityChange = async (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      await removeFromCart(itemId);
    } else {
      await updateCartItem(itemId, newQuantity);
    }
  };

  if (isLoading) {
    return (
      <main className="w-full min-h-screen bg-[var(--navy-900)] py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-6xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-[var(--navy-800)] rounded w-1/2 mb-6" />
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-24 bg-[var(--navy-800)] rounded-xl" />
              ))}
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <main className="w-full min-h-[80vh] bg-[var(--navy-900)] flex items-center justify-center py-12 px-4">
        <div className="max-w-lg mx-auto text-center">
          <div className="text-6xl mb-6">🛒</div>
          <h1 className="text-3xl font-black text-[var(--gold)] uppercase tracking-tight mb-4">
            Tu carrito está vacío
          </h1>
          <p className="text-[var(--gray-muted)] mb-8">
            No has agregado ningún producto aún. Explora nuestra tienda y encuentra lo que necesitas.
          </p>
          <Link to="/shop">
            <Button
              variant="primary"
              size="lg"
              className="bg-[var(--gold)] text-[var(--navy-950)] hover:bg-[var(--gold-light)]"
            >
              Continuar Comprando
            </Button>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full min-h-screen bg-[var(--navy-900)] py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-6xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-black text-[var(--gold)] uppercase tracking-tight mb-8">
          Carrito de Compras
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          <div className="lg:col-span-2">
            <Card variant="dark" padding="none" className="divide-y divide-[var(--gold-muted)]/20">
              {cart.items.map((item) => (
                <div key={item.id} className="p-4 sm:p-5 flex flex-col sm:flex-row gap-4">
                  <div className="w-full sm:w-24 h-40 sm:h-24 bg-[var(--navy-800)] rounded-xl overflow-hidden flex-shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${item.product.id}`}
                      className="font-semibold text-[var(--white)] hover:text-[var(--gold)] transition line-clamp-2"
                    >
                      {item.product.title}
                    </Link>
                    <p className="text-[var(--gray-muted)] text-sm mt-1">{item.product.category}</p>
                    <p className="text-lg font-bold text-[var(--gold)] mt-2">
                      ${item.product.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex flex-row sm:flex-col items-end gap-3">
                    <div className="flex border border-[var(--gold-muted)]/40 rounded-lg overflow-hidden">
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        className="px-3 py-1.5 text-[var(--gray-light)] hover:bg-[var(--gold)]/10 hover:text-[var(--gold)] transition text-sm"
                      >
                        −
                      </button>
                      <span className="px-4 py-1.5 border-l border-r border-[var(--gold-muted)]/30 text-sm text-[var(--white)]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        className="px-3 py-1.5 text-[var(--gray-light)] hover:bg-[var(--gold)]/10 hover:text-[var(--gold)] transition text-sm"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-400 hover:text-red-300 text-sm font-semibold"
                    >
                      Eliminar
                    </button>
                    <p className="font-bold text-[var(--gold)]">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </Card>
            <div className="mt-6">
              <Link to="/shop">
                <Button
                  variant="outline"
                  fullWidth
                  className="border-[var(--gold)] text-[var(--gold)] hover:bg-[var(--gold)]/10"
                >
                  Continuar Comprando
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-1">
            <Card padding="lg" variant="dark" className="sticky top-24">
              <h2 className="text-xl font-bold text-[var(--white)] mb-6">Resumen del Pedido</h2>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-[var(--gray-muted)]">
                  <span>Subtotal ({cart.items.length} artículos)</span>
                  <span>${cart.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[var(--gray-muted)]">
                  <span>Impuesto</span>
                  <span>${cart.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[var(--gray-muted)]">
                  <span>Envío</span>
                  <span>
                    {cart.shipping == null ? (
                      <span className="text-sm">Calculado en checkout</span>
                    ) : (
                      `$${cart.shipping.toFixed(2)}`
                    )}
                  </span>
                </div>
                <div className="border-t border-[var(--gold-muted)]/20 pt-4 flex justify-between font-bold text-lg text-[var(--white)]">
                  <span>Total</span>
                  <span className="text-[var(--gold)]">${cart.total.toFixed(2)}</span>
                </div>
              </div>
              <div className="mb-6">
                <input
                  type="text"
                  placeholder="Código de descuento"
                  className="w-full px-3 py-2.5 bg-[var(--navy-900)] border border-[var(--gold-muted)]/30 rounded-lg text-[var(--white)] placeholder-[var(--gray-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/50 text-sm"
                />
              </div>
              <Link to="/checkout" className="block mb-3">
                <Button
                  variant="primary"
                  fullWidth
                  size="lg"
                  className="bg-[var(--gold)] text-[var(--navy-950)] hover:bg-[var(--gold-light)]"
                >
                  Proceder al Pago
                </Button>
              </Link>
              <button
                onClick={() => clearCart()}
                className="w-full text-red-400 hover:text-red-300 text-sm font-semibold py-2"
              >
                Limpiar Carrito
              </button>
            </Card>
            <Card variant="dark" className="mt-4 text-center text-sm text-[var(--gray-muted)] p-4">
              <svg className="w-5 h-5 mx-auto mb-2 text-[var(--gold)]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              Compra segura con SSL
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
};

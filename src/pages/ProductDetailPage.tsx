/**
 * Product Detail — The Wizard Music Academy
 * Full width, navy/gold, responsive
 */

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProductStore } from '../store';
import { useCartStore } from '../store';
import { ProductGrid } from '../components/product';
import { Button, Badge } from '../components/ui';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [quantity, setQuantity] = useState(1);

  const {
    currentProduct,
    fetchProduct,
    fetchProducts,
    products,
    isLoading,
  } = useProductStore();

  const { addToCart, isLoading: isAddingToCart } = useCartStore();

  useEffect(() => {
    if (id) {
      fetchProduct(id);
      fetchProducts(1, 4);
    }
  }, [id]);

  if (isLoading) {
    return (
      <main className="w-full min-h-screen bg-[var(--navy-900)] py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-6xl mx-auto">
          <div className="animate-pulse">
            <div className="h-96 bg-[var(--navy-800)] rounded-2xl mb-6" />
            <div className="h-8 bg-[var(--navy-800)] rounded w-1/2 mb-4" />
            <div className="h-4 bg-[var(--navy-800)] rounded w-3/4" />
          </div>
        </div>
      </main>
    );
  }

  if (!currentProduct) {
    return (
      <main className="w-full min-h-[60vh] bg-[var(--navy-900)] flex items-center justify-center py-12 px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[var(--white)] mb-4">Producto no encontrado</h1>
          <Link to="/shop">
            <Button variant="primary" className="bg-[var(--gold)] text-[var(--navy-950)] hover:bg-[var(--gold-light)]">
              Volver a la tienda
            </Button>
          </Link>
        </div>
      </main>
    );
  }

  const handleAddToCart = async () => {
    await addToCart(currentProduct.id, quantity);
  };

  const saving = currentProduct.originalPrice
    ? (currentProduct.originalPrice - currentProduct.price).toFixed(2)
    : null;

  return (
    <main className="w-full min-h-screen bg-[var(--navy-900)] py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-8 text-sm text-[var(--gray-muted)]">
          <Link to="/" className="hover:text-[var(--gold)] transition">Inicio</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[var(--gold)] transition">Tienda</Link>
          <span>/</span>
          <span className="text-[var(--gold)] font-semibold truncate max-w-[180px] sm:max-w-none">{currentProduct.title}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 mb-16">
          <div>
            <div className="bg-[var(--navy-800)] rounded-2xl overflow-hidden mb-4 h-80 sm:h-96">
              <img
                src={currentProduct.image}
                alt={currentProduct.title}
                className="w-full h-full object-cover"
              />
            </div>
            {currentProduct.images?.length > 0 && (
              <div className="grid grid-cols-4 gap-2">
                {currentProduct.images.slice(0, 4).map((img, i) => (
                  <div
                    key={i}
                    className="bg-[var(--navy-800)] rounded-lg overflow-hidden h-20 cursor-pointer hover:ring-2 hover:ring-[var(--gold)]/50 transition"
                  >
                    <img src={img} alt={`View ${i}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <Badge variant="secondary">{currentProduct.category}</Badge>
              {currentProduct.stock === 0 && <Badge variant="error">Agotado</Badge>}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[var(--white)]">{currentProduct.title}</h1>

            <div className="flex items-center gap-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 ${i < Math.round(currentProduct.rating) ? 'text-[var(--gold)]' : 'text-[var(--navy-700)]'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-[var(--gray-muted)]">
                {currentProduct.rating.toFixed(1)} ({currentProduct.reviews} reseñas)
              </span>
            </div>

            <div className="border-t border-[var(--gold-muted)]/20 pt-6">
              <div className="flex flex-wrap items-center gap-4 mb-2">
                <span className="text-4xl font-bold text-[var(--gold)]">
                  ${currentProduct.price.toFixed(2)}
                </span>
                {currentProduct.originalPrice && (
                  <span className="text-xl text-[var(--gray-muted)] line-through">
                    ${currentProduct.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
              {saving && (
                <p className="text-emerald-400 font-semibold">Ahorro: ${saving}</p>
              )}
            </div>

            <div>
              <h3 className="font-bold text-lg text-[var(--white)] mb-3">Descripción</h3>
              <p className="text-[var(--gray-muted)] leading-relaxed">{currentProduct.description}</p>
            </div>

            <div className="bg-[var(--navy-800)]/60 border border-[var(--gold-muted)]/20 p-4 rounded-xl">
              <p className="text-sm font-semibold text-[var(--gray-light)]">
                {currentProduct.stock > 0
                  ? `Solo ${currentProduct.stock} disponibles — Compra ahora`
                  : 'Este producto está agotado'}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
              <div className="flex border border-[var(--gold-muted)]/40 rounded-lg overflow-hidden shrink-0">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2.5 text-[var(--gray-light)] hover:bg-[var(--gold)]/10 hover:text-[var(--gold)] transition"
                >
                  −
                </button>
                <span className="px-6 py-2.5 border-l border-r border-[var(--gold-muted)]/30 text-[var(--white)]">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  disabled={quantity >= currentProduct.stock}
                  className="px-4 py-2.5 text-[var(--gray-light)] hover:bg-[var(--gold)]/10 hover:text-[var(--gold)] transition disabled:opacity-50"
                >
                  +
                </button>
              </div>
              <Button
                variant="primary"
                size="lg"
                onClick={handleAddToCart}
                disabled={currentProduct.stock === 0 || isAddingToCart}
                loading={isAddingToCart}
                className="flex-1 bg-[var(--gold)] text-[var(--navy-950)] hover:bg-[var(--gold-light)]"
              >
                Agregar al Carrito
              </Button>
            </div>

            <div className="flex gap-3 pt-4 border-t border-[var(--gold-muted)]/20">
              <button className="px-4 py-2 border border-[var(--gold-muted)]/40 rounded-lg text-[var(--gray-light)] hover:bg-[var(--gold)]/10 hover:text-[var(--gold)] transition" aria-label="Compartir en Facebook">📘</button>
              <button className="px-4 py-2 border border-[var(--gold-muted)]/40 rounded-lg text-[var(--gray-light)] hover:bg-[var(--gold)]/10 hover:text-[var(--gold)] transition" aria-label="Compartir en X">𝕏</button>
              <button className="px-4 py-2 border border-[var(--gold-muted)]/40 rounded-lg text-[var(--gray-light)] hover:bg-[var(--gold)]/10 hover:text-[var(--gold)] transition" aria-label="Compartir">📌</button>
            </div>
          </div>
        </div>

        <section className="border-t border-[var(--gold-muted)]/20 pt-12 lg:pt-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--gold)] mb-8">Productos Relacionados</h2>
          <ProductGrid products={products.slice(0, 4)} />
        </section>
      </div>
    </main>
  );
};

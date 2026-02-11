/**
 * ProductCard — The Wizard Music Academy
 * Card oscura con bordes dorados, hover dinámico
 */

import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../../types';
import { Card, Badge, Button } from '../ui';
import { useCartStore } from '../../store';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const addToCart = useCartStore((state) => state.addToCart);
  const [isAdding, setIsAdding] = React.useState(false);

  const handleAddToCart = async () => {
    setIsAdding(true);
    try {
      await addToCart(product.id, 1);
    } finally {
      setIsAdding(false);
    }
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Card hoverable padding="none" variant="dark" className="overflow-hidden group">
      <div className="relative overflow-hidden bg-[var(--navy-800)] h-48 sm:h-52">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-[var(--navy-950)]/80 flex items-center justify-center">
            <span className="text-[var(--gold)] font-bold uppercase tracking-wider">Agotado</span>
          </div>
        )}
        {discount > 0 && (
          <Badge variant="error" className="absolute top-2 right-2">
            -{discount}%
          </Badge>
        )}
      </div>

      <div className="p-4 flex flex-col gap-3">
        <Badge variant="secondary" className="text-xs w-fit bg-[var(--gold)]/20 text-[var(--gold)] border border-[var(--gold)]/30">
          {product.category}
        </Badge>

        <Link
          to={`/product/${product.id}`}
          className="font-semibold text-[var(--white)] hover:text-[var(--gold)] transition line-clamp-2"
        >
          {product.title}
        </Link>

        <p className="text-sm text-[var(--gray-muted)] line-clamp-2">{product.description}</p>

        <div className="flex items-center gap-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-4 h-4 ${i < Math.round(product.rating) ? 'text-[var(--gold)]' : 'text-[var(--navy-700)]'}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-sm text-[var(--gray-muted)]">({product.reviews})</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-[var(--gold)]">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-[var(--gray-muted)] line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        <div className="flex gap-2 mt-auto pt-1">
          <Button
            variant="primary"
            size="sm"
            fullWidth
            onClick={handleAddToCart}
            disabled={product.stock === 0 || isAdding}
            loading={isAdding}
            className="bg-[var(--gold)] text-[var(--navy-950)] hover:bg-[var(--gold-light)]"
          >
            Agregar al carrito
          </Button>
          <Link
            to={`/product/${product.id}`}
            className="flex items-center justify-center px-3 py-2 border-2 border-[var(--gold-muted)]/40 rounded-lg text-[var(--gold)] hover:bg-[var(--gold)]/10 hover:border-[var(--gold)]/50 transition shrink-0"
          >
            <span className="sr-only">Ver</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
          </Link>
        </div>
      </div>
    </Card>
  );
};

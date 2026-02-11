/**
 * ProductGrid — The Wizard Music Academy
 * Grid responsive, skeletons y empty state con tema navy/gold
 */

import React from 'react';
import type { Product } from '../../types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products, isLoading = false }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="rounded-xl overflow-hidden bg-[var(--navy-800)]/60 border border-[var(--gold-muted)]/20 h-80 sm:h-96 animate-pulse"
          >
            <div className="h-48 sm:h-52 bg-[var(--navy-700)]" />
            <div className="p-4 space-y-3">
              <div className="h-4 w-1/3 rounded bg-[var(--navy-700)]" />
              <div className="h-5 w-full rounded bg-[var(--navy-700)]" />
              <div className="h-4 w-2/3 rounded bg-[var(--navy-700)]" />
              <div className="h-6 w-1/4 rounded bg-[var(--navy-700)]" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 sm:py-24">
        <div className="w-20 h-20 rounded-full bg-[var(--gold)]/10 flex items-center justify-center mb-6">
          <svg className="w-10 h-10 text-[var(--gold)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-[var(--white)] mb-2">No hay productos</h3>
        <p className="text-[var(--gray-muted)] text-center max-w-sm">No se encontraron productos que coincidan con tu búsqueda.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

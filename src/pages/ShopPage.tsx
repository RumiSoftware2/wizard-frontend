/**
 * Shop — The Wizard Music Academy
 * Pantalla completa, tema navy/gold, responsive
 */

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProductStore } from '../store';
import { ProductGrid, ProductFilterComponent } from '../components/product';
import type { ProductFilter } from '../types';

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page')) || 1;

  const {
    fetchProducts,
    fetchCategories,
    products,
    categories,
    isLoading,
    pagination,
  } = useProductStore();

  const [filters, setFilters] = useState<ProductFilter>({});

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts(page, 12, filters);
  }, [page, filters]);

  const handleFilterChange = (newFilters: ProductFilter) => {
    setFilters(newFilters);
  };

  const handlePageChange = (newPage: number) => {
    setSearchParams({ page: String(newPage) });
  };

  return (
    <main className="w-full min-h-screen bg-[var(--navy-900)] py-8 sm:py-12 lg:py-16">
      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header de página */}
        <div className="mb-10 sm:mb-14">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[var(--gold)] uppercase tracking-tight mb-3">
            Nuestra Tienda
          </h1>
          <p className="text-[var(--gray-muted)] text-lg max-w-2xl">
            Explora nuestra colección completa de muestras vocales, presets y templates
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Filtros */}
          <aside className="lg:col-span-1">
            <ProductFilterComponent
              onFilterChange={handleFilterChange}
              categories={categories}
            />
          </aside>

          {/* Grid de productos */}
          <div className="lg:col-span-3">
            <ProductGrid products={products} isLoading={isLoading} />

            {/* Paginación */}
            {pagination.pages > 1 && (
              <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
                <button
                  onClick={() => handlePageChange(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 rounded-lg border border-[var(--gold-muted)]/40 text-[var(--gray-light)] hover:bg-[var(--gold)]/10 hover:text-[var(--gold)] hover:border-[var(--gold)]/50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  Anterior
                </button>
                <div className="flex gap-1 flex-wrap justify-center">
                  {[...Array(pagination.pages)].map((_, i) => {
                    const pageNum = i + 1;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        className={`min-w-[2.5rem] px-3 py-2 rounded-lg text-sm font-medium transition ${
                          page === pageNum
                            ? 'bg-[var(--gold)] text-[var(--navy-950)]'
                            : 'border border-[var(--gold-muted)]/40 text-[var(--gray-light)] hover:bg-[var(--gold)]/10 hover:text-[var(--gold)]'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>
                <button
                  onClick={() => handlePageChange(Math.min(pagination.pages, page + 1))}
                  disabled={page === pagination.pages}
                  className="px-4 py-2 rounded-lg border border-[var(--gold-muted)]/40 text-[var(--gray-light)] hover:bg-[var(--gold)]/10 hover:text-[var(--gold)] hover:border-[var(--gold)]/50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  Siguiente
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

/**
 * ProductFilter — The Wizard Music Academy
 * Tema navy/gold, responsive
 */

import React from 'react';
import type { ProductFilter } from '../../types';

interface ProductFilterProps {
  onFilterChange: (filters: ProductFilter) => void;
  categories: Array<{ id: string; name: string }>;
}

export const ProductFilterComponent: React.FC<ProductFilterProps> = ({
  onFilterChange,
  categories,
}) => {
  const [filters, setFilters] = React.useState<ProductFilter>({});

  const handleFilterChange = (newFilters: Partial<ProductFilter>) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  return (
    <div className="sticky top-24 p-5 sm:p-6 bg-[var(--navy-800)]/60 border border-[var(--gold-muted)]/20 rounded-xl h-fit">
      <h3 className="font-bold text-lg text-[var(--gold)] uppercase tracking-wider mb-6">Filtros</h3>

      <div className="space-y-5">
        <div>
          <label className="text-sm font-semibold text-[var(--gray-light)] mb-2 block">Buscar</label>
          <input
            type="text"
            placeholder="Buscar productos..."
            className="w-full px-3 py-2.5 bg-[var(--navy-900)] border border-[var(--gold-muted)]/30 rounded-lg text-[var(--white)] placeholder-[var(--gray-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/50 text-sm"
            onChange={(e) => handleFilterChange({ search: e.target.value })}
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-[var(--gray-light)] mb-2 block">Categoría</label>
          <select
            className="w-full px-3 py-2.5 bg-[var(--navy-900)] border border-[var(--gold-muted)]/30 rounded-lg text-[var(--white)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/50 text-sm"
            onChange={(e) => handleFilterChange({ category: e.target.value || undefined })}
          >
            <option value="">Todas las categorías</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-semibold text-[var(--gray-light)] mb-2 block">Rango de precio</label>
          <div className="flex gap-2 items-center">
            <input
              type="number"
              placeholder="Mín"
              className="flex-1 min-w-0 px-3 py-2.5 bg-[var(--navy-900)] border border-[var(--gold-muted)]/30 rounded-lg text-[var(--white)] placeholder-[var(--gray-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/50 text-sm"
              onChange={(e) =>
                handleFilterChange({ priceMin: e.target.value ? Number(e.target.value) : undefined })
              }
            />
            <span className="text-[var(--gray-muted)]">-</span>
            <input
              type="number"
              placeholder="Máx"
              className="flex-1 min-w-0 px-3 py-2.5 bg-[var(--navy-900)] border border-[var(--gold-muted)]/30 rounded-lg text-[var(--white)] placeholder-[var(--gray-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/50 text-sm"
              onChange={(e) =>
                handleFilterChange({ priceMax: e.target.value ? Number(e.target.value) : undefined })
              }
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold text-[var(--gray-light)] mb-2 block">Calificación</label>
          <select
            className="w-full px-3 py-2.5 bg-[var(--navy-900)] border border-[var(--gold-muted)]/30 rounded-lg text-[var(--white)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/50 text-sm"
            onChange={(e) =>
              handleFilterChange({ rating: e.target.value ? Number(e.target.value) : undefined })
            }
          >
            <option value="">Todas</option>
            <option value="4">⭐⭐⭐⭐ y más</option>
            <option value="3">⭐⭐⭐ y más</option>
            <option value="2">⭐⭐ y más</option>
            <option value="1">⭐ y más</option>
          </select>
        </div>

        <label className="flex items-center gap-2 cursor-pointer text-sm text-[var(--gray-light)]">
          <input
            type="checkbox"
            className="rounded border-[var(--gold-muted)]/50 text-[var(--gold)] focus:ring-[var(--gold)]/50"
            onChange={(e) => handleFilterChange({ inStock: e.target.checked })}
          />
          <span>Solo disponibles</span>
        </label>
      </div>
    </div>
  );
};

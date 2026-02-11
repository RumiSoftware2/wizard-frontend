/**
 * Store de Zustand para Productos
 * Maneja el estado global de productos
 */

import { create } from 'zustand';
import type { Product, ProductCategory, ProductFilter } from '../types';
import { productService } from '../services';
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from '../utils/mockData';

interface ProductState {
  products: Product[];
  categories: ProductCategory[];
  currentProduct: Product | null;
  isLoading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };

  // Acciones
  fetchProducts: (page?: number, limit?: number, filters?: ProductFilter) => Promise<void>;
  fetchCategories: () => Promise<void>;
  fetchProduct: (id: string) => Promise<void>;
  searchProducts: (query: string) => Promise<void>;
  setError: (error: string | null) => void;
}

export const useProductStore = create<ProductState>((set) => ({
  products: [],
  categories: [],
  currentProduct: null,
  isLoading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 12,
    total: 0,
    pages: 0,
  },

  fetchProducts: async (page = 1, limit = 12, filters?: ProductFilter) => {
    set({ isLoading: true, error: null });
    try {
      const response = await productService.getProducts(page, limit, filters);
      set({
        products: response.data,
        pagination: {
          page: response.page,
          limit: response.limit,
          total: response.total,
          pages: response.pages,
        },
        isLoading: false,
      });
    } catch (error: any) {
      // Usar datos mock como fallback cuando no hay backend
      const paginatedProducts = MOCK_PRODUCTS.slice((page - 1) * limit, page * limit);
      set({
        products: paginatedProducts,
        pagination: {
          page,
          limit,
          total: MOCK_PRODUCTS.length,
          pages: Math.ceil(MOCK_PRODUCTS.length / limit),
        },
        isLoading: false,
      });
    }
  },

  fetchCategories: async () => {
    set({ isLoading: true, error: null });
    try {
      const categories = await productService.getCategories();
      set({
        categories,
        isLoading: false,
      });
    } catch (error: any) {
      // Usar categorías mock como fallback
      set({
        categories: MOCK_CATEGORIES,
        isLoading: false,
      });
    }
  },

  fetchProduct: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const product = await productService.getProduct(id);
      set({
        currentProduct: product,
        isLoading: false,
      });
    } catch (error: any) {
      // Buscar en datos mock como fallback
      const mockProduct = MOCK_PRODUCTS.find((p) => p.id === id);
      if (mockProduct) {
        set({
          currentProduct: mockProduct,
          isLoading: false,
        });
      } else {
        set({ error: 'Producto no encontrado', isLoading: false });
      }
    }
  },

  searchProducts: async (query: string) => {
    set({ isLoading: true, error: null });
    try {
      const products = await productService.searchProducts(query);
      set({
        products,
        isLoading: false,
      });
    } catch (error: any) {
      // Buscar en datos mock como fallback
      const filtered = MOCK_PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase())
      );
      set({
        products: filtered,
        isLoading: false,
      });
    }
  },

  setError: (error) => set({ error }),
}));

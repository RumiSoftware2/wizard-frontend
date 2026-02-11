/**
 * Servicio de Productos
 * Maneja todas las operaciones relacionadas con productos
 */

import { httpClient } from './http-client';
import type { Product, ProductCategory, ProductFilter, PaginatedResponse } from '../types';
import { API_CONFIG } from '../config/api';

export const productService = {
  /**
   * Obtiene lista de productos con paginación y filtros
   */
  getProducts: async (
    page: number = 1,
    limit: number = 12,
    filters?: ProductFilter
  ): Promise<PaginatedResponse<Product>> => {
    const params: Record<string, any> = { page, limit };

    if (filters?.category) params.category = filters.category;
    if (filters?.priceMin !== undefined) params.priceMin = filters.priceMin;
    if (filters?.priceMax !== undefined) params.priceMax = filters.priceMax;
    if (filters?.rating !== undefined) params.rating = filters.rating;
    if (filters?.inStock !== undefined) params.inStock = filters.inStock;
    if (filters?.search) params.search = filters.search;

    return httpClient.get<PaginatedResponse<Product>>(
      API_CONFIG.ENDPOINTS.PRODUCTS,
      { params }
    );
  },

  /**
   * Busca productos por término de búsqueda
   */
  searchProducts: async (query: string): Promise<Product[]> => {
    return httpClient.get<Product[]>(API_CONFIG.ENDPOINTS.PRODUCTS_SEARCH, {
      params: { q: query },
    });
  },

  /**
   * Obtiene un producto por ID
   */
  getProduct: async (id: string): Promise<Product> => {
    return httpClient.get<Product>(
      API_CONFIG.ENDPOINTS.PRODUCTS + `/${id}`
    );
  },

  /**
   * Obtiene todas las categorías
   */
  getCategories: async (): Promise<ProductCategory[]> => {
    return httpClient.get<ProductCategory[]>(
      API_CONFIG.ENDPOINTS.PRODUCTS_CATEGORIES
    );
  },

  /**
   * Obtiene productos destacados
   */
  getFeaturedProducts: async (limit: number = 6): Promise<Product[]> => {
    return httpClient.get<Product[]>(API_CONFIG.ENDPOINTS.PRODUCTS, {
      params: { featured: true, limit },
    });
  },

  /**
   * Obtiene productos en oferta
   */
  getOnSaleProducts: async (limit: number = 6): Promise<Product[]> => {
    return httpClient.get<Product[]>(API_CONFIG.ENDPOINTS.PRODUCTS, {
      params: { onSale: true, limit },
    });
  },

  /**
   * Obtiene productos recomendados basados en un producto específico
   */
  getRelatedProducts: async (productId: string, limit: number = 4): Promise<Product[]> => {
    return httpClient.get<Product[]>(
      `${API_CONFIG.ENDPOINTS.PRODUCTS}/${productId}/related`,
      { params: { limit } }
    );
  },
};

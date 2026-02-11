/**
 * Servicio de Carrito
 * Maneja operaciones del carrito de compras
 */

import { httpClient } from './http-client';
import type { Cart, CartItem, CartSummary } from '../types';
import { API_CONFIG } from '../config/api';

export const cartService = {
  /**
   * Obtiene el carrito actual del usuario
   */
  getCart: async (): Promise<Cart> => {
    return httpClient.get<Cart>(API_CONFIG.ENDPOINTS.CART);
  },

  /**
   * Obtiene un resumen del carrito (totales)
   */
  getCartSummary: async (): Promise<CartSummary> => {
    return httpClient.get<CartSummary>(`${API_CONFIG.ENDPOINTS.CART}/summary`);
  },

  /**
   * Agrega un producto al carrito
   */
  addToCart: async (productId: string, quantity: number = 1): Promise<CartItem> => {
    return httpClient.post<CartItem>(
      `${API_CONFIG.ENDPOINTS.CART_ITEMS}`,
      { productId, quantity }
    );
  },

  /**
   * Actualiza la cantidad de un producto en el carrito
   */
  updateCartItem: async (cartItemId: string, quantity: number): Promise<CartItem> => {
    return httpClient.put<CartItem>(
      `${API_CONFIG.ENDPOINTS.CART_ITEMS}/${cartItemId}`,
      { quantity }
    );
  },

  /**
   * Elimina un producto del carrito
   */
  removeFromCart: async (cartItemId: string): Promise<void> => {
    await httpClient.delete<void>(`${API_CONFIG.ENDPOINTS.CART_ITEMS}/${cartItemId}`);
  },

  /**
   * Limpia todo el carrito
   */
  clearCart: async (): Promise<void> => {
    await httpClient.delete<void>(API_CONFIG.ENDPOINTS.CART);
  },

  /**
   * Aplica un código de descuento
   */
  applyCoupon: async (code: string): Promise<Cart> => {
    return httpClient.post<Cart>(
      `${API_CONFIG.ENDPOINTS.CART}/coupon`,
      { code }
    );
  },

  /**
   * Calcula los costos de envío
   */
  calculateShipping: async (zipCode: string, country: string): Promise<{ shipping: number }> => {
    return httpClient.post<{ shipping: number }>(
      `${API_CONFIG.ENDPOINTS.CART}/shipping`,
      { zipCode, country }
    );
  },
};

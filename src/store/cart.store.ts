/**
 * Store de Zustand para el Carrito
 * Maneja el estado global del carrito
 */

import { create } from 'zustand';
import type { Cart } from '../types';
import { cartService } from '../services';

interface CartState {
  cart: Cart | null;
  isLoading: boolean;
  error: string | null;

  // Acciones
  fetchCart: () => Promise<void>;
  addToCart: (productId: string, quantity: number) => Promise<void>;
  updateCartItem: (itemId: string, quantity: number) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  applyCoupon: (code: string) => Promise<void>;
  calculateShipping: (zipCode: string, country: string) => Promise<void>;
  setError: (error: string | null) => void;
}

export const useCartStore = create<CartState>((set) => ({
  cart: null,
  isLoading: false,
  error: null,

  fetchCart: async () => {
    set({ isLoading: true, error: null });
    try {
      const cart = await cartService.getCart();
      set({ cart, isLoading: false });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  addToCart: async (productId: string, quantity: number) => {
    set({ isLoading: true, error: null });
    try {
      await cartService.addToCart(productId, quantity);
      const cart = await cartService.getCart();
      set({ cart, isLoading: false });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  updateCartItem: async (itemId: string, quantity: number) => {
    set({ isLoading: true, error: null });
    try {
      await cartService.updateCartItem(itemId, quantity);
      const cart = await cartService.getCart();
      set({ cart, isLoading: false });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  removeFromCart: async (itemId: string) => {
    set({ isLoading: true, error: null });
    try {
      await cartService.removeFromCart(itemId);
      const cart = await cartService.getCart();
      set({ cart, isLoading: false });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  clearCart: async () => {
    set({ isLoading: true, error: null });
    try {
      await cartService.clearCart();
      set({
        cart: { items: [], subtotal: 0, tax: 0, shipping: 0, total: 0 },
        isLoading: false,
      });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  applyCoupon: async (code: string) => {
    set({ isLoading: true, error: null });
    try {
      const cart = await cartService.applyCoupon(code);
      set({ cart, isLoading: false });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  calculateShipping: async (zipCode: string, country: string) => {
    set({ isLoading: true, error: null });
    try {
      const { shipping } = await cartService.calculateShipping(zipCode, country);
      set((state) => ({
        cart: state.cart
          ? { ...state.cart, shipping }
          : null,
        isLoading: false,
      }));
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  setError: (error) => set({ error }),
}));

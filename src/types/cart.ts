/**
 * Tipos de dominio para Carrito
 */

import type { Product } from './product';

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedOptions?: Record<string, string>;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
}

export interface CartSummary {
  itemsCount: number;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
}

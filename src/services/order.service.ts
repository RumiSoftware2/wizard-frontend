/**
 * Servicio de Órdenes
 * Maneja checkout y operaciones de órdenes
 */

import { httpClient } from './http-client';
import type { Order, CheckoutData } from '../types';
import { API_CONFIG } from '../config/api';

export const orderService = {
  /**
   * Obtiene todas las órdenes del usuario
   */
  getOrders: async (page: number = 1, limit: number = 10): Promise<any> => {
    return httpClient.get<any>(API_CONFIG.ENDPOINTS.ORDERS, {
      params: { page, limit },
    });
  },

  /**
   * Obtiene una orden específica por ID
   */
  getOrder: async (orderId: string): Promise<Order> => {
    return httpClient.get<Order>(`${API_CONFIG.ENDPOINTS.ORDERS}/${orderId}`);
  },

  /**
   * Realiza el checkout y crea una nueva orden
   */
  checkout: async (data: CheckoutData): Promise<Order> => {
    return httpClient.post<Order>(
      API_CONFIG.ENDPOINTS.CHECKOUT,
      data
    );
  },

  /**
   * Cancela una orden
   */
  cancelOrder: async (orderId: string): Promise<Order> => {
    return httpClient.post<Order>(
      `${API_CONFIG.ENDPOINTS.ORDERS}/${orderId}/cancel`,
      {}
    );
  },

  /**
   * Obtiene el estado de un pago
   */
  getPaymentStatus: async (orderId: string): Promise<{ status: string; paymentId: string }> => {
    return httpClient.get<{ status: string; paymentId: string }>(
      `${API_CONFIG.ENDPOINTS.ORDERS}/${orderId}/payment-status`
    );
  },

  /**
   * Procesa el pago para una orden
   */
  processPayment: async (orderId: string, paymentData: any): Promise<any> => {
    return httpClient.post<any>(
      `${API_CONFIG.ENDPOINTS.ORDERS}/${orderId}/payment`,
      paymentData
    );
  },

  /**
   * Retorna un producto de una orden
   */
  returnProduct: async (orderId: string, productId: string, reason: string): Promise<any> => {
    return httpClient.post<any>(
      `${API_CONFIG.ENDPOINTS.ORDERS}/${orderId}/return`,
      { productId, reason }
    );
  },
};

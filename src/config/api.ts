/**
 * Configuración global de la API
 * Ajusta las URLs según tu backend
 */

export const API_CONFIG = {
  // URL base del backend
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  
  // Timeouts
  TIMEOUT: 30000,
  
  // Versión de API
  VERSION: '/v1',
  
  // Endpoints
  ENDPOINTS: {
    // Productos
    PRODUCTS: '/products',
    PRODUCTS_SEARCH: '/products/search',
    PRODUCTS_CATEGORIES: '/products/categories',
    PRODUCT_DETAIL: '/products/:id',
    
    // Carrito
    CART: '/cart',
    CART_ITEMS: '/cart/items',
    
    // Órdenes
    ORDERS: '/orders',
    ORDER_DETAIL: '/orders/:id',
    CHECKOUT: '/checkout',
    
    // Autenticación
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh',
    LOGOUT: '/auth/logout',
    USER_PROFILE: '/auth/me',
  },
};

export const getApiUrl = (endpoint: string, params?: Record<string, string>): string => {
  let url = `${API_CONFIG.BASE_URL}${API_CONFIG.VERSION}${endpoint}`;
  
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url = url.replace(`:${key}`, value);
    });
  }
  
  return url;
};

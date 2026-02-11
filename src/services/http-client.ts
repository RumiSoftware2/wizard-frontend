/**
 * Cliente HTTP personalizado para comunicación con el backend
 * Maneja autenticación, errores, y reintentos
 */

import type { ApiError } from '../types';
import { API_CONFIG } from '../config/api';

interface RequestConfig {
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean>;
  timeout?: number;
}

class HttpClient {
  private baseUrl: string;
  private timeout: number;

  constructor(baseUrl: string = API_CONFIG.BASE_URL, timeout: number = API_CONFIG.TIMEOUT) {
    this.baseUrl = baseUrl;
    this.timeout = timeout;
  }

  /**
   * Obtiene el token de autenticación del localStorage
   */
  private getAuthToken(): string | null {
    return localStorage.getItem('authToken');
  }

  /**
   * Construye los headers con autenticación si está disponible
   */
  private getHeaders(customHeaders?: Record<string, string>): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...customHeaders,
    };

    const token = this.getAuthToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    return headers;
  }

  /**
   * Construye la URL completa con query parameters
   */
  private buildUrl(endpoint: string, params?: Record<string, string | number | boolean>): string {
    let url = `${this.baseUrl}${endpoint}`;

    if (params) {
      const queryParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        queryParams.append(key, String(value));
      });
      const query = queryParams.toString();
      if (query) {
        url += `?${query}`;
      }
    }

    return url;
  }

  /**
   * Maneja errores de respuesta HTTP
   */
  private handleError(response: Response, data: any): ApiError {
    const error: ApiError = {
      message: data?.error?.message || response.statusText || 'Error desconocido',
      code: data?.error?.code || `HTTP_${response.status}`,
      status: response.status,
    };

    // Si el token expiró (401), limpiar y redirigir a login
    if (response.status === 401) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('refreshToken');
      window.location.href = '/login';
    }

    return error;
  }

  /**
   * Realiza una petición GET
   */
  async get<T>(endpoint: string, config?: RequestConfig): Promise<T> {
    const url = this.buildUrl(endpoint, config?.params);
    const headers = this.getHeaders(config?.headers);

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers,
        signal: AbortSignal.timeout(config?.timeout || this.timeout),
      });

      const data = await response.json();

      if (!response.ok) {
        throw this.handleError(response, data);
      }

      return data as T;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Realiza una petición POST
   */
  async post<T>(endpoint: string, body?: any, config?: RequestConfig): Promise<T> {
    const url = this.buildUrl(endpoint, config?.params);
    const headers = this.getHeaders(config?.headers);

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers,
        body: body ? JSON.stringify(body) : undefined,
        signal: AbortSignal.timeout(config?.timeout || this.timeout),
      });

      const data = await response.json();

      if (!response.ok) {
        throw this.handleError(response, data);
      }

      return data as T;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Realiza una petición PUT
   */
  async put<T>(endpoint: string, body?: any, config?: RequestConfig): Promise<T> {
    const url = this.buildUrl(endpoint, config?.params);
    const headers = this.getHeaders(config?.headers);

    try {
      const response = await fetch(url, {
        method: 'PUT',
        headers,
        body: body ? JSON.stringify(body) : undefined,
        signal: AbortSignal.timeout(config?.timeout || this.timeout),
      });

      const data = await response.json();

      if (!response.ok) {
        throw this.handleError(response, data);
      }

      return data as T;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Realiza una petición DELETE
   */
  async delete<T>(endpoint: string, config?: RequestConfig): Promise<T> {
    const url = this.buildUrl(endpoint, config?.params);
    const headers = this.getHeaders(config?.headers);

    try {
      const response = await fetch(url, {
        method: 'DELETE',
        headers,
        signal: AbortSignal.timeout(config?.timeout || this.timeout),
      });

      const data = await response.json();

      if (!response.ok) {
        throw this.handleError(response, data);
      }

      return data as T;
    } catch (error) {
      throw error;
    }
  }
}

// Instancia única del cliente HTTP
export const httpClient = new HttpClient();

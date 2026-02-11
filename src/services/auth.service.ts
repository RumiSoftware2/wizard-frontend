/**
 * Servicio de Autenticación
 * Maneja login, registro y autenticación
 */

import { httpClient } from './http-client';
import type { AuthResponse, User, LoginPayload, RegisterPayload } from '../types';
import { API_CONFIG } from '../config/api';

export const authService = {
  /**
   * Inicia sesión con email y contraseña
   */
  login: async (credentials: LoginPayload): Promise<AuthResponse> => {
    const response = await httpClient.post<AuthResponse>(
      API_CONFIG.ENDPOINTS.LOGIN,
      credentials
    );

    // Guardar tokens
    localStorage.setItem('authToken', response.token);
    localStorage.setItem('refreshToken', response.refreshToken);

    return response;
  },

  /**
   * Registra un nuevo usuario
   */
  register: async (data: RegisterPayload): Promise<AuthResponse> => {
    const response = await httpClient.post<AuthResponse>(
      API_CONFIG.ENDPOINTS.REGISTER,
      data
    );

    // Guardar tokens
    localStorage.setItem('authToken', response.token);
    localStorage.setItem('refreshToken', response.refreshToken);

    return response;
  },

  /**
   * Obtiene el perfil del usuario autenticado
   */
  getProfile: async (): Promise<User> => {
    return httpClient.get<User>(API_CONFIG.ENDPOINTS.USER_PROFILE);
  },

  /**
   * Refresca el token de autenticación
   */
  refreshToken: async (): Promise<AuthResponse> => {
    const refreshToken = localStorage.getItem('refreshToken');

    const response = await httpClient.post<AuthResponse>(
      API_CONFIG.ENDPOINTS.REFRESH,
      { refreshToken }
    );

    localStorage.setItem('authToken', response.token);
    localStorage.setItem('refreshToken', response.refreshToken);

    return response;
  },

  /**
   * Cierra sesión
   */
  logout: async (): Promise<void> => {
    await httpClient.post<void>(API_CONFIG.ENDPOINTS.LOGOUT, {});
    localStorage.removeItem('authToken');
    localStorage.removeItem('refreshToken');
  },

  /**
   * Verifica si existe un token válido
   */
  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('authToken');
  },

  /**
   * Obtiene el token actual
   */
  getToken: (): string | null => {
    return localStorage.getItem('authToken');
  },
};

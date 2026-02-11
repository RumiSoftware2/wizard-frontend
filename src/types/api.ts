/**
 * Tipos generales de API
 */

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code: string;
  };
  timestamp: string;
}

export interface ApiError {
  message: string;
  code: string;
  status: number;
}

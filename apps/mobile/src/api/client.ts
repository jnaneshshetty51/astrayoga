import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { API_CONFIG } from './config';
import { offlineQueue } from '../services/offline';
import { errorReporting } from '../services/errorReporting';

// Token storage keys
const ACCESS_TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Storage abstraction - use SecureStore on native, AsyncStorage on web
const storage = {
  async getItem(key: string): Promise<string | null> {
    try {
      if (Platform.OS === 'web') {
        return await AsyncStorage.getItem(key);
      }
      return await SecureStore.getItemAsync(key);
    } catch (error) {
      console.warn('Storage getItem error:', error);
      return null;
    }
  },

  async setItem(key: string, value: string): Promise<void> {
    try {
      if (Platform.OS === 'web') {
        await AsyncStorage.setItem(key, value);
      } else {
        await SecureStore.setItemAsync(key, value);
      }
    } catch (error) {
      console.warn('Storage setItem error:', error);
    }
  },

  async removeItem(key: string): Promise<void> {
    try {
      if (Platform.OS === 'web') {
        await AsyncStorage.removeItem(key);
      } else {
        await SecureStore.deleteItemAsync(key);
      }
    } catch (error) {
      console.warn('Storage removeItem error:', error);
    }
  },
};

// Token management
export const TokenManager = {
  async getAccessToken(): Promise<string | null> {
    return await storage.getItem(ACCESS_TOKEN_KEY);
  },

  async setAccessToken(token: string): Promise<void> {
    await storage.setItem(ACCESS_TOKEN_KEY, token);
  },

  async getRefreshToken(): Promise<string | null> {
    return await storage.getItem(REFRESH_TOKEN_KEY);
  },

  async setRefreshToken(token: string): Promise<void> {
    await storage.setItem(REFRESH_TOKEN_KEY, token);
  },

  async setTokens(accessToken: string, refreshToken: string): Promise<void> {
    await Promise.all([
      this.setAccessToken(accessToken),
      this.setRefreshToken(refreshToken),
    ]);
  },

  async clearTokens(): Promise<void> {
    await Promise.all([
      storage.removeItem(ACCESS_TOKEN_KEY),
      storage.removeItem(REFRESH_TOKEN_KEY),
    ]);
  },
};

// Request interceptor - Add auth token
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const token = await TokenManager.getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Log request in development
    if (__DEV__) {
      console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors and token refresh
apiClient.interceptors.response.use(
  (response) => {
    // Log response in development
    if (__DEV__) {
      console.log(`✅ API Response: ${response.config.url} - ${response.status}`);
    }
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean; _queued?: boolean };
    
    // Log error in development
    if (__DEV__) {
      console.error(`❌ API Error: ${originalRequest?.url} - ${error.response?.status || 'Network Error'}`);
    }

    // Report error
    const url = originalRequest?.url || 'unknown';
    const method = (originalRequest?.method || 'GET').toUpperCase();
    
    if (error.response) {
      // API error (has response)
      errorReporting.reportApiError(error, url, method, {
        metadata: {
          statusCode: error.response.status,
          requestData: originalRequest?.data,
        },
      });
    } else {
      // Network error (no response)
      errorReporting.reportNetworkError(error, url, method, {
        metadata: {
          errorCode: error.code,
          timeout: originalRequest?.timeout,
        },
      });
    }

    // Check if offline and queue the request (only for mutations)
    // Handle both network errors (no response) and HTTP errors
    const isNetworkError = !error.response && error.code === 'ERR_NETWORK';
    const networkState = await NetInfo.fetch();
    const isOffline = !networkState.isConnected || !networkState.isInternetReachable || isNetworkError;
    
    if (isOffline && originalRequest && !originalRequest._queued) {
      const method = (originalRequest.method || 'GET').toUpperCase();
      
      // Only queue mutations (POST, PUT, PATCH, DELETE), not GET requests
      if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
        try {
          const token = await TokenManager.getAccessToken();
          const headers: Record<string, string> = {};
          if (token) {
            headers.Authorization = `Bearer ${token}`;
          }
          
          await offlineQueue.enqueue({
            method: method as 'POST' | 'PUT' | 'PATCH' | 'DELETE',
            url: originalRequest.url || '',
            data: originalRequest.data,
            headers: { ...originalRequest.headers, ...headers } as Record<string, string>,
          });
          
          console.log(`📦 Queued ${method} request: ${originalRequest.url}`);
          
          // Return a special error that can be handled by the caller
          const queueError = new Error('Request queued for offline processing');
          (queueError as any).queued = true;
          (queueError as any).code = 'NETWORK_OFFLINE';
          return Promise.reject(queueError);
        } catch (queueError) {
          console.warn('Failed to queue request:', queueError);
        }
      }
    }

    // Handle 401 Unauthorized - Try to refresh token
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = await TokenManager.getRefreshToken();
        if (refreshToken) {
          const response = await axios.post<{
            success: boolean;
            tokens: {
              accessToken: string;
              refreshToken: string;
            };
            error?: { message: string; code: string };
          }>(
            `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.REFRESH_TOKEN}`,
            { refreshToken }
          );

          if (response.data.success === false) {
            throw new Error(response.data.error?.message || 'Token refresh failed');
          }

          const { accessToken, refreshToken: newRefreshToken } = response.data.tokens;
          await TokenManager.setTokens(accessToken, newRefreshToken);

          // Retry original request with new token
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return apiClient(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed - clear tokens and redirect to login
        await TokenManager.clearTokens();
        // The app should handle this by checking auth state
      }
    }

    return Promise.reject(error);
  }
);

// API Error type
export interface ApiError {
  message: string;
  code?: string;
  status?: number;
  errors?: Record<string, string[]>;
}

// Parse API errors
export function parseApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{ message?: string; errors?: Record<string, string[]> }>;
    return {
      message: axiosError.response?.data?.message || axiosError.message || 'An error occurred',
      code: axiosError.code,
      status: axiosError.response?.status,
      errors: axiosError.response?.data?.errors,
    };
  }
  
  if (error instanceof Error) {
    return { message: error.message };
  }
  
  return { message: 'An unexpected error occurred' };
}

export default apiClient;

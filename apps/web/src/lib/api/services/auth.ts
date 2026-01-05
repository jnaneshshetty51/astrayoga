import apiClient from '../client';
import { TokenManager } from '../client';
import { API_CONFIG } from '../config';
import type {
  LoginRequest,
  LoginResponse,
  SignupRequest,
  SignupResponse,
  ApiResponse,
  User,
} from '../types';

export class AuthService {
  /**
   * Login with email and password
   */
  static async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await apiClient.post<{
      success: boolean;
      user: User;
      tokens: {
        accessToken: string;
        refreshToken: string;
      };
      message?: string;
      error?: { message: string; code: string };
    }>(
      API_CONFIG.ENDPOINTS.AUTH.LOGIN,
      data
    );

    if (response.data.success === false) {
      throw new Error(response.data.error?.message || response.data.message || 'Login failed');
    }

    const { user, tokens } = response.data;
    const { accessToken, refreshToken } = tokens;

    // Store tokens
    TokenManager.setTokens(accessToken, refreshToken);

    return {
      user,
      tokens,
    };
  }

  /**
   * Register a new user
   */
  static async register(data: SignupRequest): Promise<SignupResponse> {
    const response = await apiClient.post<{
      success: boolean;
      user: User;
      tokens: {
        accessToken: string;
        refreshToken: string;
      };
      message?: string;
      error?: { message: string; code: string };
    }>(
      API_CONFIG.ENDPOINTS.AUTH.SIGNUP,
      data
    );

    if (response.data.success === false) {
      throw new Error(response.data.error?.message || response.data.message || 'Registration failed');
    }

    const { user, tokens } = response.data;
    const { accessToken, refreshToken } = tokens;

    // Store tokens
    TokenManager.setTokens(accessToken, refreshToken);

    return {
      user,
      tokens,
    };
  }

  /**
   * Logout user (invalidate tokens on server)
   */
  static async logout(): Promise<void> {
    try {
      await apiClient.post(API_CONFIG.ENDPOINTS.AUTH.LOGOUT);
    } catch (error) {
      // Continue with logout even if API call fails
      console.warn('Logout API call failed:', error);
    } finally {
      // Always clear tokens locally
      TokenManager.clearTokens();
    }
  }

  /**
   * Refresh access token
   */
  static async refreshToken(): Promise<{ accessToken: string; refreshToken: string }> {
    const refreshToken = TokenManager.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await apiClient.post<{
      success: boolean;
      tokens: {
        accessToken: string;
        refreshToken: string;
      };
      error?: { message: string; code: string };
    }>(
      API_CONFIG.ENDPOINTS.AUTH.REFRESH_TOKEN,
      { refreshToken }
    );

    if (response.data.success === false) {
      throw new Error(response.data.error?.message || 'Token refresh failed');
    }

    const { accessToken, refreshToken: newRefreshToken } = response.data.tokens;
    TokenManager.setTokens(accessToken, newRefreshToken);

    return { accessToken, refreshToken: newRefreshToken };
  }

  /**
   * Get current user from token
   */
  static async getCurrentUser(): Promise<User> {
    const response = await apiClient.get<ApiResponse<User>>(
      API_CONFIG.ENDPOINTS.USER.PROFILE
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to get user profile');
    }

    return response.data.data;
  }
}


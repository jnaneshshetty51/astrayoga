import apiClient from '../client';
import { TokenManager } from '../client';
import { API_CONFIG } from '../config';
import type {
  LoginRequest,
  LoginResponse,
  VerifyOtpRequest,
  VerifyOtpResponse,
  ApiResponse,
  User,
} from '../types';

export class AuthService {
  /**
   * Send OTP to phone number or email
   */
  static async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await apiClient.post<ApiResponse<LoginResponse>>(
      API_CONFIG.ENDPOINTS.AUTH.LOGIN,
      data
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Login failed');
    }

    return response.data.data;
  }

  /**
   * Verify OTP and get tokens
   */
  static async verifyOtp(data: VerifyOtpRequest): Promise<VerifyOtpResponse> {
    const response = await apiClient.post<ApiResponse<VerifyOtpResponse>>(
      API_CONFIG.ENDPOINTS.AUTH.VERIFY_OTP,
      data
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'OTP verification failed');
    }

    const { accessToken, refreshToken, user } = response.data.data;

    // Store tokens
    TokenManager.setTokens(accessToken, refreshToken);

    return response.data.data;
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

    const response = await apiClient.post<ApiResponse<{ accessToken: string; refreshToken: string }>>(
      API_CONFIG.ENDPOINTS.AUTH.REFRESH_TOKEN,
      { refreshToken }
    );

    const { accessToken, refreshToken: newRefreshToken } = response.data.data;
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


import apiClient, { TokenManager, parseApiError, ApiError } from '../client';
import { API_CONFIG } from '../config';
import {
  LoginRequest,
  LoginResponse,
  SignupRequest,
  SignupResponse,
  User,
} from '../types';

export const RealAuthService = {
  /**
   * Login with email and password
   */
  async login(data: LoginRequest): Promise<LoginResponse> {
    try {
      const response = await apiClient.post<LoginResponse>(
        API_CONFIG.ENDPOINTS.AUTH.LOGIN,
        data
      );

      // Store tokens
      const { accessToken, refreshToken } = response.data;
      await TokenManager.setTokens(accessToken, refreshToken);

      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Send OTP for phone/email verification
   */
  async sendOtp(data: { phone?: string; email?: string }): Promise<{ success: boolean; message: string }> {
    try {
      const response = await apiClient.post('/api/auth/send-otp', data);
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Start trial for organization
   */
  async startTrial(): Promise<{ success: boolean; trialEndAt: string; organization: any }> {
    try {
      const response = await apiClient.post('/api/auth/start-trial');
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Verify OTP and login
   */
  async verifyOtp(data: VerifyOtpRequest): Promise<VerifyOtpResponse> {
    try {
      const response = await apiClient.post<VerifyOtpResponse>(
        API_CONFIG.ENDPOINTS.AUTH.VERIFY_OTP,
        data
      );

      // Store tokens
      const { accessToken, refreshToken } = response.data;
      await TokenManager.setTokens(accessToken, refreshToken);

      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Signup with organization details
   */
  async signup(data: SignupRequest): Promise<SignupResponse> {
    try {
      const response = await apiClient.post<SignupResponse>(
        API_CONFIG.ENDPOINTS.AUTH.SIGNUP,
        data
      );

      // Store tokens
      const { accessToken, refreshToken } = response.data;
      await TokenManager.setTokens(accessToken, refreshToken);

      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Logout and clear tokens
   */
  async logout(): Promise<void> {
    try {
      // Notify backend (optional - may fail if token expired)
      await apiClient.post(API_CONFIG.ENDPOINTS.AUTH.LOGOUT).catch(() => { });
    } finally {
      // Always clear local tokens
      await TokenManager.clearTokens();
    }
  },

  /**
   * Check if user is authenticated
   */
  async isAuthenticated(): Promise<boolean> {
    const token = await TokenManager.getAccessToken();
    return !!token;
  },

  /**
   * Get stored user from token (decode JWT)
   * In production, you might want to validate with backend
   */
  async getCurrentUser(): Promise<User | null> {
    try {
      const response = await apiClient.get<User>(API_CONFIG.ENDPOINTS.USER.PROFILE);
      return response.data;
    } catch (error) {
      return null;
    }
  },
};

// Export the appropriate service based on environment
export default RealAuthService;


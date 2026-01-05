import apiClient, { TokenManager, parseApiError, ApiError } from '../client';
import { API_CONFIG } from '../config';
import {
  LoginRequest,
  LoginResponse,
  VerifyOtpRequest,
  VerifyOtpResponse,
  User,
} from '../types';

export const RealAuthService = {
  /**
   * Request OTP for phone number
   */
  async login(data: LoginRequest): Promise<LoginResponse> {
    try {
      const response = await apiClient.post<LoginResponse>(
        API_CONFIG.ENDPOINTS.AUTH.LOGIN,
        data
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Verify OTP and get tokens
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

// ============= MOCK IMPLEMENTATION =============
// Use this for development/testing when backend is not available

const MOCK_USERS: Record<string, User> = {
  '9876543210': {
    id: '1',
    name: 'Priya Sharma',
    email: 'priya@example.com',
    phone: '9876543210',
    role: 'CLIENT',
    membershipType: 'Monthly Unlimited',
    membershipExpiry: '2026-02-15',
    createdAt: '2025-06-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
  },
  '9876543211': {
    id: '2',
    name: 'Rahul Kumar',
    email: 'rahul@example.com',
    phone: '9876543211',
    role: 'INSTRUCTOR',
    createdAt: '2025-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
  },
};

export const MockAuthService = {
  async login(data: LoginRequest): Promise<LoginResponse> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return {
      message: 'OTP sent successfully',
      otpSent: true,
    };
  },

  async verifyOtp(data: VerifyOtpRequest): Promise<VerifyOtpResponse> {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Validate OTP - Allow '123456' OR any 6-digit OTP for easier testing if requested
    // But sticking to '123456' as primary, but making it clear
    if (data.otp !== '123456' && data.otp !== '000000') {
      throw { message: 'Invalid OTP. Try 123456', status: 400 } as ApiError;
    }

    // Get or create user
    const user = MOCK_USERS[data.phone] || {
      id: Date.now().toString(),
      name: 'New User',
      email: 'user@example.com',
      phone: data.phone,
      role: 'CLIENT' as const,
      membershipType: 'Trial',
      membershipExpiry: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split('T')[0],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Generate mock tokens
    const mockTokens = {
      accessToken: `mock_access_${Date.now()}`,
      refreshToken: `mock_refresh_${Date.now()}`,
    };

    await TokenManager.setTokens(mockTokens.accessToken, mockTokens.refreshToken);

    return {
      user,
      ...mockTokens,
    };
  },

  async logout(): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    await TokenManager.clearTokens();
  },

  async isAuthenticated(): Promise<boolean> {
    const token = await TokenManager.getAccessToken();
    return !!token;
  },

  async getCurrentUser(): Promise<User | null> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    // Return first mock user for demo
    return MOCK_USERS['9876543210'];
  },
};

// Export the appropriate service based on environment
// Set USE_MOCK_API=true in your .env for development without backend
const USE_MOCK_API = true; // Change to false when backend is ready

export default USE_MOCK_API ? MockAuthService : RealAuthService;


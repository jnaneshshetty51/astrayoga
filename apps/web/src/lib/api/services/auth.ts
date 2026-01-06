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
    // Mock authentication bypass for development/testing
    if (process.env.NEXT_PUBLIC_USE_MOCK_AUTH === 'true') {
      console.log('🧪 AuthService: Using Mock Login for:', data.email);

      const mockUsers: Record<string, User> = {
        'superadmin@astrayoga.com': {
          id: 'mock-super-admin',
          name: 'Super Admin',
          email: 'superadmin@astrayoga.com',
          phone: '+91 9999999999',
          role: 'super_admin',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        'studio.active@astrayoga.com': {
          id: 'mock-org-admin-active',
          name: 'Active Studio Owner',
          email: 'studio.active@astrayoga.com',
          phone: '+91 8888888888',
          role: 'org_admin',
          subscriptionStatus: 'ACTIVE_PAID',
          organizationId: 'mock-org-1',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        'studio.trial@astrayoga.com': {
          id: 'mock-org-admin-trial',
          name: 'Trial Studio Owner',
          email: 'studio.trial@astrayoga.com',
          phone: '+91 7777777777',
          role: 'org_admin',
          subscriptionStatus: 'TRIAL_ACTIVE',
          trialEndAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          organizationId: 'mock-org-2',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        'studio.pastdue@astrayoga.com': {
          id: 'mock-org-admin-past-due',
          name: 'Past Due Studio Owner',
          email: 'studio.pastdue@astrayoga.com',
          phone: '+91 6666666666',
          role: 'org_admin',
          subscriptionStatus: 'PAST_DUE',
          organizationId: 'mock-org-3',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        'finance@astrayoga.com': {
          id: 'mock-finance',
          name: 'Finance Manager',
          email: 'finance@astrayoga.com',
          phone: '+91 5555555555',
          role: 'finance',
          organizationId: 'mock-org-1',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        'instructor@astrayoga.com': {
          id: 'mock-instructor',
          name: 'Senior Instructor',
          email: 'instructor@astrayoga.com',
          phone: '+91 4444444444',
          role: 'instructor',
          organizationId: 'mock-org-1',
          locationId: 'mock-loc-1',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        'client@astrayoga.com': {
          id: 'mock-client',
          name: 'Yoga Student',
          email: 'client@astrayoga.com',
          phone: '+91 3333333333',
          role: 'client',
          organizationId: 'mock-org-1',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      };

      const user = mockUsers[data.email.toLowerCase()];
      console.log('🧪 AuthService: Mock user found:', !!user);

      if (user) {
        // Simple deterministic mock tokens
        const tokens = {
          accessToken: `mock-access-token-${user.role}`,
          refreshToken: `mock-refresh-token-${user.id}`,
        };

        TokenManager.setTokens(tokens.accessToken, tokens.refreshToken);
        console.log('🧪 AuthService: Tokens set in TokenManager');

        return { user, tokens };
      }

      console.error('🧪 AuthService: Mock user NOT found for email:', data.email);
      throw new Error('Mock user not found. Use a predefined test email.');
    }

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
    // Mock authentication bypass
    if (process.env.NEXT_PUBLIC_USE_MOCK_AUTH === 'true') {
      const token = TokenManager.getAccessToken();
      console.log('🧪 AuthService: Mock getCurrentUser - Token:', token);

      if (!token || !token.startsWith('mock-access-token-')) {
        console.warn('🧪 AuthService: Mock getCurrentUser - No valid mock token');
        throw new Error('No valid mock token found');
      }

      const role = token.replace('mock-access-token-', '') as User['role'];
      console.log('🧪 AuthService: Mock getCurrentUser - Detected Role:', role);

      // Fixed consistency: match emails with login mock
      const roleToEmail: Record<string, string> = {
        'super_admin': 'superadmin@astrayoga.com',
        'org_admin': 'studio.active@astrayoga.com', // Default to active for refresh
        'finance': 'finance@astrayoga.com',
        'instructor': 'instructor@astrayoga.com',
        'client': 'client@astrayoga.com'
      };

      // Return a basic mock user matching the role from the token
      return {
        id: `mock-user-${role}`,
        name: `Mock ${role.replace('_', ' ')}`,
        email: roleToEmail[role] || `${role}@astrayoga.com`,
        phone: '+91 0000000000',
        role: role,
        subscriptionStatus: role === 'org_admin' ? 'ACTIVE_PAID' : undefined,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    }

    const response = await apiClient.get<ApiResponse<User>>(
      API_CONFIG.ENDPOINTS.USER.PROFILE
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to get user profile');
    }

    return response.data.data;
  }
}


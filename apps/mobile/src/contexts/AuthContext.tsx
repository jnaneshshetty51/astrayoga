import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
} from 'react';
import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { AuthService } from '../api/services';
import { TokenManager } from '../api/client';
import { User } from '../api/types';
import { Analytics } from '../services/analytics';

interface ApiError {
  message: string;
  status?: number;
}

import { UserRole } from '../api/types';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  pendingPhone: string | null;
  error: string | null;
  login: (phone: string) => Promise<boolean>;
  verifyOtp: (otp: string) => Promise<boolean>;
  logout: () => Promise<void>;
  clearError: () => void;
  userRole: UserRole | null;
  updateUser: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USER_STORAGE_KEY = 'user_data';

// Storage helper that works on both web and native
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

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [pendingPhone, setPendingPhone] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Load stored auth on mount
  useEffect(() => {
    loadStoredAuth();
  }, []);

  const loadStoredAuth = async () => {
    try {
      // Check for stored user data
      const storedUser = await storage.getItem(USER_STORAGE_KEY);
      const hasToken = await TokenManager.getAccessToken();

      console.log('Loading stored auth:', { hasStoredUser: !!storedUser, hasToken: !!hasToken });

      if (storedUser && hasToken) {
        const userData = JSON.parse(storedUser) as User;
        setUser(userData);
        console.log('User restored from storage:', userData.name);
      }
    } catch (err) {
      console.error('Error loading auth:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const login = useCallback(async (phone: string): Promise<boolean> => {
    setError(null);
    try {
      console.log('Attempting login with phone:', phone);
      const response = await AuthService.login({ phone });
      console.log('Login response:', response);
      if (response.otpSent) {
        setPendingPhone(phone);
        return true;
      }
      setError('Failed to send OTP');
      return false;
    } catch (err) {
      console.error('Login error:', err);
      const apiError = err as ApiError;
      setError(apiError.message || 'Failed to send OTP');
      return false;
    }
  }, []);

  const verifyOtp = useCallback(async (otp: string): Promise<boolean> => {
    if (!pendingPhone) {
      setError('No phone number pending verification');
      return false;
    }

    setError(null);
    try {
      console.log('Verifying OTP for phone:', pendingPhone);
      const response = await AuthService.verifyOtp({
        phone: pendingPhone,
        otp,
      });
      console.log('OTP verification response:', response);

      // Store user data
      await storage.setItem(USER_STORAGE_KEY, JSON.stringify(response.user));
      setUser(response.user);
      setPendingPhone(null);

      // Track successful login
      Analytics.setUserId(response.user.id);
      Analytics.setUserProperties(response.user.id, {
        name: response.user.name,
        email: response.user.email,
        role: response.user.role,
      });
      Analytics.track({
        type: 'custom',
        name: 'User Logged In',
        properties: {
          method: 'otp',
          role: response.user.role,
        },
        userId: response.user.id,
      });

      return true;
    } catch (err) {
      console.error('OTP verification error:', err);
      const apiError = err as ApiError;
      setError(apiError.message || 'Invalid OTP');

      // Track login error
      Analytics.trackError({
        errorMessage: apiError.message || 'Invalid OTP',
        errorCode: 'LOGIN_ERROR',
        screenName: 'OtpVerify',
      });

      return false;
    }
  }, [pendingPhone]);

  const logout = useCallback(async () => {
    const currentUser = user;

    try {
      // Track logout
      if (currentUser) {
        Analytics.track({
          type: 'custom',
          name: 'User Logged Out',
          properties: {
            role: currentUser.role,
          },
          userId: currentUser.id,
        });
      }

      await AuthService.logout();
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      // Clear local state regardless of API result
      setUser(null);
      setPendingPhone(null);
      await storage.removeItem(USER_STORAGE_KEY);

      // Reset analytics
      Analytics.setUserId(null);
      Analytics.reset();
    }
  }, [user]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const updateUser = useCallback((userData: Partial<User>) => {
    setUser(prev => {
      if (!prev) return null;
      const updated = { ...prev, ...userData };
      storage.setItem(USER_STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    pendingPhone,
    error,
    login,
    verifyOtp,
    logout,
    clearError,
    userRole: user?.role ?? null,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

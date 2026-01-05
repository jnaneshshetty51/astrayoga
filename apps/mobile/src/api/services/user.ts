import apiClient, { parseApiError } from '../client';
import { API_CONFIG } from '../config';
import {
  User,
  UpdateProfileRequest,
  AttendanceStats,
  AttendanceRecord,
  DeleteAccountRequest,
  DeleteAccountResponse,
} from '../types';

export const UserService = {
  /**
   * Get user profile
   */
  async getProfile(): Promise<User> {
    try {
      const response = await apiClient.get<User>(
        API_CONFIG.ENDPOINTS.USER.PROFILE
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Update user profile
   */
  async updateProfile(data: UpdateProfileRequest): Promise<User> {
    try {
      const response = await apiClient.put<User>(
        API_CONFIG.ENDPOINTS.USER.UPDATE_PROFILE,
        data
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Get attendance history
   */
  async getAttendanceHistory(): Promise<AttendanceRecord[]> {
    try {
      const response = await apiClient.get<AttendanceRecord[]>(
        API_CONFIG.ENDPOINTS.ATTENDANCE.HISTORY
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Get attendance stats
   */
  async getAttendanceStats(): Promise<AttendanceStats> {
    try {
      const response = await apiClient.get<AttendanceStats>(
        API_CONFIG.ENDPOINTS.ATTENDANCE.STATS
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Delete user account
   */
  async deleteAccount(data: DeleteAccountRequest): Promise<DeleteAccountResponse> {
    try {
      const response = await apiClient.post<DeleteAccountResponse>(
        API_CONFIG.ENDPOINTS.ACCOUNT.DELETE,
        data
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },
};

export default UserService;


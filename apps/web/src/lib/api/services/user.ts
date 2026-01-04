import apiClient from '../client';
import { API_CONFIG } from '../config';
import type {
  User,
  UpdateProfileRequest,
  ApiResponse,
} from '../types';

export class UserService {
  /**
   * Get current user profile
   */
  static async getProfile(): Promise<User> {
    const response = await apiClient.get<ApiResponse<User>>(
      API_CONFIG.ENDPOINTS.USER.PROFILE
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to fetch profile');
    }

    return response.data.data;
  }

  /**
   * Update user profile
   */
  static async updateProfile(data: UpdateProfileRequest): Promise<User> {
    const response = await apiClient.put<ApiResponse<User>>(
      API_CONFIG.ENDPOINTS.USER.UPDATE_PROFILE,
      data
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to update profile');
    }

    return response.data.data;
  }

  /**
   * Upload profile image
   */
  static async uploadImage(file: File): Promise<{ imageUrl: string }> {
    const formData = new FormData();
    formData.append('image', file);

    const response = await apiClient.post<ApiResponse<{ imageUrl: string }>>(
      API_CONFIG.ENDPOINTS.USER.UPLOAD_IMAGE,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to upload image');
    }

    return response.data.data;
  }

  /**
   * Delete user account
   */
  static async deleteAccount(): Promise<{ message: string }> {
    const response = await apiClient.delete<ApiResponse<{ message: string }>>(
      API_CONFIG.ENDPOINTS.ACCOUNT.DELETE
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to delete account');
    }

    return response.data.data;
  }
}


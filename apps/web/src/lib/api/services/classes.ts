import apiClient from '../client';
import { API_CONFIG } from '../config';
import type {
  ClassType,
  ClassListParams,
  BookClassRequest,
  BookClassResponse,
  ApiResponse,
  PaginatedResponse,
} from '../types';

export class ClassesService {
  /**
   * Get list of classes with optional filters
   */
  static async getClasses(params?: ClassListParams): Promise<PaginatedResponse<ClassType> | ClassType[]> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<ClassType> | ClassType[]>>(
      API_CONFIG.ENDPOINTS.CLASSES.LIST,
      { params }
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to fetch classes');
    }

    return response.data.data;
  }

  /**
   * Get a single class by ID
   */
  static async getClass(id: string): Promise<ClassType> {
    const response = await apiClient.get<ApiResponse<ClassType>>(
      API_CONFIG.ENDPOINTS.CLASSES.DETAIL(id)
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to fetch class details');
    }

    return response.data.data;
  }

  /**
   * Book a class
   */
  static async bookClass(data: BookClassRequest): Promise<BookClassResponse> {
    const response = await apiClient.post<ApiResponse<BookClassResponse>>(
      API_CONFIG.ENDPOINTS.CLASSES.BOOK(data.classId),
      data
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to book class');
    }

    return response.data.data;
  }

  /**
   * Cancel a class booking
   */
  static async cancelBooking(classId: string): Promise<{ message: string }> {
    const response = await apiClient.post<ApiResponse<{ message: string }>>(
      API_CONFIG.ENDPOINTS.CLASSES.CANCEL(classId)
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to cancel booking');
    }

    return response.data.data;
  }

  /**
   * Join waitlist for a class
   */
  static async joinWaitlist(classId: string): Promise<{ message: string; position: number }> {
    const response = await apiClient.post<ApiResponse<{ message: string; position: number }>>(
      API_CONFIG.ENDPOINTS.CLASSES.WAITLIST(classId)
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to join waitlist');
    }

    return response.data.data;
  }
}


import apiClient, { parseApiError } from '../client';
import { API_CONFIG } from '../config';
import {
  ClassType,
  ClassListParams,
  Booking,
  BookClassRequest,
  BookClassResponse,
  PaginatedResponse,
} from '../types';

export const ClassesService = {
  /**
   * Get list of classes with filters
   */
  async getClasses(params?: ClassListParams): Promise<PaginatedResponse<ClassType>> {
    try {
      const response = await apiClient.get<PaginatedResponse<ClassType>>(
        API_CONFIG.ENDPOINTS.CLASSES.LIST,
        { params }
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Get class details by ID
   */
  async getClassById(id: string): Promise<ClassType> {
    try {
      const response = await apiClient.get<ClassType>(
        API_CONFIG.ENDPOINTS.CLASSES.DETAIL(id)
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Book a class
   */
  async bookClass(classId: string): Promise<BookClassResponse> {
    try {
      const response = await apiClient.post<BookClassResponse>(
        API_CONFIG.ENDPOINTS.CLASSES.BOOK(classId)
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Cancel a booking
   */
  async cancelBooking(classId: string): Promise<void> {
    try {
      await apiClient.post(API_CONFIG.ENDPOINTS.CLASSES.CANCEL(classId));
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Join waitlist for a full class
   */
  async joinWaitlist(classId: string): Promise<{ position: number }> {
    try {
      const response = await apiClient.post<{ position: number }>(
        API_CONFIG.ENDPOINTS.CLASSES.WAITLIST(classId)
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Leave waitlist
   */
  async leaveWaitlist(classId: string): Promise<void> {
    try {
      await apiClient.delete(API_CONFIG.ENDPOINTS.CLASSES.WAITLIST(classId));
    } catch (error) {
      throw parseApiError(error);
    }
  },
};

export default ClassesService;


import apiClient from '../client';
import { API_CONFIG } from '../config';
import type {
  Booking,
  BookClassRequest,
  BookClassResponse,
  ApiResponse,
  PaginatedResponse,
} from '../types';

export class BookingsService {
  /**
   * Get list of bookings
   */
  static async getBookings(params?: {
    status?: 'upcoming' | 'past' | 'all';
    page?: number;
    pageSize?: number;
  }): Promise<PaginatedResponse<Booking> | Booking[]> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Booking> | Booking[]>>(
      API_CONFIG.ENDPOINTS.BOOKINGS.LIST,
      { params }
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to fetch bookings');
    }

    return response.data.data;
  }

  /**
   * Get upcoming bookings
   */
  static async getUpcomingBookings(): Promise<Booking[]> {
    const response = await apiClient.get<ApiResponse<Booking[]>>(
      API_CONFIG.ENDPOINTS.BOOKINGS.UPCOMING
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to fetch upcoming bookings');
    }

    return response.data.data;
  }

  /**
   * Get past bookings
   */
  static async getPastBookings(): Promise<Booking[]> {
    const response = await apiClient.get<ApiResponse<Booking[]>>(
      API_CONFIG.ENDPOINTS.BOOKINGS.PAST
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to fetch past bookings');
    }

    return response.data.data;
  }

  /**
   * Get a single booking by ID
   */
  static async getBooking(id: string): Promise<Booking> {
    const response = await apiClient.get<ApiResponse<Booking>>(
      API_CONFIG.ENDPOINTS.BOOKINGS.DETAIL(id)
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to fetch booking');
    }

    return response.data.data;
  }

  /**
   * Cancel a booking
   */
  static async cancelBooking(id: string): Promise<{ message: string }> {
    const response = await apiClient.post<ApiResponse<{ message: string }>>(
      API_CONFIG.ENDPOINTS.BOOKINGS.CANCEL(id)
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to cancel booking');
    }

    return response.data.data;
  }
}


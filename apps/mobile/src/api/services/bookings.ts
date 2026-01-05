import apiClient, { parseApiError } from '../client';
import { API_CONFIG } from '../config';
import { Booking, PaginatedResponse, ClassType } from '../types';

export const BookingsService = {
  /**
   * Get all bookings for current user
   */
  async getBookings(): Promise<PaginatedResponse<Booking>> {
    try {
      const response = await apiClient.get<PaginatedResponse<Booking>>(
        API_CONFIG.ENDPOINTS.BOOKINGS.LIST
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Get upcoming bookings
   */
  async getUpcomingBookings(): Promise<Booking[]> {
    try {
      const response = await apiClient.get<Booking[]>(
        API_CONFIG.ENDPOINTS.BOOKINGS.UPCOMING
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Get past bookings
   */
  async getPastBookings(): Promise<Booking[]> {
    try {
      const response = await apiClient.get<Booking[]>(
        API_CONFIG.ENDPOINTS.BOOKINGS.PAST
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Get booking details
   */
  async getBookingById(id: string): Promise<Booking> {
    try {
      const response = await apiClient.get<Booking>(
        API_CONFIG.ENDPOINTS.BOOKINGS.DETAIL(id)
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Cancel a booking
   */
  async cancelBooking(id: string): Promise<void> {
    try {
      await apiClient.post(API_CONFIG.ENDPOINTS.BOOKINGS.CANCEL(id));
    } catch (error) {
      throw parseApiError(error);
    }
  },
};

export default BookingsService;


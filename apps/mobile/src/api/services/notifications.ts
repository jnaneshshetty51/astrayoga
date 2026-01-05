import apiClient, { parseApiError } from '../client';
import { API_CONFIG } from '../config';
import { Notification } from '../types';

export const NotificationsService = {
  /**
   * Get all notifications
   */
  async getNotifications(): Promise<Notification[]> {
    try {
      const response = await apiClient.get<Notification[]>(
        API_CONFIG.ENDPOINTS.NOTIFICATIONS.LIST
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Mark notification as read
   */
  async markAsRead(id: string): Promise<void> {
    try {
      await apiClient.post(API_CONFIG.ENDPOINTS.NOTIFICATIONS.MARK_READ(id));
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Mark all notifications as read
   */
  async markAllAsRead(): Promise<void> {
    try {
      await apiClient.post(API_CONFIG.ENDPOINTS.NOTIFICATIONS.MARK_ALL_READ);
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Delete a notification
   */
  async deleteNotification(id: string): Promise<void> {
    try {
      await apiClient.delete(API_CONFIG.ENDPOINTS.NOTIFICATIONS.DELETE(id));
    } catch (error) {
      throw parseApiError(error);
    }
  },
};

export default NotificationsService;


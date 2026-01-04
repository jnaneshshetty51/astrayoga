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

// ============= MOCK IMPLEMENTATION =============

let MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    userId: '1',
    type: 'reminder',
    title: 'Class in 1 hour',
    message: 'Morning Vinyasa with Priya M. starts at 7:00 AM',
    data: { classId: '1' },
    read: false,
    createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
  },
  {
    id: 'n2',
    userId: '1',
    type: 'promotion',
    title: 'New Year Special! 🎉',
    message: 'Get 20% off on annual memberships. Valid till Jan 15.',
    read: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'n3',
    userId: '1',
    type: 'payment',
    title: 'Payment Successful',
    message: 'Your membership for January has been renewed.',
    data: { paymentId: 'p1' },
    read: true,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'n4',
    userId: '1',
    type: 'alert',
    title: 'Membership Expiring Soon',
    message: 'Your membership expires in 7 days. Renew now to avoid interruption.',
    read: true,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'n5',
    userId: '1',
    type: 'booking',
    title: 'Booking Confirmed',
    message: 'You are booked for Hatha Basics on Jan 5 at 10:00 AM.',
    data: { bookingId: 'b2', classId: '2' },
    read: true,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'n6',
    userId: '1',
    type: 'waitlist',
    title: 'Spot Available!',
    message: 'A spot opened up for Power Flow on Jan 4. Book now!',
    data: { classId: '3' },
    read: true,
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const MockNotificationsService = {
  async getNotifications(): Promise<Notification[]> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [...MOCK_NOTIFICATIONS];
  },

  async markAsRead(id: string): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    MOCK_NOTIFICATIONS = MOCK_NOTIFICATIONS.map((n) =>
      n.id === id ? { ...n, read: true } : n
    );
  },

  async markAllAsRead(): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    MOCK_NOTIFICATIONS = MOCK_NOTIFICATIONS.map((n) => ({ ...n, read: true }));
  },

  async deleteNotification(id: string): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    MOCK_NOTIFICATIONS = MOCK_NOTIFICATIONS.filter((n) => n.id !== id);
  },
};

const USE_MOCK_API = true;
export default USE_MOCK_API ? MockNotificationsService : NotificationsService;


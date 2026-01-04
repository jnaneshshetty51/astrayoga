import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient from '../../api/client';
import { API_CONFIG } from '../../api/config';

// Storage key for push token
const PUSH_TOKEN_KEY = 'push_token';

// Configure notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

// Notification types for deep linking
export type NotificationData = {
  type: 'class_reminder' | 'booking_confirmed' | 'booking_cancelled' | 'waitlist_available' | 
        'payment_success' | 'payment_failed' | 'membership_expiring' | 'promotion' | 'general';
  classId?: string;
  bookingId?: string;
  paymentId?: string;
  screen?: string;
  params?: Record<string, unknown>;
  // Rich notification fields
  imageUrl?: string;
  instructorName?: string;
  location?: string;
};

export interface PushNotification {
  title: string;
  body: string;
  data?: NotificationData;
}

class NotificationService {
  private expoPushToken: string | null = null;
  private notificationListener: Notifications.Subscription | null = null;
  private responseListener: Notifications.Subscription | null = null;
  private onNotificationReceived: ((notification: Notifications.Notification) => void) | null = null;
  private onNotificationResponse: ((response: Notifications.NotificationResponse) => void) | null = null;

  /**
   * Initialize notification service
   * Call this in App.tsx on mount
   */
  async initialize(): Promise<string | null> {
    // Check if physical device (push notifications don't work on simulators)
    if (!Device.isDevice) {
      console.log('Push notifications require a physical device');
      return null;
    }

    try {
      // Get permission status
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      // Request permission if not granted
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== 'granted') {
        console.log('Push notification permission not granted');
        return null;
      }

      // Setup notification categories with action buttons
      await this.setupNotificationCategories();

      // Get Expo push token
      const token = await this.getExpoPushToken();
      
      if (token) {
        this.expoPushToken = token;
        await this.savePushToken(token);
        
        // Register token with backend
        await this.registerTokenWithBackend(token);
      }

      // Setup Android notification channel
      if (Platform.OS === 'android') {
        await this.setupAndroidChannel();
      }

      return token;
    } catch (error) {
      console.error('Error initializing notifications:', error);
      return null;
    }
  }

  /**
   * Setup notification categories with action buttons
   */
  private async setupNotificationCategories(): Promise<void> {
    // Class reminder category with action buttons
    await Notifications.setNotificationCategoryAsync('class_reminder', [
      {
        identifier: 'view_details',
        buttonTitle: 'View Details',
        options: {
          opensAppToForeground: true,
        },
      },
      {
        identifier: 'snooze',
        buttonTitle: 'Remind me in 15 min',
        options: {
          opensAppToForeground: false,
        },
      },
    ]);

    // Booking confirmed category
    await Notifications.setNotificationCategoryAsync('booking_confirmed', [
      {
        identifier: 'view_booking',
        buttonTitle: 'View Booking',
        options: {
          opensAppToForeground: true,
        },
      },
      {
        identifier: 'add_to_calendar',
        buttonTitle: 'Add to Calendar',
        options: {
          opensAppToForeground: false,
        },
      },
    ]);

    // Waitlist available category
    await Notifications.setNotificationCategoryAsync('waitlist_available', [
      {
        identifier: 'quick_book',
        buttonTitle: 'Quick Book',
        options: {
          opensAppToForeground: true,
        },
      },
      {
        identifier: 'view_class',
        buttonTitle: 'View Class',
        options: {
          opensAppToForeground: true,
        },
      },
    ]);
  }

  /**
   * Get Expo push token
   */
  private async getExpoPushToken(): Promise<string | null> {
    try {
      // Get project ID from app config
      const projectId = Constants.expoConfig?.extra?.eas?.projectId ?? 
                       Constants.easConfig?.projectId;

      if (!projectId) {
        console.warn('Project ID not found. Push notifications may not work.');
      }

      const tokenData = await Notifications.getExpoPushTokenAsync({
        projectId,
      });

      return tokenData.data;
    } catch (error) {
      console.error('Error getting push token:', error);
      return null;
    }
  }

  /**
   * Setup Android notification channel
   */
  private async setupAndroidChannel(): Promise<void> {
    // Default channel for general notifications
    await Notifications.setNotificationChannelAsync('default', {
      name: 'Default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#7C9A73', // Sage green
      sound: 'default',
    });

    // Channel for class reminders
    await Notifications.setNotificationChannelAsync('class_reminders', {
      name: 'Class Reminders',
      description: 'Notifications about upcoming classes',
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#7C9A73',
      sound: 'default',
    });

    // Channel for booking updates
    await Notifications.setNotificationChannelAsync('bookings', {
      name: 'Booking Updates',
      description: 'Notifications about your bookings',
      importance: Notifications.AndroidImportance.HIGH,
      sound: 'default',
    });

    // Channel for payments
    await Notifications.setNotificationChannelAsync('payments', {
      name: 'Payments',
      description: 'Payment confirmations and receipts',
      importance: Notifications.AndroidImportance.DEFAULT,
      sound: 'default',
    });

    // Channel for promotions (lower priority)
    await Notifications.setNotificationChannelAsync('promotions', {
      name: 'Promotions & Offers',
      description: 'Special offers and promotions',
      importance: Notifications.AndroidImportance.LOW,
    });
  }

  /**
   * Save push token locally
   */
  private async savePushToken(token: string): Promise<void> {
    try {
      await AsyncStorage.setItem(PUSH_TOKEN_KEY, token);
    } catch (error) {
      console.error('Error saving push token:', error);
    }
  }

  /**
   * Get saved push token
   */
  async getSavedPushToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(PUSH_TOKEN_KEY);
    } catch {
      return null;
    }
  }

  /**
   * Register push token with backend
   */
  private async registerTokenWithBackend(token: string): Promise<void> {
    try {
      await apiClient.post('/user/push-token', {
        token,
        platform: Platform.OS,
        deviceId: Device.deviceName || 'unknown',
      });
      console.log('Push token registered with backend');
    } catch (error) {
      // Don't throw - this is not critical for local functionality
      console.log('Could not register push token with backend (expected during development)');
    }
  }

  /**
   * Setup notification listeners
   * Call this in your root component
   */
  setupListeners(
    onReceived?: (notification: Notifications.Notification) => void,
    onResponse?: (response: Notifications.NotificationResponse) => void
  ): () => void {
    this.onNotificationReceived = onReceived ?? null;
    this.onNotificationResponse = onResponse ?? null;

    // Listener for notifications received while app is foregrounded
    this.notificationListener = Notifications.addNotificationReceivedListener(
      (notification) => {
        console.log('Notification received:', notification);
        this.onNotificationReceived?.(notification);
      }
    );

    // Listener for when user taps on notification
    this.responseListener = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        console.log('Notification response:', response);
        this.onNotificationResponse?.(response);
      }
    );

    // Return cleanup function
    return () => {
      if (this.notificationListener) {
        Notifications.removeNotificationSubscription(this.notificationListener);
      }
      if (this.responseListener) {
        Notifications.removeNotificationSubscription(this.responseListener);
      }
    };
  }

  /**
   * Get the notification that launched the app (if any)
   */
  async getInitialNotification(): Promise<Notifications.NotificationResponse | null> {
    return await Notifications.getLastNotificationResponseAsync();
  }

  /**
   * Schedule a local notification with rich content
   */
  async scheduleLocalNotification(
    notification: PushNotification & {
      imageUrl?: string;
      categoryIdentifier?: string;
      threadIdentifier?: string; // For grouping
      subtitle?: string;
    },
    trigger?: Notifications.NotificationTriggerInput
  ): Promise<string> {
    const content: Notifications.NotificationContentInput = {
      title: notification.title,
      body: notification.body,
      data: notification.data as Record<string, unknown>,
      sound: 'default',
      subtitle: notification.subtitle,
      categoryIdentifier: notification.categoryIdentifier,
      threadIdentifier: notification.threadIdentifier, // Groups notifications by thread
    };

    // Add image attachment for rich notifications
    if (notification.imageUrl) {
      content.attachments = [
        {
          identifier: 'notification-image',
          url: notification.imageUrl,
        },
      ];
    }

    const identifier = await Notifications.scheduleNotificationAsync({
      content,
      trigger: trigger ?? null, // null = immediate
    });

    return identifier;
  }

  /**
   * Schedule a class reminder notification with rich content and actions
   */
  async scheduleClassReminder(
    classId: string,
    className: string,
    classTime: Date,
    minutesBefore: number = 60,
    options?: {
      imageUrl?: string;
      instructorName?: string;
      location?: string;
    }
  ): Promise<string | null> {
    const reminderTime = new Date(classTime.getTime() - minutesBefore * 60 * 1000);
    
    // Don't schedule if reminder time is in the past
    if (reminderTime <= new Date()) {
      return null;
    }

    // Build rich notification content
    const content: Notifications.NotificationContentInput = {
      title: 'Class Starting Soon! 🧘',
      body: `${className} starts in ${minutesBefore} minutes`,
      data: {
        type: 'class_reminder',
        classId,
        ...options,
      } as NotificationData,
      sound: 'default',
      categoryIdentifier: 'class_reminder',
    };

    // Add image if provided (rich notification)
    if (options?.imageUrl) {
      content.attachments = [
        {
          identifier: 'class-image',
          url: options.imageUrl,
        },
      ];
    }

    const identifier = await Notifications.scheduleNotificationAsync({
      content,
      trigger: {
        date: reminderTime,
        channelId: Platform.OS === 'android' ? 'class_reminders' : undefined,
      },
    });

    // Save the notification ID for cancellation
    await this.saveScheduledNotification(classId, identifier);
    
    return identifier;
  }

  /**
   * Cancel a scheduled notification
   */
  async cancelScheduledNotification(identifier: string): Promise<void> {
    await Notifications.cancelScheduledNotificationAsync(identifier);
  }

  /**
   * Cancel class reminder notification
   */
  async cancelClassReminder(classId: string): Promise<void> {
    const identifier = await this.getScheduledNotificationId(classId);
    if (identifier) {
      await this.cancelScheduledNotification(identifier);
      await this.removeScheduledNotification(classId);
    }
  }

  /**
   * Cancel all scheduled notifications
   */
  async cancelAllScheduledNotifications(): Promise<void> {
    await Notifications.cancelAllScheduledNotificationsAsync();
    await AsyncStorage.removeItem('scheduled_notifications');
  }

  /**
   * Get all scheduled notifications
   */
  async getAllScheduledNotifications(): Promise<Notifications.NotificationRequest[]> {
    return await Notifications.getAllScheduledNotificationsAsync();
  }

  /**
   * Save scheduled notification ID for later cancellation
   */
  private async saveScheduledNotification(key: string, identifier: string): Promise<void> {
    try {
      const existing = await AsyncStorage.getItem('scheduled_notifications');
      const notifications = existing ? JSON.parse(existing) : {};
      notifications[key] = identifier;
      await AsyncStorage.setItem('scheduled_notifications', JSON.stringify(notifications));
    } catch (error) {
      console.error('Error saving scheduled notification:', error);
    }
  }

  /**
   * Get scheduled notification ID by key
   */
  private async getScheduledNotificationId(key: string): Promise<string | null> {
    try {
      const existing = await AsyncStorage.getItem('scheduled_notifications');
      if (!existing) return null;
      const notifications = JSON.parse(existing);
      return notifications[key] || null;
    } catch {
      return null;
    }
  }

  /**
   * Remove scheduled notification from storage
   */
  private async removeScheduledNotification(key: string): Promise<void> {
    try {
      const existing = await AsyncStorage.getItem('scheduled_notifications');
      if (!existing) return;
      const notifications = JSON.parse(existing);
      delete notifications[key];
      await AsyncStorage.setItem('scheduled_notifications', JSON.stringify(notifications));
    } catch (error) {
      console.error('Error removing scheduled notification:', error);
    }
  }

  /**
   * Get badge count
   */
  async getBadgeCount(): Promise<number> {
    return await Notifications.getBadgeCountAsync();
  }

  /**
   * Set badge count
   */
  async setBadgeCount(count: number): Promise<void> {
    await Notifications.setBadgeCountAsync(count);
  }

  /**
   * Clear badge
   */
  async clearBadge(): Promise<void> {
    await Notifications.setBadgeCountAsync(0);
  }

  /**
   * Dismiss all notifications from notification center
   */
  async dismissAllNotifications(): Promise<void> {
    await Notifications.dismissAllNotificationsAsync();
  }

  /**
   * Check if notifications are enabled
   */
  async areNotificationsEnabled(): Promise<boolean> {
    const { status } = await Notifications.getPermissionsAsync();
    return status === 'granted';
  }

  /**
   * Open device notification settings
   */
  openNotificationSettings(): void {
    // This requires linking - for now just log
    console.log('Open notification settings');
  }

  /**
   * Get the current push token
   */
  getPushToken(): string | null {
    return this.expoPushToken;
  }
}

// Export singleton instance
export const notificationService = new NotificationService();
export default notificationService;


import { useEffect, useRef, useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import * as Notifications from 'expo-notifications';
import notificationService, { NotificationData } from './NotificationService';

/**
 * Hook to handle push notifications and deep linking
 * Use this in your root navigator/component
 */
export function useNotificationHandler() {
  const navigation = useNavigation();
  const isNavigationReady = useRef(false);
  const pendingNavigation = useRef<NotificationData | null>(null);

  /**
   * Handle navigation from notification data
   */
  const handleNotificationNavigation = useCallback((data: NotificationData) => {
    if (!isNavigationReady.current) {
      // Store for later navigation
      pendingNavigation.current = data;
      return;
    }

    switch (data.type) {
      case 'class_reminder':
      case 'waitlist_available':
        if (data.classId) {
          navigation.navigate('ClassDetail' as never, { classId: data.classId } as never);
        }
        break;

      case 'booking_confirmed':
      case 'booking_cancelled':
        if (data.bookingId && data.classId) {
          navigation.navigate('BookingConfirmation' as never, {
            classId: data.classId,
            bookingId: data.bookingId,
          } as never);
        } else {
          // Navigate to schedule screen
          navigation.navigate('ClientMain' as never, { screen: 'Schedule' } as never);
        }
        break;

      case 'payment_success':
      case 'payment_failed':
        navigation.navigate('PaymentHistory' as never);
        break;

      case 'membership_expiring':
        navigation.navigate('MembershipRenewal' as never);
        break;

      case 'promotion':
      case 'general':
      default:
        // Navigate to notifications screen
        navigation.navigate('Notifications' as never);
        break;
    }
  }, [navigation]);

  /**
   * Handle notification response (user tapped notification)
   */
  const handleNotificationResponse = useCallback((
    response: Notifications.NotificationResponse
  ) => {
    const data = response.notification.request.content.data as NotificationData;
    if (data) {
      handleNotificationNavigation(data);
    }
  }, [handleNotificationNavigation]);

  /**
   * Handle notification received while app is in foreground
   */
  const handleNotificationReceived = useCallback((
    notification: Notifications.Notification
  ) => {
    // You can show an in-app notification banner here
    // For now, the default handler will show the notification
    console.log('Notification received in foreground:', notification.request.content.title);
  }, []);

  // Setup notification listeners
  useEffect(() => {
    const cleanup = notificationService.setupListeners(
      handleNotificationReceived,
      handleNotificationResponse
    );

    // Check for notification that launched the app
    const checkInitialNotification = async () => {
      const response = await notificationService.getInitialNotification();
      if (response) {
        const data = response.notification.request.content.data as NotificationData;
        if (data) {
          pendingNavigation.current = data;
        }
      }
    };

    checkInitialNotification();

    return cleanup;
  }, [handleNotificationReceived, handleNotificationResponse]);

  // Mark navigation as ready and process pending navigation
  const onNavigationReady = useCallback(() => {
    isNavigationReady.current = true;
    
    // Process any pending navigation
    if (pendingNavigation.current) {
      handleNotificationNavigation(pendingNavigation.current);
      pendingNavigation.current = null;
    }
  }, [handleNotificationNavigation]);

  return {
    onNavigationReady,
  };
}

export default useNotificationHandler;


import React, { useEffect, useCallback, useState, useRef } from 'react';
import { View, ActivityIndicator, StyleSheet, AppState, AppStateStatus } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, NavigationContainerRef } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import * as SplashScreen from 'expo-splash-screen';
import * as Notifications from 'expo-notifications';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';

import { AuthProvider, useAuth } from './src/contexts/AuthContext';
import { NotificationProvider, useNotificationContext } from './src/contexts/NotificationContext';
import { NetworkProvider } from './src/contexts/NetworkContext';
import { OrganizationProvider } from './src/contexts/OrganizationContext';
import { LocationProvider } from './src/contexts/LocationContext';
import { AnalyticsProvider } from './src/contexts/AnalyticsContext';
import { RootNavigator } from './src/navigation';
import { linking } from './src/navigation/linking';
import { colors } from './src/theme';
import notificationService, { NotificationData } from './src/services/notifications/NotificationService';
import { OfflineIndicator } from './src/components/OfflineIndicator';
import { useOfflineSync } from './src/hooks';
import { ErrorBoundary } from './src/utils/errorBoundary';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

// Create a client with offline support
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error: any) => {
        // Don't retry if offline or request was queued
        if (error?.code === 'NETWORK_OFFLINE' || error?.queued) {
          return false;
        }
        return failureCount < 2;
      },
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 30, // 30 minutes
      refetchOnWindowFocus: false,
      // Use cached data when offline
      networkMode: 'offlineFirst',
    },
    mutations: {
      retry: (failureCount, error: any) => {
        // Don't retry if offline (request is queued)
        if (error?.code === 'NETWORK_OFFLINE' || error?.queued) {
          return false;
        }
        return failureCount < 1;
      },
    },
  },
});

function AppContent() {
  const { user, isLoading } = useAuth();
  const isLocationManager = user?.role?.toUpperCase() === 'LOCATION_MANAGER';
  const isOrgAdmin = user?.role?.toUpperCase() === 'ORG_ADMIN';
  const { clearBadge } = useNotificationContext();
  const navigationRef = useRef<NavigationContainerRef<any>>(null);
  const appState = useRef(AppState.currentState);

  // Enable offline sync
  useOfflineSync();

  // Handle app state changes (for badge clearing)
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState: AppStateStatus) => {
      if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
        // App has come to foreground - clear badge
        clearBadge();
      }
      appState.current = nextAppState;
    });

    return () => {
      subscription.remove();
    };
  }, [clearBadge]);

  // Setup notification response handler
  useEffect(() => {
    const handleNotificationResponse = async (response: Notifications.NotificationResponse) => {
      const data = response.notification.request.content.data as NotificationData;
      const actionIdentifier = response.actionIdentifier;

      // Handle action button taps
      if (actionIdentifier && navigationRef.current) {
        await handleNotificationAction(actionIdentifier, data, navigationRef.current);
      } else if (data && navigationRef.current) {
        // Default navigation for notification tap
        navigateFromNotification(data, navigationRef.current);
      }
    };

    // Setup listeners
    const cleanup = notificationService.setupListeners(
      (notification) => {
        console.log('Notification received:', notification.request.content.title);
      },
      handleNotificationResponse
    );

    // Check for initial notification (app opened from notification)
    const checkInitialNotification = async () => {
      const response = await notificationService.getInitialNotification();
      if (response && navigationRef.current) {
        const data = response.notification.request.content.data as NotificationData;
        if (data) {
          // Small delay to ensure navigation is ready
          setTimeout(() => {
            navigateFromNotification(data, navigationRef.current!);
          }, 500);
        }
      }
    };

    checkInitialNotification();

    return cleanup;
  }, []);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.sage[500]} />
      </View>
    );
  }

  const content = (
    <NavigationContainer ref={navigationRef} linking={linking}>
      <StatusBar style="dark" backgroundColor={colors.background.primary} />
      <OfflineIndicator />
      <RootNavigator />
    </NavigationContainer>
  );

  // Wrap with role-specific contexts
  if (isLocationManager && user?.locationId) {
    return (
      <LocationProvider locationId={user.locationId}>
        {content}
      </LocationProvider>
    );
  }

  if (isOrgAdmin && user?.organizationId) {
    return (
      <OrganizationProvider>
        {content}
      </OrganizationProvider>
    );
  }

  return content;
}

/**
 * Handle notification action button taps
 */
async function handleNotificationAction(
  actionIdentifier: string,
  data: NotificationData,
  navigation: NavigationContainerRef<any>
) {
  switch (actionIdentifier) {
    case 'view_details':
    case 'view_class':
      if (data.classId) {
        navigation.navigate('ClassDetail', { classId: data.classId });
      }
      break;

    case 'quick_book':
      if (data.classId) {
        // Navigate to class detail first, user can book from there
        navigation.navigate('ClassDetail', { classId: data.classId });
      }
      break;

    case 'view_booking':
    case 'view_class_reminder':
      if (data.bookingId && data.classId) {
        navigation.navigate('BookingConfirmation', {
          classId: data.classId,
          bookingId: data.bookingId,
        });
      } else if (data.classId) {
        navigation.navigate('ClassDetail', { classId: data.classId });
      }
      break;

    case 'add_to_calendar':
      // This would trigger calendar integration
      // For now, just navigate to booking confirmation
      if (data.bookingId && data.classId) {
        navigation.navigate('BookingConfirmation', {
          classId: data.classId,
          bookingId: data.bookingId,
        });
      }
      break;

    case 'snooze':
      // Reschedule reminder for 15 minutes later
      if (data.classId) {
        // This would reschedule the reminder
        // Implementation depends on your notification scheduling logic
        console.log('Snoozing reminder for class:', data.classId);
      }
      break;

    default:
      // Default navigation
      navigateFromNotification(data, navigation);
      break;
  }
}

/**
 * Navigate to appropriate screen based on notification data
 */
function navigateFromNotification(
  data: NotificationData,
  navigation: NavigationContainerRef<any>
) {
  switch (data.type) {
    case 'class_reminder':
    case 'waitlist_available':
      if (data.classId) {
        navigation.navigate('ClassDetail', { classId: data.classId });
      }
      break;

    case 'booking_confirmed':
    case 'booking_cancelled':
      if (data.bookingId && data.classId) {
        navigation.navigate('BookingConfirmation', {
          classId: data.classId,
          bookingId: data.bookingId,
        });
      } else {
        navigation.navigate('ClientMain', { screen: 'Schedule' });
      }
      break;

    case 'payment_success':
    case 'payment_failed':
      navigation.navigate('PaymentHistory');
      break;

    case 'membership_expiring':
      navigation.navigate('MembershipRenewal');
      break;

    case 'promotion':
    case 'general':
    default:
      navigation.navigate('Notifications');
      break;
  }
}

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false);

  const [fontsLoaded] = useFonts({
    'Inter-Regular': Inter_400Regular,
    'Inter-Medium': Inter_500Medium,
    'Inter-SemiBold': Inter_600SemiBold,
    'Inter-Bold': Inter_700Bold,
  });

  useEffect(() => {
    async function prepare() {
      try {
        // Pre-load any other resources here
      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
      }
    }

    prepare();
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (appIsReady && fontsLoaded) {
      await SplashScreen.hideAsync();
    }
  }, [appIsReady, fontsLoaded]);

  if (!appIsReady || !fontsLoaded) {
    return null;
  }

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <SafeAreaProvider onLayout={onLayoutRootView}>
          <NetworkProvider>
            <NotificationProvider>
              <AnalyticsProvider>
                <AuthProvider>
                  <AppContent />
                </AuthProvider>
              </AnalyticsProvider>
            </NotificationProvider>
          </NetworkProvider>
        </SafeAreaProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background.primary,
  },
});

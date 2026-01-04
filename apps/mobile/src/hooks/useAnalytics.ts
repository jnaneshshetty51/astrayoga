import { useEffect, useRef } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Analytics, ScreenViewProperties } from '../services/analytics';
import { useAuth } from '../contexts/AuthContext';

/**
 * Hook to track screen views automatically
 */
export function useScreenTracking(screenName: string, screenClass?: string) {
  const navigation = useNavigation();
  const previousScreenRef = useRef<string | null>(null);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      Analytics.trackScreenView({
        screenName,
        screenClass,
        previousScreen: previousScreenRef.current || undefined,
      });
      previousScreenRef.current = screenName;
    });

    return unsubscribe;
  }, [navigation, screenName, screenClass]);
}

/**
 * Hook to get analytics tracking functions with user context
 */
export function useAnalytics() {
  const { user } = useAuth();

  const track = (type: string, name: string, properties?: Record<string, any>) => {
    Analytics.track({
      type: type as any,
      name,
      properties,
      userId: user?.id,
    });
  };

  const trackError = (error: Error | string, properties?: Record<string, any>) => {
    const errorMessage = typeof error === 'string' ? error : error.message;
    const errorStack = typeof error === 'string' ? undefined : error.stack;

    Analytics.trackError({
      errorMessage,
      errorStack,
      userId: user?.id,
      ...properties,
    });
  };

  const trackScreenView = (properties: Omit<ScreenViewProperties, 'userId'>) => {
    Analytics.trackScreenView(properties);
  };

  const trackBooking = (
    action: 'created' | 'cancelled',
    properties: {
      bookingId: string;
      classId: string;
      className?: string;
    }
  ) => {
    Analytics.trackBooking(action, {
      ...properties,
      userId: user?.id,
    });
  };

  const trackPayment = (
    action: 'initiated' | 'completed' | 'failed',
    properties: {
      paymentId: string;
      amount: number;
      currency?: string;
      type: 'membership' | 'class' | 'dropin';
      paymentMethod?: string;
    }
  ) => {
    Analytics.trackPayment(action, {
      ...properties,
      userId: user?.id,
    });
  };

  const trackMembershipRenewal = (properties: {
    membershipId: string;
    planId: string;
    amount: number;
  }) => {
    Analytics.trackMembershipRenewal({
      ...properties,
      userId: user?.id,
    });
  };

  const trackFeedback = (properties: {
    classId: string;
    rating: number;
    wouldRecommend: boolean;
  }) => {
    Analytics.trackFeedback({
      ...properties,
      userId: user?.id,
    });
  };

  return {
    track,
    trackError,
    trackScreenView,
    trackBooking,
    trackPayment,
    trackMembershipRenewal,
    trackFeedback,
  };
}

/**
 * Hook to set user ID when user logs in
 */
export function useAnalyticsUserSetup() {
  const { user } = useAuth();

  useEffect(() => {
    if (user?.id) {
      Analytics.setUserId(user.id);
      Analytics.setUserProperties(user.id, {
        name: user.name,
        email: user.email,
        role: user.role,
      });
    } else {
      Analytics.setUserId(null);
    }
  }, [user]);
}


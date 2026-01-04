import { Platform } from 'react-native';
import { useAuth } from '../contexts/AuthContext';

// Analytics Event Types
export type AnalyticsEventType =
  | 'screen_view'
  | 'booking_created'
  | 'booking_cancelled'
  | 'payment_initiated'
  | 'payment_completed'
  | 'payment_failed'
  | 'membership_renewed'
  | 'membership_expired'
  | 'class_viewed'
  | 'class_booked'
  | 'feedback_submitted'
  | 'profile_updated'
  | 'refund_requested'
  | 'refund_processed'
  | 'search_performed'
  | 'filter_applied'
  | 'notification_opened'
  | 'deep_link_opened'
  | 'error_occurred'
  | 'custom';

// Event Properties
export interface AnalyticsEvent {
  type: AnalyticsEventType;
  name: string;
  properties?: Record<string, any>;
  userId?: string;
  timestamp?: string;
}

// Screen View Properties
export interface ScreenViewProperties {
  screenName: string;
  screenClass?: string;
  previousScreen?: string;
}

// Error Properties
export interface ErrorProperties {
  errorMessage: string;
  errorStack?: string;
  errorCode?: string;
  screenName?: string;
  userId?: string;
}

// Analytics Service Interface
export interface IAnalyticsService {
  track(event: AnalyticsEvent): void;
  trackScreenView(properties: ScreenViewProperties): void;
  trackError(properties: ErrorProperties): void;
  setUserProperties(userId: string, properties: Record<string, any>): void;
  setUserId(userId: string | null): void;
  reset(): void;
}

// Console Analytics (Development)
class ConsoleAnalyticsService implements IAnalyticsService {
  private userId: string | null = null;

  track(event: AnalyticsEvent): void {
    if (__DEV__) {
      console.log('[Analytics]', {
        ...event,
        userId: event.userId || this.userId,
        timestamp: event.timestamp || new Date().toISOString(),
        platform: Platform.OS,
      });
    }
  }

  trackScreenView(properties: ScreenViewProperties): void {
    this.track({
      type: 'screen_view',
      name: `Screen: ${properties.screenName}`,
      properties: {
        screen_name: properties.screenName,
        screen_class: properties.screenClass,
        previous_screen: properties.previousScreen,
      },
    });
  }

  trackError(properties: ErrorProperties): void {
    this.track({
      type: 'error_occurred',
      name: 'Error Occurred',
      properties: {
        error_message: properties.errorMessage,
        error_stack: properties.errorStack,
        error_code: properties.errorCode,
        screen_name: properties.screenName,
      },
      userId: properties.userId,
    });

    // Log error to console for debugging
    console.error('[Analytics Error]', {
      message: properties.errorMessage,
      stack: properties.errorStack,
      code: properties.errorCode,
      screen: properties.screenName,
    });
  }

  setUserProperties(userId: string, properties: Record<string, any>): void {
    if (__DEV__) {
      console.log('[Analytics] User Properties:', { userId, properties });
    }
  }

  setUserId(userId: string | null): void {
    this.userId = userId;
    if (__DEV__) {
      console.log('[Analytics] User ID:', userId);
    }
  }

  reset(): void {
    this.userId = null;
    if (__DEV__) {
      console.log('[Analytics] Reset');
    }
  }
}

// API Analytics Service (Production - sends to backend)
class ApiAnalyticsService implements IAnalyticsService {
  private userId: string | null = null;
  private endpoint: string;
  private eventQueue: AnalyticsEvent[] = [];
  private flushInterval: NodeJS.Timeout | null = null;

  constructor(endpoint: string = '/api/analytics/events') {
    this.endpoint = endpoint;
    // Flush events every 10 seconds
    this.flushInterval = setInterval(() => this.flush(), 10000);
  }

  private async flush(): Promise<void> {
    if (this.eventQueue.length === 0) return;

    const events = [...this.eventQueue];
    this.eventQueue = [];

    try {
      // In production, send to backend API
      // await fetch(this.endpoint, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ events }),
      // });
      
      // For now, just log in development
      if (__DEV__) {
        console.log('[Analytics API] Flushing events:', events.length);
      }
    } catch (error) {
      console.error('[Analytics API] Failed to flush events:', error);
      // Re-queue events on failure
      this.eventQueue.unshift(...events);
    }
  }

  track(event: AnalyticsEvent): void {
    const eventWithDefaults: AnalyticsEvent = {
      ...event,
      userId: event.userId || this.userId || undefined,
      timestamp: event.timestamp || new Date().toISOString(),
    };

    // Add platform info
    eventWithDefaults.properties = {
      ...eventWithDefaults.properties,
      platform: Platform.OS,
      platformVersion: Platform.Version,
    };

    // Queue event for batch sending
    this.eventQueue.push(eventWithDefaults);

    // Also log in development
    if (__DEV__) {
      console.log('[Analytics]', eventWithDefaults);
    }

    // Flush immediately if queue is getting large
    if (this.eventQueue.length >= 20) {
      this.flush();
    }
  }

  trackScreenView(properties: ScreenViewProperties): void {
    this.track({
      type: 'screen_view',
      name: `Screen: ${properties.screenName}`,
      properties: {
        screen_name: properties.screenName,
        screen_class: properties.screenClass,
        previous_screen: properties.previousScreen,
      },
    });
  }

  trackError(properties: ErrorProperties): void {
    this.track({
      type: 'error_occurred',
      name: 'Error Occurred',
      properties: {
        error_message: properties.errorMessage,
        error_stack: properties.errorStack,
        error_code: properties.errorCode,
        screen_name: properties.screenName,
        severity: 'error',
      },
      userId: properties.userId || this.userId || undefined,
    });
  }

  setUserProperties(userId: string, properties: Record<string, any>): void {
    this.userId = userId;
    this.track({
      type: 'custom',
      name: 'User Properties Updated',
      properties,
      userId,
    });
  }

  setUserId(userId: string | null): void {
    this.userId = userId;
  }

  reset(): void {
    this.userId = null;
    this.eventQueue = [];
  }

  destroy(): void {
    if (this.flushInterval) {
      clearInterval(this.flushInterval);
    }
    this.flush();
  }
}

// Sentry Integration (Optional - for production error tracking)
class SentryAnalyticsService implements IAnalyticsService {
  private userId: string | null = null;

  constructor() {
    // Initialize Sentry here if available
    // import * as Sentry from '@sentry/react-native';
    // Sentry.init({ dsn: 'YOUR_SENTRY_DSN' });
  }

  track(event: AnalyticsEvent): void {
    // Send custom events to Sentry
    // if (Sentry) {
    //   Sentry.addBreadcrumb({
    //     message: event.name,
    //     category: 'analytics',
    //     data: event.properties,
    //     level: 'info',
    //   });
    // }
    
    if (__DEV__) {
      console.log('[Sentry Analytics]', event);
    }
  }

  trackScreenView(properties: ScreenViewProperties): void {
    this.track({
      type: 'screen_view',
      name: `Screen: ${properties.screenName}`,
      properties: {
        screen_name: properties.screenName,
        screen_class: properties.screenClass,
        previous_screen: properties.previousScreen,
      },
    });
  }

  trackError(properties: ErrorProperties): void {
    // Send errors to Sentry
    // if (Sentry) {
    //   Sentry.captureException(new Error(properties.errorMessage), {
    //     tags: {
    //       error_code: properties.errorCode,
    //       screen: properties.screenName,
    //     },
    //     extra: {
    //       stack: properties.errorStack,
    //       userId: properties.userId,
    //     },
    //   });
    // }
    
    console.error('[Sentry Error]', properties);
  }

  setUserProperties(userId: string, properties: Record<string, any>): void {
    this.userId = userId;
    // if (Sentry) {
    //   Sentry.setUser({ id: userId, ...properties });
    // }
  }

  setUserId(userId: string | null): void {
    this.userId = userId;
    // if (Sentry) {
    //   Sentry.setUser(userId ? { id: userId } : null);
    // }
  }

  reset(): void {
    this.userId = null;
    // if (Sentry) {
    //   Sentry.setUser(null);
    // }
  }
}

// Factory function to get analytics service
const USE_API_ANALYTICS = false; // Set to true to use API service
const USE_SENTRY = false; // Set to true to use Sentry

export function createAnalyticsService(): IAnalyticsService {
  if (USE_SENTRY) {
    return new SentryAnalyticsService();
  }
  if (USE_API_ANALYTICS) {
    return new ApiAnalyticsService();
  }
  return new ConsoleAnalyticsService();
}

// Singleton instance
let analyticsInstance: IAnalyticsService | null = null;

export function getAnalytics(): IAnalyticsService {
  if (!analyticsInstance) {
    analyticsInstance = createAnalyticsService();
  }
  return analyticsInstance;
}

// Convenience functions
export const Analytics = {
  track: (event: AnalyticsEvent) => getAnalytics().track(event),
  
  trackScreenView: (properties: ScreenViewProperties) =>
    getAnalytics().trackScreenView(properties),
  
  trackError: (properties: ErrorProperties) =>
    getAnalytics().trackError(properties),
  
  setUserProperties: (userId: string, properties: Record<string, any>) =>
    getAnalytics().setUserProperties(userId, properties),
  
  setUserId: (userId: string | null) =>
    getAnalytics().setUserId(userId),
  
  reset: () => getAnalytics().reset(),

  // Event-specific helpers
  trackBooking: (action: 'created' | 'cancelled', properties: {
    bookingId: string;
    classId: string;
    className?: string;
    userId?: string;
  }) => {
    getAnalytics().track({
      type: action === 'created' ? 'booking_created' : 'booking_cancelled',
      name: `Booking ${action === 'created' ? 'Created' : 'Cancelled'}`,
      properties,
      userId: properties.userId,
    });
  },

  trackPayment: (action: 'initiated' | 'completed' | 'failed', properties: {
    paymentId: string;
    amount: number;
    currency?: string;
    type: 'membership' | 'class' | 'dropin';
    userId?: string;
    paymentMethod?: string;
  }) => {
    getAnalytics().track({
      type: `payment_${action}`,
      name: `Payment ${action.charAt(0).toUpperCase() + action.slice(1)}`,
      properties,
      userId: properties.userId,
    });
  },

  trackMembershipRenewal: (properties: {
    membershipId: string;
    planId: string;
    amount: number;
    userId?: string;
  }) => {
    getAnalytics().track({
      type: 'membership_renewed',
      name: 'Membership Renewed',
      properties,
      userId: properties.userId,
    });
  },

  trackFeedback: (properties: {
    classId: string;
    rating: number;
    wouldRecommend: boolean;
    userId?: string;
  }) => {
    getAnalytics().track({
      type: 'feedback_submitted',
      name: 'Feedback Submitted',
      properties,
      userId: properties.userId,
    });
  },
};


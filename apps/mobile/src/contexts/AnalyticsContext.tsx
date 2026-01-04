import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

interface AnalyticsEvent {
  name: string;
  properties?: Record<string, any>;
  timestamp: Date;
}

interface AnalyticsContextType {
  // Event tracking
  trackEvent: (eventName: string, properties?: Record<string, any>) => void;
  trackScreenView: (screenName: string, screenClass?: string) => void;
  trackBooking: (action: string, properties?: Record<string, any>) => void;
  trackPayment: (action: string, properties?: Record<string, any>) => void;
  trackError: (error: Error | string, properties?: Record<string, any>) => void;
  
  // User properties
  setUserProperties: (properties: Record<string, any>) => void;
  clearUserProperties: () => void;
  
  // Event history (for debugging)
  eventHistory: AnalyticsEvent[];
  clearHistory: () => void;
  
  // Analytics settings
  isAnalyticsEnabled: boolean;
  setAnalyticsEnabled: (enabled: boolean) => void;
}

const AnalyticsContext = createContext<AnalyticsContextType | undefined>(undefined);

interface AnalyticsProviderProps {
  children: ReactNode;
  enabled?: boolean;
}

export function AnalyticsProvider({ children, enabled: initialEnabled = true }: AnalyticsProviderProps) {
  const [isAnalyticsEnabled, setAnalyticsEnabled] = useState(initialEnabled);
  const [eventHistory, setEventHistory] = useState<AnalyticsEvent[]>([]);
  const [userProperties, setUserPropertiesState] = useState<Record<string, any>>({});

  const trackEvent = useCallback((eventName: string, properties?: Record<string, any>) => {
    if (!isAnalyticsEnabled) return;

    const event: AnalyticsEvent = {
      name: eventName,
      properties: {
        ...properties,
        ...userProperties,
      },
      timestamp: new Date(),
    };

    // Add to history (keep last 100 events)
    setEventHistory(prev => [...prev.slice(-99), event]);

    // Log to console in development
    if (__DEV__) {
      console.log('[Analytics]', eventName, event.properties);
    }

    // TODO: Send to analytics service (Firebase Analytics, Mixpanel, etc.)
    // Example:
    // Firebase.analytics().logEvent(eventName, event.properties);
  }, [isAnalyticsEnabled, userProperties]);

  const trackScreenView = useCallback((screenName: string, screenClass?: string) => {
    trackEvent('screen_view', {
      screen_name: screenName,
      screen_class: screenClass || screenName,
    });
  }, [trackEvent]);

  const trackBooking = useCallback((action: string, properties?: Record<string, any>) => {
    trackEvent('booking', {
      action,
      ...properties,
    });
  }, [trackEvent]);

  const trackPayment = useCallback((action: string, properties?: Record<string, any>) => {
    trackEvent('payment', {
      action,
      ...properties,
    });
  }, [trackEvent]);

  const trackError = useCallback((error: Error | string, properties?: Record<string, any>) => {
    const errorMessage = error instanceof Error ? error.message : error;
    trackEvent('error', {
      error_message: errorMessage,
      error_type: error instanceof Error ? error.name : 'unknown',
      ...properties,
    });
  }, [trackEvent]);

  const setUserProperties = useCallback((properties: Record<string, any>) => {
    setUserPropertiesState(prev => ({
      ...prev,
      ...properties,
    }));
  }, []);

  const clearUserProperties = useCallback(() => {
    setUserPropertiesState({});
  }, []);

  const clearHistory = useCallback(() => {
    setEventHistory([]);
  }, []);

  const value: AnalyticsContextType = {
    trackEvent,
    trackScreenView,
    trackBooking,
    trackPayment,
    trackError,
    setUserProperties,
    clearUserProperties,
    eventHistory,
    clearHistory,
    isAnalyticsEnabled,
    setAnalyticsEnabled,
  };

  return (
    <AnalyticsContext.Provider value={value}>
      {children}
    </AnalyticsContext.Provider>
  );
}

export function useAnalytics() {
  const context = useContext(AnalyticsContext);
  if (context === undefined) {
    throw new Error('useAnalytics must be used within an AnalyticsProvider');
  }
  return context;
}


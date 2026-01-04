import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from 'react';
import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';
import notificationService from '../services/notifications/NotificationService';

// Notification preferences storage key
const NOTIFICATION_PREFS_KEY = 'notification_preferences';

export interface NotificationPreferences {
  enabled: boolean;
  classReminders: boolean;
  classReminderMinutes: number; // minutes before class
  bookingUpdates: boolean;
  paymentAlerts: boolean;
  promotions: boolean;
  sound: boolean;
  vibration: boolean;
}

const DEFAULT_PREFERENCES: NotificationPreferences = {
  enabled: true,
  classReminders: true,
  classReminderMinutes: 60,
  bookingUpdates: true,
  paymentAlerts: true,
  promotions: false,
  sound: true,
  vibration: true,
};

interface NotificationContextType {
  pushToken: string | null;
  isInitialized: boolean;
  permissionGranted: boolean;
  preferences: NotificationPreferences;
  lastNotification: Notifications.Notification | null;
  unreadCount: number;
  requestPermission: () => Promise<boolean>;
  updatePreferences: (prefs: Partial<NotificationPreferences>) => Promise<void>;
  scheduleClassReminder: (classId: string, className: string, classTime: Date) => Promise<void>;
  cancelClassReminder: (classId: string) => Promise<void>;
  clearBadge: () => Promise<void>;
  setUnreadCount: (count: number) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [pushToken, setPushToken] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [permissionGranted, setPermissionGranted] = useState(false);
  const [preferences, setPreferences] = useState<NotificationPreferences>(DEFAULT_PREFERENCES);
  const [lastNotification, setLastNotification] = useState<Notifications.Notification | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);

  // Initialize notifications on mount
  useEffect(() => {
    initializeNotifications();
    loadPreferences();
  }, []);

  const initializeNotifications = async () => {
    try {
      const token = await notificationService.initialize();
      setPushToken(token);
      setPermissionGranted(!!token);
      setIsInitialized(true);

      // Get initial badge count
      const badge = await notificationService.getBadgeCount();
      setUnreadCount(badge);
    } catch (error) {
      console.error('Error initializing notifications:', error);
      setIsInitialized(true);
    }
  };

  const loadPreferences = async () => {
    try {
      const stored = await AsyncStorage.getItem(NOTIFICATION_PREFS_KEY);
      if (stored) {
        setPreferences({ ...DEFAULT_PREFERENCES, ...JSON.parse(stored) });
      }
    } catch (error) {
      console.error('Error loading notification preferences:', error);
    }
  };

  const requestPermission = useCallback(async (): Promise<boolean> => {
    try {
      const { status } = await Notifications.requestPermissionsAsync();
      const granted = status === 'granted';
      setPermissionGranted(granted);

      if (granted && !pushToken) {
        const token = await notificationService.initialize();
        setPushToken(token);
      }

      return granted;
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      return false;
    }
  }, [pushToken]);

  const updatePreferences = useCallback(async (prefs: Partial<NotificationPreferences>) => {
    const newPrefs = { ...preferences, ...prefs };
    setPreferences(newPrefs);

    try {
      await AsyncStorage.setItem(NOTIFICATION_PREFS_KEY, JSON.stringify(newPrefs));

      // If notifications are disabled, cancel all scheduled
      if (prefs.enabled === false) {
        await notificationService.cancelAllScheduledNotifications();
      }
    } catch (error) {
      console.error('Error saving notification preferences:', error);
    }
  }, [preferences]);

  const scheduleClassReminder = useCallback(async (
    classId: string,
    className: string,
    classTime: Date
  ) => {
    if (!preferences.enabled || !preferences.classReminders) {
      return;
    }

    await notificationService.scheduleClassReminder(
      classId,
      className,
      classTime,
      preferences.classReminderMinutes
    );
  }, [preferences]);

  const cancelClassReminder = useCallback(async (classId: string) => {
    await notificationService.cancelClassReminder(classId);
  }, []);

  const clearBadge = useCallback(async () => {
    await notificationService.clearBadge();
    setUnreadCount(0);
  }, []);

  const value: NotificationContextType = {
    pushToken,
    isInitialized,
    permissionGranted,
    preferences,
    lastNotification,
    unreadCount,
    requestPermission,
    updatePreferences,
    scheduleClassReminder,
    cancelClassReminder,
    clearBadge,
    setUnreadCount,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotificationContext() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotificationContext must be used within a NotificationProvider');
  }
  return context;
}


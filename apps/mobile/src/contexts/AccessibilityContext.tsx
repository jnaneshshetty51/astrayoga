import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useColorScheme, AccessibilityInfo, Appearance, Platform } from 'react-native';

interface AccessibilityContextType {
  isHighContrast: boolean;
  isReduceMotionEnabled: boolean;
  colorScheme: 'light' | 'dark' | null;
  fontScale: number;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

interface AccessibilityProviderProps {
  children: ReactNode;
}

export function AccessibilityProvider({ children }: AccessibilityProviderProps) {
  const systemColorScheme = useColorScheme();
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [isReduceMotionEnabled, setIsReduceMotionEnabled] = useState(false);
  const [fontScale, setFontScale] = useState(1.0);

  useEffect(() => {
    let highContrastSubscription: any = null;
    let reduceMotionSubscription: any = null;

    // Check for high contrast (Android)
    if (Platform.OS === 'android') {
      AccessibilityInfo.isHighTextContrastEnabled().then(setIsHighContrast);
      highContrastSubscription = AccessibilityInfo.addEventListener(
        'highTextContrastChanged',
        setIsHighContrast
      );
    }

    // Check for reduce motion
    AccessibilityInfo.isReduceMotionEnabled().then(setIsReduceMotionEnabled);
    reduceMotionSubscription = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      setIsReduceMotionEnabled
    );

    return () => {
      highContrastSubscription?.remove();
      reduceMotionSubscription?.remove();
    };
  }, []);

  // Get font scale from system
  useEffect(() => {
    // Font scale is typically handled via allowFontScaling prop
    // This is just for tracking/monitoring
    const appearance = Appearance.getColorScheme();
    setFontScale(1.0); // Default, system handles scaling via allowFontScaling
  }, []);

  const value: AccessibilityContextType = {
    isHighContrast,
    isReduceMotionEnabled,
    colorScheme: systemColorScheme || 'light',
    fontScale,
  };

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility(): AccessibilityContextType {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
}


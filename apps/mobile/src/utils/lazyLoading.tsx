import React, { Suspense, ComponentType, lazy, LazyExoticComponent } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { colors, spacing } from '../theme';

/**
 * Loading fallback component for lazy-loaded screens
 */
export function ScreenLoadingFallback() {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.sage[500]} />
    </View>
  );
}

/**
 * Generic loading fallback component
 */
export function LoadingFallback({
  size = 'large',
  color = colors.sage[500],
}: {
  size?: 'small' | 'large';
  color?: string;
}) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size={size} color={color} />
    </View>
  );
}

/**
 * Higher-order component for lazy loading with Suspense
 */
export function withLazyLoading<P extends object>(
  Component: LazyExoticComponent<ComponentType<P>>
): ComponentType<P> {
  return (props: P) => (
    <Suspense fallback={<ScreenLoadingFallback />}>
      <Component {...(props as any)} />
    </Suspense>
  );
}

/**
 * Create a lazy-loaded component with default fallback
 */
export function createLazyComponent<P extends object>(
  importFunc: () => Promise<{ default: ComponentType<P> }>
): ComponentType<P> {
  const LazyComponent = lazy(importFunc);
  return withLazyLoading(LazyComponent);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background.primary,
    padding: spacing.xl,
  },
});


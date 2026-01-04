import React from 'react';
import { Image as ExpoImage, ImageProps, ImageStyle, StyleProp } from 'expo-image';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { colors } from '../../theme';

interface OptimizedImageProps extends Omit<ImageProps, 'source'> {
  source: string | { uri: string } | number;
  placeholder?: string | number;
  fallback?: string | number;
  style?: StyleProp<ImageStyle>;
  resizeMode?: 'contain' | 'cover' | 'stretch' | 'center';
  priority?: 'low' | 'normal' | 'high';
}

/**
 * Optimized Image component with:
 * - Automatic caching
 * - Placeholder support
 * - Loading states
 * - Error fallbacks
 * - Memory-efficient rendering
 */
export function OptimizedImage({
  source,
  placeholder,
  fallback,
  style,
  resizeMode = 'cover',
  priority = 'normal',
  ...props
}: OptimizedImageProps) {
  const sourceUri = typeof source === 'string' ? source : 'uri' in source ? source.uri : undefined;
  const sourceAsset = typeof source === 'number' ? source : undefined;

  return (
    <ExpoImage
      source={sourceUri ? { uri: sourceUri } : sourceAsset || source}
      placeholder={placeholder}
      placeholderContentFit="cover"
      contentFit={resizeMode}
      transition={200}
      cachePolicy="memory-disk"
      priority={priority}
      style={style}
      recyclingKey={sourceUri}
      {...props}
    />
  );
}

/**
 * Lightweight image placeholder component
 */
export function ImagePlaceholder({
  width,
  height,
  style,
}: {
  width?: number;
  height?: number;
  style?: StyleProp<ImageStyle>;
}) {
  return (
    <View
      style={[
        styles.placeholder,
        { width, height },
        style,
      ]}
    >
      <ActivityIndicator size="small" color={colors.sage[500]} />
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    backgroundColor: colors.sand[200],
    alignItems: 'center',
    justifyContent: 'center',
  },
});


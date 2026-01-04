import React from 'react';
import { Image as ExpoImage, ImageProps, ImageStyle } from 'expo-image';
import { ActivityIndicator, View, StyleSheet, StyleProp } from 'react-native';
import { colors } from '../../theme';

interface OptimizedImageProps extends ImageProps {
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
  style,
  contentFit = 'cover',
  priority = 'normal',
  ...props
}: OptimizedImageProps) {
  const sourceUri = typeof source === 'object' && source !== null && 'uri' in source ? source.uri : (typeof source === 'string' ? source : undefined);
  const sourceAsset = typeof source === 'number' ? source : undefined;

  return (
    <ExpoImage
      source={(sourceUri ? { uri: sourceUri } : sourceAsset || source) as any}
      placeholder={placeholder}
      placeholderContentFit="cover"
      contentFit={contentFit}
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


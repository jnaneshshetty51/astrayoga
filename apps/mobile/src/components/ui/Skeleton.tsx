import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { colors } from '../../theme';

interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  variant?: 'text' | 'circular' | 'rectangular';
  style?: any;
}

export function Skeleton({
  width = '100%',
  height = 20,
  borderRadius = 4,
  variant = 'rectangular',
  style,
}: SkeletonProps) {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [animatedValue]);

  const opacity = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  const getBorderRadius = () => {
    if (variant === 'circular') {
      return typeof height === 'number' ? height / 2 : 50;
    }
    if (variant === 'text') {
      return 4;
    }
    return borderRadius;
  };

  return (
    <Animated.View
      style={[
        styles.skeleton,
        {
          width,
          height,
          borderRadius: getBorderRadius(),
          opacity,
        },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: colors.sage[200],
  },
});

// Pre-built skeleton components
export function SkeletonText({ lines = 3, ...props }: { lines?: number } & Partial<SkeletonProps>) {
  return (
    <View style={{ gap: 8 }}>
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          variant="text"
          height={16}
          width={index === lines - 1 ? '80%' : '100%'}
          {...props}
        />
      ))}
    </View>
  );
}

export function SkeletonAvatar({ size = 40 }: { size?: number }) {
  return <Skeleton variant="circular" width={size} height={size} />;
}

export function SkeletonCard({ ...props }: Partial<SkeletonProps>) {
  return (
    <View style={{ padding: 16, gap: 12 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <SkeletonAvatar size={48} />
        <View style={{ flex: 1, gap: 8 }}>
          <Skeleton variant="text" height={18} width="70%" />
          <Skeleton variant="text" height={14} width="50%" />
        </View>
      </View>
      <Skeleton variant="rectangular" height={120} borderRadius={8} />
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Skeleton variant="text" height={16} width="30%" />
        <Skeleton variant="text" height={16} width="30%" />
      </View>
    </View>
  );
}


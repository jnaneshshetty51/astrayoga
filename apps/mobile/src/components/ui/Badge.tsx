import React from 'react';
import { View, Text, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { colors, spacing, borderRadius, typography } from '../../theme';

interface BadgeProps {
  label?: string;
  children?: React.ReactNode;
  variant?: 'success' | 'warning' | 'error' | 'info' | 'neutral' | 'sage';
  size?: 'sm' | 'md';
  style?: StyleProp<ViewStyle>;
}

export function Badge({
  label,
  children,
  variant = 'neutral',
  size = 'md',
  style,
}: BadgeProps) {
  return (
    <View style={[styles.base, styles[variant], styles[`${size}Size`], style]}>
      <Text style={[styles.text, styles[`${variant}Text`], styles[`${size}Text`]]}>
        {children || label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
  },

  // Variants
  success: {
    backgroundColor: colors.success.light,
  },
  warning: {
    backgroundColor: colors.warning.light,
  },
  error: {
    backgroundColor: colors.error.light,
  },
  info: {
    backgroundColor: colors.info.light,
  },
  neutral: {
    backgroundColor: colors.sand[200],
  },
  sage: {
    backgroundColor: colors.sage[100],
  },

  // Text colors
  successText: {
    color: colors.success.dark,
  },
  warningText: {
    color: colors.warning.dark,
  },
  errorText: {
    color: colors.error.dark,
  },
  infoText: {
    color: colors.info.dark,
  },
  neutralText: {
    color: colors.text.secondary,
  },
  sageText: {
    color: colors.sage[700],
  },

  // Sizes
  smSize: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs / 2,
  },
  mdSize: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },

  // Text sizes
  text: {
    fontWeight: '600',
  },
  smText: {
    ...typography.bodyXs,
  },
  mdText: {
    ...typography.bodySm,
  },
});


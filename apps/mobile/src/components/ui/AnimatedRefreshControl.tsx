import React, { useEffect, useRef } from 'react';
import { RefreshControl, RefreshControlProps, Platform } from 'react-native';
import { colors } from '../../theme';

interface AnimatedRefreshControlProps extends Omit<RefreshControlProps, 'tintColor' | 'colors'> {
  // Additional props can be added here
}

/**
 * Enhanced RefreshControl with animated colors and better cross-platform support
 */
export function AnimatedRefreshControl(props: AnimatedRefreshControlProps) {
  return (
    <RefreshControl
      {...props}
      tintColor={colors.sage[600]}
      colors={Platform.OS === 'android' ? [colors.sage[600]] : undefined}
      progressBackgroundColor={Platform.OS === 'android' ? colors.background.primary : undefined}
      size={Platform.OS === 'android' ? 'default' : undefined}
    />
  );
}


/**
 * Accessibility Theme Extensions
 * High contrast and accessibility-enhanced color schemes
 */

import { colors } from './colors';

/**
 * High contrast color palette
 * Provides higher contrast ratios for better visibility
 */
export const highContrastColors = {
  ...colors,
  
  // Enhanced contrast for text
  text: {
    primary: '#000000', // Pure black for maximum contrast
    secondary: '#1A1A1A', // Near black
    muted: '#333333', // Dark gray
    disabled: '#666666', // Medium gray
    inverse: '#FFFFFF', // Pure white
  },
  
  // Enhanced contrast for backgrounds
  background: {
    primary: '#FFFFFF', // Pure white
    secondary: '#F5F5F5', // Very light gray
    tertiary: '#E5E5E5', // Light gray
    overlay: 'rgba(0, 0, 0, 0.75)', // Darker overlay
  },
  
  // Enhanced borders
  border: {
    light: '#CCCCCC',
    default: '#999999',
    dark: '#666666',
  },
  
  // Enhanced semantic colors with higher contrast
  success: {
    light: '#E8F5E9',
    main: '#2E7D32', // Darker green for better contrast
    dark: '#1B5E20',
  },
  warning: {
    light: '#FFF3E0',
    main: '#F57C00', // Darker orange
    dark: '#E65100',
  },
  error: {
    light: '#FFEBEE',
    main: '#D32F2F', // Darker red
    dark: '#C62828',
  },
  info: {
    light: '#E3F2FD',
    main: '#1976D2', // Darker blue
    dark: '#1565C0',
  },
};

/**
 * Get colors based on accessibility preferences
 */
export function getAccessibilityColors(isHighContrast: boolean) {
  return isHighContrast ? highContrastColors : colors;
}


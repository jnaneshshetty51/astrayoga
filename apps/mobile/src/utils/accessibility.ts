/**
 * Accessibility Utilities
 * Helpers for accessibility features
 */

import { Platform } from 'react-native';

/**
 * Get accessibility role for common UI elements
 */
export function getAccessibilityRole(
  element: 'button' | 'link' | 'header' | 'text' | 'image' | 'none'
): string {
  return element;
}

/**
 * Generate accessibility label from text
 */
export function generateAccessibilityLabel(text: string, context?: string): string {
  if (context) {
    return `${context}: ${text}`;
  }
  return text;
}

/**
 * Generate accessibility hint for buttons
 */
export function generateButtonHint(action: string, context?: string): string {
  if (context) {
    return `${action} ${context}`;
  }
  return `Double tap to ${action.toLowerCase()}`;
}

/**
 * Generate accessibility hint for links
 */
export function generateLinkHint(destination: string): string {
  return `Navigate to ${destination}`;
}

/**
 * Check if system is using high contrast mode
 */
export async function isHighContrastEnabled(): Promise<boolean> {
  if (Platform.OS === 'ios') {
    // iOS doesn't have a direct high contrast API, but we can check for reduced transparency
    // In practice, we'll use color scheme detection
    return false; // Could be enhanced with AccessibilityInfo
  }
  // Android: Check for high contrast via AccessibilityInfo
  // For now, return false - can be enhanced
  return false;
}

/**
 * Check if system prefers reduced motion
 */
export async function prefersReducedMotion(): Promise<boolean> {
  // Could be implemented with AccessibilityInfo
  return false;
}

/**
 * Default font scaling limits
 */
export const FONT_SCALING = {
  MIN: 0.8, // Minimum scale factor
  MAX: 1.5, // Maximum scale factor (system default is 2.0, but 1.5 is more reasonable)
  DEFAULT: 1.0,
};


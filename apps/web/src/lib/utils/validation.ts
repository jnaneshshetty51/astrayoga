/**
 * Validation utilities
 */

/**
 * Check if a string is a valid email address
 */
export function isEmail(value: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(value.trim())
}




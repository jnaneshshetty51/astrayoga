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

/**
 * Check if a string is a valid phone number (basic check)
 */
export function isPhoneNumber(value: string): boolean {
  // Remove common phone number characters
  const cleaned = value.replace(/[\s\-\(\)\+]/g, '')
  // Check if it's all digits and has reasonable length (7-15 digits)
  return /^\d{7,15}$/.test(cleaned)
}

/**
 * Detect if identifier is email or phone
 */
export function detectIdentifierType(identifier: string): 'email' | 'phone' {
  if (isEmail(identifier)) {
    return 'email'
  }
  return 'phone'
}


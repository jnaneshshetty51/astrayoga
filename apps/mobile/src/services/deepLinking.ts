/**
 * Deep Linking Service
 * Handles generation and parsing of deep links for the app
 */

// Base URL for deep links
// In production, this would be your actual domain (e.g., https://astrayoga.com)
// For development, use the custom URL scheme
const DEEP_LINK_BASE = __DEV__
  ? 'astrayoga://'
  : 'https://astrayoga.com';

/**
 * Generate a deep link for a class
 */
export function generateClassLink(classId: string): string {
  return `${DEEP_LINK_BASE}/class/${classId}`;
}

/**
 * Generate a deep link for a booking
 */
export function generateBookingLink(classId: string, bookingId: string): string {
  return `${DEEP_LINK_BASE}/booking/${bookingId}?classId=${classId}`;
}

/**
 * Parse a deep link URL and extract route information
 */
export function parseDeepLink(url: string): {
  screen: string;
  params: Record<string, any>;
} | null {
  try {
    // Handle both custom URL scheme and HTTP/HTTPS URLs
    const cleanUrl = url.replace(/^(astrayoga:\/\/|https?:\/\/[^/]+)/, '');
    const [path, queryString] = cleanUrl.split('?');
    const segments = path.split('/').filter(Boolean);

    // Parse query parameters
    const params: Record<string, string> = {};
    if (queryString) {
      queryString.split('&').forEach((pair) => {
        const [key, value] = pair.split('=');
        if (key && value) {
          params[decodeURIComponent(key)] = decodeURIComponent(value);
        }
      });
    }

    // Route patterns
    if (segments[0] === 'class' && segments[1]) {
      return {
        screen: 'ClassDetail',
        params: { classId: segments[1] },
      };
    }

    if (segments[0] === 'booking' && segments[1]) {
      return {
        screen: 'BookingConfirmation',
        params: {
          bookingId: segments[1],
          classId: params.classId || '',
        },
      };
    }

    return null;
  } catch (error) {
    console.warn('Failed to parse deep link:', error);
    return null;
  }
}

/**
 * Check if a URL is a deep link for this app
 */
export function isDeepLink(url: string): boolean {
  return (
    url.startsWith('astrayoga://') ||
    url.includes('astrayoga.com') ||
    url.startsWith('https://astrayoga.com') ||
    url.startsWith('http://astrayoga.com')
  );
}


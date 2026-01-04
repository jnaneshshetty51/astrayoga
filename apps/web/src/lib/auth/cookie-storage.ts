/**
 * Secure cookie-based token storage
 * For production, tokens should be stored in httpOnly cookies set by the server
 * This is a client-side utility for reading/clearing cookies
 */

/**
 * Set a cookie (client-side - primarily for non-sensitive data)
 * For secure tokens, the server should set httpOnly cookies via Set-Cookie header
 */
export function setCookie(name: string, value: string, days: number = 7): void {
  if (typeof document === 'undefined') return;

  const expires = new Date();
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
  
  document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Strict;Secure`;
}

/**
 * Get a cookie value
 */
export function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;

  const nameEQ = name + '=';
  const ca = document.cookie.split(';');
  
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) === ' ') c = c.substring(1, c.length);
    if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
  }
  
  return null;
}

/**
 * Delete a cookie
 */
export function deleteCookie(name: string): void {
  if (typeof document === 'undefined') return;
  
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
}

/**
 * Cookie-based token storage (for future enhancement)
 * 
 * IMPORTANT: In production, tokens should be set as httpOnly cookies by the server
 * This prevents XSS attacks. The server should:
 * 
 * 1. Set tokens in httpOnly cookies via Set-Cookie header in login response
 * 2. Client reads tokens from cookies (httpOnly cookies are automatically sent with requests)
 * 3. API client automatically includes cookies in requests (handled by browser)
 * 
 * Example server response:
 * Set-Cookie: access_token=xxx; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=1800
 * Set-Cookie: refresh_token=xxx; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=604800
 */
export const cookieTokenStorage = {
  /**
   * Get access token from cookie
   * Note: httpOnly cookies cannot be read via JavaScript
   * This only works for non-httpOnly cookies set by client
   */
  getAccessToken(): string | null {
    return getCookie('access_token');
  },

  /**
   * Set access token in cookie
   * Note: For security, use httpOnly cookies set by server instead
   */
  setAccessToken(token: string, maxAge: number = 1800): void {
    setCookie('access_token', token, maxAge / (24 * 60 * 60));
  },

  /**
   * Get refresh token from cookie
   */
  getRefreshToken(): string | null {
    return getCookie('refresh_token');
  },

  /**
   * Set refresh token in cookie
   */
  setRefreshToken(token: string, maxAge: number = 604800): void {
    setCookie('refresh_token', token, maxAge / (24 * 60 * 60));
  },

  /**
   * Clear all token cookies
   */
  clearTokens(): void {
    deleteCookie('access_token');
    deleteCookie('refresh_token');
  },
};

/**
 * Instructions for server-side httpOnly cookie implementation:
 * 
 * 1. Backend should set tokens in httpOnly cookies on login:
 *    - POST /auth/verify-otp should return Set-Cookie headers
 *    - Cookies should be httpOnly, Secure (HTTPS only), SameSite=Strict
 * 
 * 2. API client automatically sends cookies with requests (browser behavior)
 * 
 * 3. Remove Authorization header from client (server reads from cookies)
 * 
 * 4. For logout, server clears cookies via Set-Cookie with expires=Thu, 01 Jan 1970
 * 
 * Example Node.js/Express implementation:
 * 
 * ```javascript
 * res.cookie('access_token', accessToken, {
 *   httpOnly: true,
 *   secure: process.env.NODE_ENV === 'production',
 *   sameSite: 'strict',
 *   maxAge: 30 * 60 * 1000, // 30 minutes
 * });
 * 
 * res.cookie('refresh_token', refreshToken, {
 *   httpOnly: true,
 *   secure: process.env.NODE_ENV === 'production',
 *   sameSite: 'strict',
 *   maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
 * });
 * ```
 */

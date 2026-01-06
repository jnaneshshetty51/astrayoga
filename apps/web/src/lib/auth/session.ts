/**
 * Session management utilities
 */

const SESSION_KEY = 'astrayoga_session';
const SESSION_TIMEOUT_KEY = 'astrayoga_session_timeout';
const REMEMBER_ME_KEY = 'astrayoga_remember_me';

// Default session timeout (30 minutes)
const DEFAULT_SESSION_TIMEOUT = 30 * 60 * 1000;
// Extended timeout for "Remember me" (7 days)
const REMEMBER_ME_TIMEOUT = 7 * 24 * 60 * 60 * 1000;

export interface SessionData {
  userId: string;
  email: string;
  role: string;
  timestamp: number;
}

/**
 * Initialize or update session
 */
export function initSession(userId: string, email: string, role: string, rememberMe: boolean = false): void {
  if (typeof window === 'undefined') return;

  console.log('🕒 initSession:', { userId, email, role, rememberMe });

  const sessionData: SessionData = {
    userId,
    email,
    role,
    timestamp: Date.now(),
  };

  const timeout = rememberMe ? REMEMBER_ME_TIMEOUT : DEFAULT_SESSION_TIMEOUT;

  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
  localStorage.setItem(SESSION_TIMEOUT_KEY, String(timeout));
  localStorage.setItem(REMEMBER_ME_KEY, String(rememberMe));
}

/**
 * Get current session data
 */
export function getSession(): SessionData | null {
  if (typeof window === 'undefined') return null;

  try {
    const sessionStr = localStorage.getItem(SESSION_KEY);
    if (!sessionStr) return null;

    const session: SessionData = JSON.parse(sessionStr);
    return session;
  } catch {
    return null;
  }
}

/**
 * Check if session is valid (not expired)
 */
export function isSessionValid(): boolean {
  if (typeof window === 'undefined') return false;

  const session = getSession();
  if (!session) {
    console.log('🕒 isSessionValid: No session found');
    return false;
  }

  const timeoutStr = localStorage.getItem(SESSION_TIMEOUT_KEY);
  const timeout = timeoutStr ? parseInt(timeoutStr, 10) : DEFAULT_SESSION_TIMEOUT;

  const now = Date.now();
  const elapsed = now - session.timestamp;
  const isValid = elapsed < timeout;

  console.log('🕒 isSessionValid:', { isValid, elapsed, timeout, now, sessionTimestamp: session.timestamp });

  return isValid;
}

/**
 * Check if "Remember me" is enabled
 */
export function isRememberMeEnabled(): boolean {
  if (typeof window === 'undefined') return false;

  const rememberMeStr = localStorage.getItem(REMEMBER_ME_KEY);
  return rememberMeStr === 'true';
}

/**
 * Extend session (called on user activity)
 */
export function extendSession(): void {
  if (typeof window === 'undefined') return;

  const session = getSession();
  if (!session) return;

  // Only extend if "Remember me" is not enabled (otherwise it's already set to 7 days)
  if (!isRememberMeEnabled()) {
    session.timestamp = Date.now();
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }
}

/**
 * Clear session
 */
export function clearSession(): void {
  if (typeof window === 'undefined') return;

  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(SESSION_TIMEOUT_KEY);
  localStorage.removeItem(REMEMBER_ME_KEY);
}

/**
 * Get session timeout in milliseconds
 */
export function getSessionTimeout(): number {
  if (typeof window === 'undefined') return DEFAULT_SESSION_TIMEOUT;

  const timeoutStr = localStorage.getItem(SESSION_TIMEOUT_KEY);
  return timeoutStr ? parseInt(timeoutStr, 10) : DEFAULT_SESSION_TIMEOUT;
}

/**
 * Get remaining session time in milliseconds
 */
export function getRemainingSessionTime(): number {
  if (typeof window === 'undefined') return 0;

  const session = getSession();
  if (!session) return 0;

  const timeout = getSessionTimeout();
  const elapsed = Date.now() - session.timestamp;

  return Math.max(0, timeout - elapsed);
}

/**
 * Setup session timeout handler
 * Calls onTimeout when session expires
 */
export function setupSessionTimeout(
  onTimeout: () => void,
  onWarning?: (remainingTime: number) => void
): () => void {
  if (typeof window === 'undefined') return () => { };

  const timeout = getSessionTimeout();
  const warningTime = 5 * 60 * 1000; // Warn 5 minutes before expiry

  let timeoutId: NodeJS.Timeout;
  let warningId: NodeJS.Timeout;
  let intervalId: NodeJS.Timeout;

  const checkSession = () => {
    if (!isSessionValid()) {
      clearInterval(intervalId);
      onTimeout();
      return;
    }

    const remaining = getRemainingSessionTime();

    // Clear existing warning
    if (warningId) {
      clearTimeout(warningId);
    }

    // Schedule warning if enabled
    if (onWarning && remaining > warningTime) {
      warningId = setTimeout(() => {
        onWarning(remaining - warningTime);
      }, remaining - warningTime);
    }

    // Schedule timeout
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      clearInterval(intervalId);
      onTimeout();
    }, remaining);
  };

  // Check immediately
  checkSession();

  // Check every minute
  intervalId = setInterval(checkSession, 60 * 1000);

  // Return cleanup function
  return () => {
    if (timeoutId) clearTimeout(timeoutId);
    if (warningId) clearTimeout(warningId);
    if (intervalId) clearInterval(intervalId);
  };
}

/**
 * Setup activity listeners to extend session on user activity
 */
export function setupActivityListeners(): () => void {
  if (typeof window === 'undefined') return () => { };

  const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
  let lastActivity = Date.now();

  const handleActivity = () => {
    const now = Date.now();
    // Only extend if at least 5 minutes have passed since last activity
    if (now - lastActivity > 5 * 60 * 1000) {
      extendSession();
      lastActivity = now;
    }
  };

  events.forEach(event => {
    window.addEventListener(event, handleActivity, { passive: true });
  });

  // Return cleanup function
  return () => {
    events.forEach(event => {
      window.removeEventListener(event, handleActivity);
    });
  };
}


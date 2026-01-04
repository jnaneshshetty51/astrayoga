/**
 * Retry utility with exponential backoff
 */

export interface RetryOptions {
  maxRetries?: number;
  initialDelay?: number;
  maxDelay?: number;
  backoffMultiplier?: number;
  retryable?: (error: any) => boolean;
}

const DEFAULT_OPTIONS: Required<Omit<RetryOptions, 'retryable'>> = {
  maxRetries: 3,
  initialDelay: 1000, // 1 second
  maxDelay: 10000, // 10 seconds
  backoffMultiplier: 2,
};

/**
 * Sleep for specified milliseconds
 */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Calculate delay with exponential backoff
 */
function calculateDelay(attempt: number, options: Required<Omit<RetryOptions, 'retryable'>>): number {
  const delay = options.initialDelay * Math.pow(options.backoffMultiplier, attempt);
  return Math.min(delay, options.maxDelay);
}

/**
 * Default retryable function - retry on network errors and 5xx errors
 */
function defaultRetryable(error: any): boolean {
  // Don't retry if it's a 4xx client error (except 408, 429)
  if (error.response?.status) {
    const status = error.response.status;
    if (status >= 400 && status < 500) {
      // Retry on specific 4xx errors
      return status === 408 || status === 429; // Request timeout, Too many requests
    }
    // Retry on 5xx server errors
    return status >= 500;
  }

  // Retry on network errors
  return error.code === 'ERR_NETWORK' || error.code === 'ECONNABORTED';
}

/**
 * Retry a function with exponential backoff
 */
export async function withRetry<T>(
  fn: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const opts = {
    ...DEFAULT_OPTIONS,
    ...options,
    retryable: options.retryable || defaultRetryable,
  };

  let lastError: any;

  for (let attempt = 0; attempt <= opts.maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error: any) {
      lastError = error;

      // Check if we should retry
      if (attempt === opts.maxRetries || !opts.retryable(error)) {
        throw error;
      }

      // Calculate delay and wait before retrying
      const delay = calculateDelay(attempt, opts);
      
      if (__DEV__) {
        console.log(`⏳ Retrying after ${delay}ms (attempt ${attempt + 1}/${opts.maxRetries})`);
      }

      await sleep(delay);
    }
  }

  throw lastError;
}


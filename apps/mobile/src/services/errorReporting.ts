/**
 * Error Reporting Service
 * Centralized error reporting and logging
 */

interface ErrorContext {
  screen?: string;
  userId?: string;
  action?: string;
  metadata?: Record<string, any>;
}

class ErrorReportingService {
  private errorQueue: Array<{ error: Error; context: ErrorContext; timestamp: number }> = [];
  private maxQueueSize = 50;

  /**
   * Report an error
   */
  reportError(error: Error, context: ErrorContext = {}): void {
    const errorReport = {
      error,
      context,
      timestamp: Date.now(),
    };

    // Add to queue
    this.errorQueue.push(errorReport);
    if (this.errorQueue.length > this.maxQueueSize) {
      this.errorQueue.shift(); // Remove oldest
    }

    // Log in development
    if (__DEV__) {
      console.error('🔴 Error Reported:', {
        message: error.message,
        stack: error.stack,
        context,
      });
    }

    // In production, you would send to error tracking service
    // For now, we'll just log and could integrate Sentry/Firebase Crashlytics later
    this.sendToReportingService(error, context);
  }

  /**
   * Report a network error with additional context
   */
  reportNetworkError(
    error: any,
    url: string,
    method: string,
    context: ErrorContext = {}
  ): void {
    const networkError = new Error(
      `Network Error: ${method} ${url} - ${error.message || 'Unknown error'}`
    );
    networkError.name = 'NetworkError';

    this.reportError(networkError, {
      ...context,
      action: 'network_request',
      metadata: {
        url,
        method,
        statusCode: error.response?.status,
        errorCode: error.code,
        responseData: error.response?.data,
      },
    });
  }

  /**
   * Report an API error
   */
  reportApiError(
    error: any,
    endpoint: string,
    method: string,
    context: ErrorContext = {}
  ): void {
    const apiError = new Error(
      `API Error: ${method} ${endpoint} - ${error.message || 'Unknown error'}`
    );
    apiError.name = 'ApiError';

    this.reportError(apiError, {
      ...context,
      action: 'api_request',
      metadata: {
        endpoint,
        method,
        statusCode: error.response?.status,
        errorCode: error.code,
        errorMessage: error.response?.data?.message,
      },
    });
  }

  /**
   * Send error to reporting service (placeholder for Sentry/Crashlytics)
   */
  private sendToReportingService(error: Error, context: ErrorContext): void {
    // TODO: Integrate with Sentry, Firebase Crashlytics, or other error tracking service
    // Example Sentry integration:
    // if (Sentry) {
    //   Sentry.captureException(error, {
    //     tags: {
    //       screen: context.screen,
    //       action: context.action,
    //     },
    //     extra: context.metadata,
    //     user: context.userId ? { id: context.userId } : undefined,
    //   });
    // }

    // For now, just log in production (could also send to your backend)
    if (!__DEV__) {
      // In production, you might want to batch and send errors periodically
      // or send critical errors immediately
      console.error('[Error Reporting]', {
        error: error.message,
        stack: error.stack,
        context,
      });
    }
  }

  /**
   * Get recent errors (useful for debugging)
   */
  getRecentErrors(count: number = 10): Array<{ error: Error; context: ErrorContext; timestamp: number }> {
    return this.errorQueue.slice(-count);
  }

  /**
   * Clear error queue
   */
  clearErrors(): void {
    this.errorQueue = [];
  }

  /**
   * Set user context for error reporting
   */
  setUser(userId: string | null): void {
    // This would be used when reporting errors to include user info
    // Example: Sentry.setUser(userId ? { id: userId } : null);
  }
}

export const errorReporting = new ErrorReportingService();


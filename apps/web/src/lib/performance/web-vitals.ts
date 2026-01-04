/**
 * Web Vitals Reporting
 * 
 * Measures and reports Core Web Vitals for performance monitoring
 */

type Metric = {
  name: string;
  value: number;
  id: string;
  delta: number;
  rating: 'good' | 'needs-improvement' | 'poor';
};

/**
 * Send metrics to analytics service
 */
function sendToAnalytics(metric: Metric) {
  // TODO: Integrate with analytics service (e.g., Google Analytics, Sentry)
  if (process.env.NODE_ENV === 'development') {
    console.log('[Web Vitals]', metric.name, metric.value, metric.rating);
  }

  // Example: Send to analytics
  // if (window.gtag) {
  //   window.gtag('event', metric.name, {
  //     value: Math.round(metric.value),
  //     event_label: metric.id,
  //     non_interaction: true,
  //   });
  // }
}

/**
 * Report Web Vitals metrics
 * 
 * Call this function in your root layout or _app
 */
export function reportWebVitals() {
  if (typeof window === 'undefined') {
    return;
  }

  // Dynamic import to avoid bundling in production if not needed
  import('web-vitals').then(({ onCLS, onFCP, onLCP, onTTFB, onINP }) => {
    onCLS(sendToAnalytics);
    onFCP(sendToAnalytics);
    onLCP(sendToAnalytics);
    onTTFB(sendToAnalytics);
    onINP(sendToAnalytics);
  }).catch((error) => {
    console.warn('Failed to load web-vitals:', error);
  });
}


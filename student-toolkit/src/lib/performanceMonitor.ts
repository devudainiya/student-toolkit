import { analyticsEngine, CoreWebVitalMetric } from '../services/AnalyticsEngine';

export class PerformanceMonitorEngine {
  private isListening = false;

  public initRUM(): void {
    if (typeof window === 'undefined' || this.isListening) return;
    this.isListening = true;

    this.observeLCP();
    this.observeCLS();
    this.observeFID();
    this.observeTTFB();
  }

  private observeLCP(): void {
    try {
      const observer = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        const lastEntry = entries[entries.length - 1];
        if (lastEntry) {
          const lcpValue = lastEntry.startTime;
          const rating = lcpValue <= 2500 ? 'good' : lcpValue <= 4000 ? 'needs-improvement' : 'poor';
          analyticsEngine.trackCoreWebVital({ name: 'LCP', value: lcpValue, rating });
        }
      });
      observer.observe({ type: 'largest-contentful-paint', buffered: true });
    } catch {
      // Ignore if unsupported in environment
    }
  }

  private observeCLS(): void {
    try {
      let clsValue = 0;
      const observer = new PerformanceObserver((entryList) => {
        for (const entry of entryList.getEntries() as any[]) {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
          }
        }
        const rating = clsValue <= 0.1 ? 'good' : clsValue <= 0.25 ? 'needs-improvement' : 'poor';
        analyticsEngine.trackCoreWebVital({ name: 'CLS', value: clsValue, rating });
      });
      observer.observe({ type: 'layout-shift', buffered: true });
    } catch {
      // Ignore
    }
  }

  private observeFID(): void {
    try {
      const observer = new PerformanceObserver((entryList) => {
        const firstInput = entryList.getEntries()[0] as any;
        if (firstInput) {
          const fidValue = firstInput.processingStart - firstInput.startTime;
          const rating = fidValue <= 100 ? 'good' : fidValue <= 300 ? 'needs-improvement' : 'poor';
          analyticsEngine.trackCoreWebVital({ name: 'FID', value: fidValue, rating });
        }
      });
      observer.observe({ type: 'first-input', buffered: true });
    } catch {
      // Ignore
    }
  }

  private observeTTFB(): void {
    try {
      const navEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      if (navEntry) {
        const ttfbValue = navEntry.responseStart;
        const rating = ttfbValue <= 800 ? 'good' : ttfbValue <= 1800 ? 'needs-improvement' : 'poor';
        analyticsEngine.trackCoreWebVital({ name: 'TTFB', value: ttfbValue, rating });
      }
    } catch {
      // Ignore
    }
  }

  public preloadRouteAsset(path: string): void {
    if (typeof window === 'undefined') return;
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = path;
    document.head.appendChild(link);
  }
}

export const performanceMonitor = new PerformanceMonitorEngine();

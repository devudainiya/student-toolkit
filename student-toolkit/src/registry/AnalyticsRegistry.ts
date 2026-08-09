import { UsageAnalyticsEvent } from '../types';

export class AnalyticsRegistryEngine {
  private eventsLog: UsageAnalyticsEvent[] = [];
  private readonly STORAGE_KEY = 'student_toolkit_analytics_events';

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        this.eventsLog = JSON.parse(stored);
      }
    } catch {
      this.eventsLog = [];
    }
  }

  private saveToStorage(): void {
    try {
      // Keep last 100 events to manage quota
      const sliced = this.eventsLog.slice(-100);
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(sliced));
    } catch {
      // Ignore storage errors
    }
  }

  public track(action: string, toolId: string, category: string, label?: string, value?: number): void {
    const event: UsageAnalyticsEvent = {
      id: `evt_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      toolId,
      action,
      category,
      label,
      value,
      timestamp: Date.now(),
    };

    this.eventsLog.push(event);
    this.saveToStorage();

    // Log to console in dev mode
    if (typeof process !== 'undefined' && process.env?.NODE_ENV !== 'production') {
      console.log(`[AnalyticsRegistry] ${action} (${toolId}):`, { category, label, value });
    }
  }

  public trackToolView(toolId: string, category: string): void {
    this.track('view_tool', toolId, category);
  }

  public trackToolCalculation(toolId: string, category: string, details?: string): void {
    this.track('calculate', toolId, category, details);
  }

  public trackCopyOrExport(toolId: string, format: string): void {
    this.track('export_data', toolId, 'user_action', format);
  }

  public getEventsForTool(toolId: string): UsageAnalyticsEvent[] {
    return this.eventsLog.filter((evt) => evt.toolId === toolId);
  }

  public getTopUsedToolIds(): Array<{ toolId: string; count: number }> {
    const counts = new Map<string, number>();
    this.eventsLog.forEach((evt) => {
      counts.set(evt.toolId, (counts.get(evt.toolId) || 0) + 1);
    });

    return Array.from(counts.entries())
      .map(([toolId, count]) => ({ toolId, count }))
      .sort((a, b) => b.count - a.count);
  }
}

export const analyticsRegistry = new AnalyticsRegistryEngine();

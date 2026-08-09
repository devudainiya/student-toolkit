export class RateLimiter {
  private lastRequestTime = 0;
  private minIntervalMs = 1500; // 1.5 seconds between requests

  public async checkAndThrottle(): Promise<void> {
    const now = Date.now();
    const elapsed = now - this.lastRequestTime;
    if (elapsed < this.minIntervalMs) {
      const waitTime = this.minIntervalMs - elapsed;
      await new Promise((resolve) => setTimeout(resolve, waitTime));
    }
    this.lastRequestTime = Date.now();
  }
}

export const rateLimiter = new RateLimiter();

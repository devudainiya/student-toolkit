export interface AuditLogEntry {
  id: string;
  eventType: 'API_RATE_LIMIT_EXCEEDED' | 'FILE_VALIDATION_FAILED' | 'SUSPICIOUS_PAYLOAD' | 'AUTH_EVENT';
  severity: 'low' | 'medium' | 'high' | 'critical';
  details: string;
  timestamp: string;
  ipHash?: string;
}

class TokenBucketRateLimiter {
  private tokens: number;
  private maxTokens: number;
  private refillRate: number; // Tokens per second
  private lastRefill: number;

  constructor(maxTokens = 60, refillRate = 10) {
    this.maxTokens = maxTokens;
    this.tokens = maxTokens;
    this.refillRate = refillRate;
    this.lastRefill = Date.now();
  }

  public allowRequest(): boolean {
    const now = Date.now();
    const elapsedSeconds = (now - this.lastRefill) / 1000;
    this.tokens = Math.min(this.maxTokens, this.tokens + elapsedSeconds * this.refillRate);
    this.lastRefill = now;

    if (this.tokens >= 1) {
      this.tokens -= 1;
      return true;
    }
    return false;
  }
}

class SecurityEngine {
  private rateLimiter = new TokenBucketRateLimiter(50, 10);
  private auditLogs: AuditLogEntry[] = [];

  public checkRateLimit(): { allowed: boolean; remainingTokens: number } {
    const allowed = this.rateLimiter.allowRequest();
    if (!allowed) {
      this.logAudit({
        eventType: 'API_RATE_LIMIT_EXCEEDED',
        severity: 'medium',
        details: 'Token bucket rate limit triggered by client request burst.',
      });
    }
    return { allowed, remainingTokens: allowed ? 1 : 0 };
  }

  public validateUploadedFile(file: File): { isValid: boolean; error?: string } {
    const MAX_FILE_SIZE = 15 * 1024 * 1024; // 15MB
    const ALLOWED_MIME_TYPES = [
      'application/pdf',
      'image/jpeg',
      'image/png',
      'image/webp',
      'application/json',
      'text/plain',
      'text/csv',
    ];

    if (file.size > MAX_FILE_SIZE) {
      this.logAudit({
        eventType: 'FILE_VALIDATION_FAILED',
        severity: 'low',
        details: `File "${file.name}" exceeded max size limit (${(file.size / 1024 / 1024).toFixed(1)}MB > 15MB)`,
      });
      return { isValid: false, error: 'File size exceeds 15MB maximum safety threshold.' };
    }

    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      this.logAudit({
        eventType: 'FILE_VALIDATION_FAILED',
        severity: 'high',
        details: `File "${file.name}" had disallowed MIME type "${file.type}"`,
      });
      return { isValid: false, error: 'Unsupported file format. Please upload PDF, PNG, JPG, WEBP, or TXT.' };
    }

    return { isValid: true };
  }

  public sanitizeInput(input: string): string {
    return input
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;');
  }

  public logAudit(entry: Omit<AuditLogEntry, 'id' | 'timestamp'>): void {
    const fullEntry: AuditLogEntry = {
      ...entry,
      id: `audit_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
    };
    this.auditLogs.unshift(fullEntry);
    if (this.auditLogs.length > 100) this.auditLogs.pop();
  }

  public getAuditLogs(): AuditLogEntry[] {
    return this.auditLogs;
  }

  public generateCspHeader(): string {
    return [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.clarity.ms",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "img-src 'self' data: blob: https://images.unsplash.com https://pagead2.googlesyndication.com",
      "font-src 'self' https://fonts.gstatic.com",
      "connect-src 'self' https://www.google-analytics.com https://generativelanguage.googleapis.com",
      "frame-ancestors 'self'",
    ].join('; ');
  }
}

export const securityEngine = new SecurityEngine();

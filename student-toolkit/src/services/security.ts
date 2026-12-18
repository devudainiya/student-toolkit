/**
 * Enterprise Security & Authentication Utilities
 * Implements JWT management, CSRF Protection, XSS Sanitization, Rate Limiting & Session Hygiene
 */

export interface JWTPayload {
  userId: string;
  email: string;
  role: 'free' | 'registered' | 'premium' | 'admin' | 'superadmin';
  iat: number;
  exp: number;
  jti: string;
}

export interface SecurityPolicy {
  rateLimitWindowMs: number;
  maxRequestsPerWindow: number;
  csrfHeaderName: string;
  passwordMinLength: number;
  requireSpecialChar: boolean;
}

export const DEFAULT_SECURITY_POLICY: SecurityPolicy = {
  rateLimitWindowMs: 60 * 1000, // 1 minute
  maxRequestsPerWindow: 120, // 120 requests per min
  csrfHeaderName: 'X-CSRF-Token',
  passwordMinLength: 8,
  requireSpecialChar: true,
};

// --- 1. XSS Prevention & Input Sanitization ---
export function sanitizeInput(input: string): string {
  if (!input) return '';
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

// Cryptographically secure random token (replaces Math.random, which is predictable)
function secureRandomToken(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return 'csrf_' + Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

// --- 2. CSRF Protection Engine ---
let memoryCsrfToken = '';

export const csrfEngine = {
  getToken(): string {
    if (!memoryCsrfToken) {
      memoryCsrfToken = secureRandomToken();
      try {
        sessionStorage.setItem('st_csrf_token', memoryCsrfToken);
      } catch {
        // Fallback to memory
      }
    }
    return memoryCsrfToken;
  },

  verifyToken(token: string): boolean {
    if (!token) return false;
    const currentToken = this.getToken();
    return token === currentToken;
  },

  refreshToken(): string {
    memoryCsrfToken = secureRandomToken();
    try {
      sessionStorage.setItem('st_csrf_token', memoryCsrfToken);
    } catch {
      // ignore
    }
    return memoryCsrfToken;
  },
};

// --- 3. Client-Side Rate Limiter ---
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(
  key: string = 'global',
  maxRequests: number = DEFAULT_SECURITY_POLICY.maxRequestsPerWindow,
  windowMs: number = DEFAULT_SECURITY_POLICY.rateLimitWindowMs
): { allowed: boolean; remaining: number; resetInMs: number } {
  const now = Date.now();
  const entry = rateLimitMap.get(key);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: maxRequests - 1, resetInMs: windowMs };
  }

  if (entry.count >= maxRequests) {
    return { allowed: false, remaining: 0, resetInMs: entry.resetAt - now };
  }

  entry.count += 1;
  return { allowed: true, remaining: maxRequests - entry.count, resetInMs: entry.resetAt - now };
}

// --- 4. DEMO ONLY: simulated JWT. NOT secure (unsigned). Never use it to protect anything. ---
export const jwtEngine = {
  encodeToken(payload: Omit<JWTPayload, 'iat' | 'exp' | 'jti'>, expiresInSeconds: number = 3600): string {
    const iat = Math.floor(Date.now() / 1000);
    const exp = iat + expiresInSeconds;
    const jti = Math.random().toString(36).substring(2, 10);

    const fullPayload: JWTPayload = { ...payload, iat, exp, jti };
    const header = { alg: 'HS256', typ: 'JWT' };

    const b64Header = btoa(JSON.stringify(header));
    const b64Payload = btoa(JSON.stringify(fullPayload));
    const dummySignature = btoa(`${b64Header}.${b64Payload}.st_secret_key`);

    return `${b64Header}.${b64Payload}.${dummySignature}`;
  },

  decodeToken(token: string): JWTPayload | null {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) return null;
      const payloadStr = atob(parts[1]);
      const payload = JSON.parse(payloadStr) as JWTPayload;

      const now = Math.floor(Date.now() / 1000);
      if (payload.exp && payload.exp < now) {
        return null; // Expired token
      }

      return payload;
    } catch {
      return null;
    }
  },

  generateRefreshToken(userId: string): string {
    return `rt_${userId}_${Math.random().toString(36).substring(2)}_${Date.now()}`;
  },
};

// --- 5. Password Strength Validation ---
export function validatePassword(password: string): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (password.length < DEFAULT_SECURITY_POLICY.passwordMinLength) {
    errors.push(`Password must be at least ${DEFAULT_SECURITY_POLICY.passwordMinLength} characters long.`);
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter.');
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number.');
  }
  if (DEFAULT_SECURITY_POLICY.requireSpecialChar && !/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Password must contain at least one special character (!@#$%^&*).');
  }
  return { valid: errors.length === 0, errors };
}

interface RateLimitRecord {
  count: number;
  resetTime: number;
}

// In-memory store (Note: In a multi-instance production environment, use Redis)
const rateLimits = new Map<string, RateLimitRecord>();

/**
 * Basic in-memory rate limiter.
 * @param identifier IP or User ID
 * @param limit Max requests
 * @param windowMs Time window in milliseconds
 * @returns boolean - true if allowed, false if rate limited
 */
export function checkRateLimit(identifier: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const record = rateLimits.get(identifier);

  if (!record || now > record.resetTime) {
    rateLimits.set(identifier, {
      count: 1,
      resetTime: now + windowMs,
    });
    return true;
  }

  if (record.count >= limit) {
    return false; // Rate limit exceeded
  }

  record.count += 1;
  return true;
}

// Memory cleanup for long-running processes
if (typeof setInterval !== 'undefined') {
  setInterval(() => {
    const now = Date.now();
    rateLimits.forEach((record, key) => {
      if (now > record.resetTime) {
        rateLimits.delete(key);
      }
    });
  }, 60 * 1000); // cleanup every minute
}

export type CircuitState = 'CLOSED' | 'OPEN' | 'HALF_OPEN';

export interface CircuitBreakerOptions {
  failureThreshold?: number; // How many consecutive failures before opening (default: 5)
  resetTimeoutMs?: number;   // How long to wait in OPEN state before HALF_OPEN (default: 30000)
  requestTimeoutMs?: number; // Max time a single request can take (default: 10000)
  maxConcurrent?: number;    // Max concurrent requests allowed (default: 50)
}

export class CircuitBreakerError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CircuitBreakerError';
  }
}

export class CircuitBreaker {
  private failureThreshold: number;
  private resetTimeoutMs: number;
  private requestTimeoutMs: number;
  private maxConcurrent: number;

  private state: CircuitState = 'CLOSED';
  private failureCount = 0;
  private nextAttempt = 0;
  private inFlight = 0;

  constructor(public name: string, options: CircuitBreakerOptions = {}) {
    this.failureThreshold = options.failureThreshold || 5;
    this.resetTimeoutMs = options.resetTimeoutMs || 30000;
    this.requestTimeoutMs = options.requestTimeoutMs || 10000;
    this.maxConcurrent = options.maxConcurrent || 50;
  }

  public async execute<T>(action: () => Promise<T>): Promise<T> {
    if (this.state === 'OPEN') {
      if (Date.now() > this.nextAttempt) {
        this.state = 'HALF_OPEN';
      } else {
        throw new CircuitBreakerError(`[${this.name}] Circuit is OPEN. Fast-failing request.`);
      }
    }

    if (this.inFlight >= this.maxConcurrent) {
      throw new CircuitBreakerError(`[${this.name}] Concurrency limit reached (${this.maxConcurrent}). Fast-failing request.`);
    }

    this.inFlight++;
    
    let timer: NodeJS.Timeout;
    
    const timeoutPromise = new Promise<never>((_, reject) => {
      timer = setTimeout(() => {
        reject(new CircuitBreakerError(`[${this.name}] Request timed out after ${this.requestTimeoutMs}ms`));
      }, this.requestTimeoutMs);
    });

    try {
      const result = await Promise.race([action(), timeoutPromise]);
      
      // On success, reset failures if we were half-open
      if (this.state === 'HALF_OPEN') {
        this.state = 'CLOSED';
        this.failureCount = 0;
      }
      
      return result as T;
    } catch (error: any) {
      this.failureCount++;
      if (this.failureCount >= this.failureThreshold) {
        this.state = 'OPEN';
        this.nextAttempt = Date.now() + this.resetTimeoutMs;
        console.error(`[${this.name}] Circuit breaker TRIPPED! Opening for ${this.resetTimeoutMs}ms.`);
      }
      throw error;
    } finally {
      this.inFlight--;
      clearTimeout(timer!);
    }
  }

  public getState() {
    return this.state;
  }
}

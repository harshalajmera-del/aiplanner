import type { ProviderConfig } from './contracts.js';
export class CircuitBreaker {
  private failures = 0;
  private openedAt = 0;
  constructor(private readonly threshold: number, private readonly cooldownMs: number) {}
  canRequest(): boolean { return this.failures < this.threshold || Date.now() - this.openedAt > this.cooldownMs; }
  recordSuccess(): void { this.failures = 0; this.openedAt = 0; }
  recordFailure(): void { this.failures += 1; if (this.failures >= this.threshold) this.openedAt = Date.now(); }
}
export async function resilient<T>(config: ProviderConfig, breaker: CircuitBreaker, signal: AbortSignal, operation: (signal: AbortSignal) => Promise<T>): Promise<T> {
  if (!breaker.canRequest()) throw new Error(`${config.name} circuit breaker is open`);
  let lastError: Error = new Error(`${config.name} failed`);
  for (let attempt = 0; attempt <= config.retries; attempt += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), config.timeoutMs);
    const abortForwarder = () => controller.abort();
    signal.addEventListener('abort', abortForwarder, { once: true });
    try { const value = await operation(controller.signal); breaker.recordSuccess(); return value; }
    catch (error) { lastError = error instanceof Error ? error : new Error(String(error)); breaker.recordFailure(); if (attempt < config.retries) await new Promise(resolve => setTimeout(resolve, config.backoffMs * 2 ** attempt)); }
    finally { clearTimeout(timeout); signal.removeEventListener('abort', abortForwarder); }
  }
  throw lastError;
}
export function assertNotAborted(signal: AbortSignal): void { if (signal.aborted) throw new Error('request aborted'); }

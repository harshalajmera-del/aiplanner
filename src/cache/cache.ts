import type { ServiceName } from '../types/travel.js';
export const cacheTtlMs: Readonly<Record<ServiceName | 'destination', number>> = { flights: 300000, hotels: 300000, activities: 300000, weather: 1200000, maps: 86400000, restaurants: 3600000, currency: 1800000, visa: 86400000, events: 3600000, destination: 86400000 };
interface Entry<T> { expiresAt: number; value: T; }
export class TtlCache {
  private readonly entries = new Map<string, Entry<unknown>>();
  get<T>(key: string): T | undefined { const entry = this.entries.get(key); if (!entry) return undefined; if (entry.expiresAt < Date.now()) { this.entries.delete(key); return undefined; } return entry.value as T; }
  set<T>(key: string, value: T, ttlMs: number): void { this.entries.set(key, { value, expiresAt: Date.now() + ttlMs }); }
  clear(): void { this.entries.clear(); }
}
export function cacheKey(parts: readonly string[]): string { return parts.map(part => encodeURIComponent(part)).join(':'); }

import type { WeatherKind } from '@/types/travel';
export function WeatherScene({ weather }: { weather?: WeatherKind }) { return <div aria-hidden="true" className={`pointer-events-none fixed inset-0 opacity-80 weather-${weather ?? 'night'}`} />; }

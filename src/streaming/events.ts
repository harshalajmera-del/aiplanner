import type { ServiceName, UnifiedTravelContext, Itinerary } from '../types/travel.js';
export type StreamEvent = { type: 'status'; service: ServiceName | 'ai'; message: string } | { type: 'service-result'; service: ServiceName; provider: string; count: number } | { type: 'service-error'; service: ServiceName; provider: string; message: string } | { type: 'context'; context: UnifiedTravelContext } | { type: 'itinerary'; itinerary: Itinerary };
export type StreamSink = (event: StreamEvent) => void;

import type { UnifiedTravelContext } from '../types/travel.js';
export function buildItineraryPrompt(context: UnifiedTravelContext): string { return `Generate an itinerary only from this normalized context. If a category is empty, say it is unavailable and do not invent options. Context: ${JSON.stringify(context)}`; }

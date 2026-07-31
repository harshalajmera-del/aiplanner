import type { TravelRequest } from '../types/travel.js';
import { createDefaultRegistry } from '../providers/registry.js';
import { RealTimeAIOrchestrationEngine } from '../orchestrator/RealTimeAIOrchestrationEngine.js';
const registry = createDefaultRegistry();
export async function search_flights(request: TravelRequest) { return (await Promise.all(registry.flights.map(provider => provider.searchFlights(request, { signal: new AbortController().signal, requestId: request.requestId })))).flat(); }
export async function search_hotels(request: TravelRequest) { return (await Promise.all(registry.hotels.map(provider => provider.searchHotels(request, { signal: new AbortController().signal, requestId: request.requestId })))).flat(); }
export async function search_activities(request: TravelRequest) { return (await Promise.all(registry.activities.map(provider => provider.searchActivities(request, { signal: new AbortController().signal, requestId: request.requestId })))).flat(); }
export async function weather_lookup(request: TravelRequest) { return registry.weather.current(request, { signal: new AbortController().signal, requestId: request.requestId }); }
export async function maps_search(query: string) { return registry.maps.searchPlaces(query, { signal: new AbortController().signal, requestId: crypto.randomUUID() }); }
export async function restaurant_search(request: TravelRequest) { return (await Promise.all(registry.restaurants.map(provider => provider.searchRestaurants(request, { signal: new AbortController().signal, requestId: request.requestId })))).flat(); }
export async function currency_convert(amount: number, base: string, quote: string) { return registry.currency.convert(amount, base, quote, { signal: new AbortController().signal, requestId: crypto.randomUUID() }); }
export async function visa_lookup(request: TravelRequest) { return registry.visa.requirements(request, { signal: new AbortController().signal, requestId: request.requestId }); }
export async function events_lookup(request: TravelRequest) { return registry.events.searchEvents(request, { signal: new AbortController().signal, requestId: request.requestId }); }
export async function travel_context(request: TravelRequest) { const events: unknown[] = []; await new RealTimeAIOrchestrationEngine(registry).plan(request, event => events.push(event)); return events.find(event => typeof event === 'object' && event !== null && 'type' in event && event.type === 'context'); }
export async function generate_itinerary(request: TravelRequest) { const events: unknown[] = []; await new RealTimeAIOrchestrationEngine(registry).plan(request, event => events.push(event)); return events.find(event => typeof event === 'object' && event !== null && 'type' in event && event.type === 'itinerary'); }

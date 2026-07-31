# Real-Time AI Orchestration Engine

This repository now includes a typed orchestration layer for Aria AI Travel Planner. It is designed so UI code depends only on normalized travel objects, never provider-specific payloads.

## Request flow

1. `IntentDetector` determines required services from the user request.
2. `RealTimeAIOrchestrationEngine` starts every required service concurrently with `Promise.all`.
3. Providers run behind independent interfaces and resilience wrappers with timeout, retries, exponential backoff, abort propagation, and circuit breakers.
4. Results are normalized before reaching `TravelContextBuilder`.
5. `UnifiedTravelContext` is emitted to downstream LLM/itinerary generation.
6. Streaming events report progress, partial service completion, isolated errors, final context, and final itinerary.

## No fabrication policy

The itinerary generator only uses `UnifiedTravelContext`. Empty provider results stay empty and produce warnings rather than invented hotel, restaurant, activity, flight, map, visa, currency, weather, or event facts.

## Provider replacement

Replace providers by implementing the relevant interface in `src/providers/contracts.ts` and registering it in `src/providers/registry.ts`. No UI or context-builder changes are required.

## Cache policy

Service TTLs live in `src/cache/cache.ts`: flights and hotels 5 minutes, weather 20 minutes, currency 30 minutes, maps and destination-style lookups 24 hours, and events 1 hour.

## MCP tool surface

`src/services/mcpTools.ts` exports the requested tool functions: `search_flights`, `search_hotels`, `search_activities`, `weather_lookup`, `maps_search`, `restaurant_search`, `currency_convert`, `visa_lookup`, `events_lookup`, `travel_context`, and `generate_itinerary`.

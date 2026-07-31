import test from 'node:test';
import assert from 'node:assert/strict';
import { RealTimeAIOrchestrationEngine } from '../dist/orchestrator/RealTimeAIOrchestrationEngine.js';
import { createDefaultRegistry } from '../dist/providers/registry.js';
import { hotelNormalizer } from '../dist/normalizers/normalizers.js';

const request = { requestId: 'test-1', destination: 'Portugal', country: 'Portugal', startDate: '2026-09-10', endDate: '2026-09-12', budget: 2000, currency: 'USD', includeFlights: true, profile: { origin: 'NYC', passportCountry: 'US', travelers: 2, travelerType: 'Couple', interests: ['culture'], dietaryPreferences: ['vegetarian'] } };

test('orchestrator streams status before final itinerary and builds normalized context', async () => {
  const events = [];
  await new RealTimeAIOrchestrationEngine(createDefaultRegistry()).plan(request, event => events.push(event));
  assert.equal(events[0].type, 'status');
  assert.ok(events.some(event => event.type === 'service-result' && event.service === 'hotels'));
  const contextEvent = events.find(event => event.type === 'context');
  assert.ok(contextEvent);
  assert.equal(contextEvent.context.hotels.length, 3);
  assert.equal(contextEvent.context.flights.length, 3);
  const itineraryEvent = events.find(event => event.type === 'itinerary');
  assert.ok(itineraryEvent);
  assert.match(itineraryEvent.itinerary.days[0].summary, /normalized/);
});

test('normalizers expose provider-independent objects', () => {
  const hotel = { id: 'h1', provider: 'Provider', name: 'Hotel', location: { lat: 1, lng: 2 }, pricePerNight: { amount: 1, currency: 'USD' }, taxes: { amount: 0, currency: 'USD' }, cancellation: 'policy', amenities: [], nearbyAttractions: [], pros: [], cons: [], recommendationReason: 'reason' };
  assert.deepEqual(hotelNormalizer.normalize(hotel), hotel);
});

test('provider failures are isolated', async () => {
  const registry = createDefaultRegistry();
  const failingHotels = [{ ...registry.hotels[0], searchHotels: async () => { throw new Error('hotel outage'); } }];
  const events = [];
  await new RealTimeAIOrchestrationEngine({ ...registry, hotels: failingHotels }).plan(request, event => events.push(event));
  assert.ok(events.some(event => event.type === 'service-error' && event.service === 'hotels'));
  assert.ok(events.some(event => event.type === 'itinerary'));
});

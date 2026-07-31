import type { ProviderRegistry } from '../providers/registry.js';
import type { ProviderCallOptions } from '../providers/contracts.js';
import type { NormalizedActivity, NormalizedEvent, NormalizedFlight, NormalizedHotel, NormalizedPlace, NormalizedRestaurant, NormalizedRoute, ServiceName, TravelRequest } from '../types/travel.js';
import type { StreamSink } from '../streaming/events.js';
import { TtlCache, cacheKey, cacheTtlMs } from '../cache/cache.js';
import { IntentDetector } from './IntentDetector.js';
import { TravelContextBuilder } from '../context/TravelContextBuilder.js';
import type { ContextParts } from '../context/TravelContextBuilder.js';
import { ItineraryGenerator } from '../llm/ItineraryGenerator.js';
export class RealTimeAIOrchestrationEngine {
  private readonly cache = new TtlCache(); private readonly intents = new IntentDetector(); private readonly builder = new TravelContextBuilder(); private readonly generator = new ItineraryGenerator();
  constructor(private readonly providers: ProviderRegistry) {}
  async plan(request: TravelRequest, emit: StreamSink, signal: AbortSignal = new AbortController().signal): Promise<void> {
    const services = this.intents.requiredServices(request); const warnings: string[] = [];
    const options: ProviderCallOptions = { signal, requestId: request.requestId };
    emit({ type: 'status', service: 'ai', message: 'Detecting intent and selecting live services.' });
    const tasks: Promise<ServiceBundle>[] = services.map(service => this.runService(service, request, options, emit).catch(error => { const message = error instanceof Error ? error.message : String(error); warnings.push(`Unable to retrieve ${service} right now.`); emit({ type: 'service-error', service, provider: 'all', message }); return { service, data: [] as readonly unknown[] } satisfies ServiceBundle; }));
    const settled = await Promise.all(tasks);
    const flights = this.collect<NormalizedFlight>(settled, 'flights'); const hotels = this.collect<NormalizedHotel>(settled, 'hotels'); const activities = this.collect<NormalizedActivity>(settled, 'activities'); const places = this.collect<NormalizedPlace>(settled, 'maps'); const routes = settled.flatMap(result => result.service === 'maps' ? result.routes ?? [] : []) as readonly NormalizedRoute[]; const restaurants = this.collect<NormalizedRestaurant>(settled, 'restaurants'); const events = this.collect<NormalizedEvent>(settled, 'events');
    const weather = settled.find(result => result.service === 'weather')?.weather; const currency = settled.find(result => result.service === 'currency')?.currency; const visa = settled.find(result => result.service === 'visa')?.visa;
    emit({ type: 'status', service: 'ai', message: 'Creating itinerary from normalized context only.' });
    const parts: ContextParts = { flights, hotels, activities, places, routes, restaurants, events, warnings }; if (weather) parts.weather = weather; if (currency) parts.currency = currency; if (visa) parts.visa = visa; const context = this.builder.build(request, parts);
    emit({ type: 'context', context }); emit({ type: 'itinerary', itinerary: this.generator.generate(context) });
  }
  private collect<T>(results: readonly ServiceBundle[], service: ServiceName): readonly T[] { return results.filter(result => result.service === service).flatMap(result => result.data) as readonly T[]; }
  private async runService(service: ServiceName, request: TravelRequest, options: ProviderCallOptions, emit: StreamSink): Promise<ServiceBundle> {
    const key = cacheKey([service, request.destination, request.startDate ?? '', request.endDate ?? '', request.currency]); const cached = this.cache.get<ServiceBundle>(key); if (cached) { emit({ type: 'status', service, message: `Using cached ${service}.` }); return cached; }
    emit({ type: 'status', service, message: `Searching ${service}...` });
    let bundle: ServiceBundle;
    if (service === 'flights') bundle = { service, data: (await Promise.all(this.providers.flights.map(provider => provider.searchFlights(request, options)))).flat() };
    else if (service === 'hotels') bundle = { service, data: (await Promise.all(this.providers.hotels.map(provider => provider.searchHotels(request, options)))).flat() };
    else if (service === 'activities') bundle = { service, data: (await Promise.all(this.providers.activities.map(provider => provider.searchActivities(request, options)))).flat() };
    else if (service === 'weather') bundle = { service, data: [], weather: await this.providers.weather.current(request, options) };
    else if (service === 'maps') { const point = await this.providers.maps.geocode(request.destination, options); const places = await this.providers.maps.nearby(point, options); const modes: readonly import('../types/travel.js').TransportMode[] = ['walking', 'transit', 'driving']; const routes = await Promise.all(modes.map(mode => this.providers.maps.routes(point, point, mode, options))); bundle = { service, data: places, routes }; }
    else if (service === 'restaurants') bundle = { service, data: (await Promise.all(this.providers.restaurants.map(provider => provider.searchRestaurants(request, options)))).flat() };
    else if (service === 'currency') bundle = { service, data: [], currency: await this.providers.currency.exchangeRate(request.currency, 'EUR', options) };
    else if (service === 'visa') bundle = { service, data: [], visa: await this.providers.visa.requirements(request, options) };
    else bundle = { service, data: await this.providers.events.searchEvents(request, options) };
    this.cache.set(key, bundle, cacheTtlMs[service]); emit({ type: 'service-result', service, provider: 'normalized', count: bundle.data.length }); return bundle;
  }
}
interface ServiceBundle { service: ServiceName; data: readonly unknown[]; weather?: import('../types/travel.js').NormalizedWeather; routes?: readonly NormalizedRoute[]; currency?: import('../types/travel.js').NormalizedCurrency; visa?: import('../types/travel.js').NormalizedVisa; }

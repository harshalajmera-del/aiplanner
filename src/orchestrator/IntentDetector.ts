import type { ServiceName, TravelRequest } from '../types/travel.js';
export class IntentDetector { requiredServices(request: TravelRequest): readonly ServiceName[] { const services: ServiceName[] = ['weather', 'maps', 'hotels', 'activities', 'restaurants', 'events', 'currency', 'visa']; if (request.includeFlights) services.push('flights'); return services; } }

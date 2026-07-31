export type ServiceName = 'flights' | 'hotels' | 'activities' | 'weather' | 'maps' | 'restaurants' | 'currency' | 'visa' | 'events';
export type ProviderStatus = 'fulfilled' | 'failed' | 'skipped';
export type TransportMode = 'walking' | 'driving' | 'transit';

export interface TravelerProfile { origin?: string; passportCountry?: string; travelers: number; travelerType?: string; interests: readonly string[]; dietaryPreferences: readonly string[]; }
export interface TravelRequest { requestId: string; destination: string; country?: string; startDate?: string; endDate?: string; budget?: number; currency: string; profile: TravelerProfile; includeFlights: boolean; }
export interface Money { amount: number; currency: string; }
export interface GeoPoint { lat: number; lng: number; }
export interface NormalizedFlight { id: string; provider: string; origin: string; destination: string; departureTime: string; arrivalTime: string; price: Money; fareRulesAvailable: boolean; baggageIncluded: string; }
export interface NormalizedHotel { id: string; provider: string; name: string; imageUrl?: string; location: GeoPoint; pricePerNight: Money; taxes: Money; cancellation: string; amenities: readonly string[]; rating?: number; neighborhood?: string; walkability?: number; nearbyAttractions: readonly string[]; pros: readonly string[]; cons: readonly string[]; recommendationReason: string; }
export interface NormalizedActivity { id: string; provider: string; name: string; location: GeoPoint; price: Money; durationMinutes: number; availability: readonly string[]; rating?: number; categories: readonly string[]; }
export interface NormalizedWeather { provider: string; current: string; temperatureC: number; daily: readonly WeatherDay[]; alerts: readonly string[]; }
export interface WeatherDay { date: string; condition: 'sunny' | 'rain' | 'storm' | 'heat' | 'cold' | 'cloudy'; highC: number; lowC: number; precipitationChance: number; }
export interface NormalizedPlace { id: string; provider: string; name: string; location: GeoPoint; category: string; }
export interface NormalizedRoute { provider: string; from: string; to: string; mode: TransportMode; distanceMeters: number; durationMinutes: number; polyline?: string; }
export interface NormalizedRestaurant { id: string; provider: string; name: string; location: GeoPoint; rating?: number; cuisine: readonly string[]; priceLevel?: number; openingHours: readonly string[]; walkingDistanceMeters?: number; tags: readonly string[]; }
export interface NormalizedCurrency { provider: string; base: string; quote: string; rate: number; asOf: string; }
export interface NormalizedVisa { provider: string; passportCountry: string; destinationCountry: string; requirements: readonly string[]; passportRules: readonly string[]; entryRestrictions: readonly string[]; }
export interface NormalizedEvent { id: string; provider: string; name: string; category: 'festival' | 'market' | 'concert' | 'sports' | 'food-fair'; startsAt: string; endsAt: string; location: GeoPoint; }
export interface ProviderResult<T> { service: ServiceName; provider: string; status: ProviderStatus; data: readonly T[]; message?: string; latencyMs: number; }
export interface UnifiedTravelContext { request: TravelRequest; flights: readonly NormalizedFlight[]; hotels: readonly NormalizedHotel[]; activities: readonly NormalizedActivity[]; weather?: NormalizedWeather; places: readonly NormalizedPlace[]; routes: readonly NormalizedRoute[]; restaurants: readonly NormalizedRestaurant[]; currency?: NormalizedCurrency; visa?: NormalizedVisa; events: readonly NormalizedEvent[]; warnings: readonly string[]; generatedAt: string; }
export interface ItineraryDay { date?: string; summary: string; weatherAdjustment?: string; breakfast?: NormalizedRestaurant; lunch?: NormalizedRestaurant; dinner?: NormalizedRestaurant; coffee?: NormalizedRestaurant; activities: readonly NormalizedActivity[]; events: readonly NormalizedEvent[]; routes: readonly NormalizedRoute[]; estimatedCost: Money; }
export interface Itinerary { title: string; destination: string; basedOnContextGeneratedAt: string; days: readonly ItineraryDay[]; warnings: readonly string[]; }

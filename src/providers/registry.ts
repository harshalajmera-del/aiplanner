import type { ActivityProvider, CurrencyProvider, EventsProvider, FlightProvider, HotelProvider, MapsProvider, RestaurantProvider, VisaProvider, WeatherProvider } from './contracts.js';
import { AmadeusFlightProvider } from './flights/AmadeusFlightProvider.js';
import { DuffelFlightProvider } from './flights/DuffelFlightProvider.js';
import { TravelportFlightProvider } from './flights/TravelportFlightProvider.js';
import { HotelbedsProvider, ExpediaProvider, BookingProvider } from './hotels/MockHotelProviders.js';
import { ViatorProvider, HeadoutProvider, GetYourGuideProvider } from './activities/MockActivityProviders.js';
import { MockWeatherProvider } from './weather/MockWeatherProvider.js';
import { MockMapsProvider } from './maps/MockMapsProvider.js';
import { MockRestaurantProvider } from './restaurants/MockRestaurantProvider.js';
import { MockCurrencyProvider } from './currency/MockCurrencyProvider.js';
import { MockVisaProvider } from './visa/MockVisaProvider.js';
import { MockEventsProvider } from './events/MockEventsProvider.js';
export interface ProviderRegistry { flights: readonly FlightProvider[]; hotels: readonly HotelProvider[]; activities: readonly ActivityProvider[]; weather: WeatherProvider; maps: MapsProvider; restaurants: readonly RestaurantProvider[]; currency: CurrencyProvider; visa: VisaProvider; events: EventsProvider; }
export function createDefaultRegistry(): ProviderRegistry { return { flights: [new AmadeusFlightProvider(), new DuffelFlightProvider(), new TravelportFlightProvider()], hotels: [new HotelbedsProvider(), new ExpediaProvider(), new BookingProvider()], activities: [new ViatorProvider(), new HeadoutProvider(), new GetYourGuideProvider()], weather: new MockWeatherProvider(), maps: new MockMapsProvider(), restaurants: [new MockRestaurantProvider()], currency: new MockCurrencyProvider(), visa: new MockVisaProvider(), events: new MockEventsProvider() }; }

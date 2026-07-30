import type { NormalizedActivity, NormalizedCurrency, NormalizedEvent, NormalizedFlight, NormalizedHotel, NormalizedPlace, NormalizedRestaurant, NormalizedRoute, NormalizedVisa, NormalizedWeather } from '../types/travel.js';
export interface Normalizer<T> { normalize(input: T): T; }
const passthrough = <T>(): Normalizer<T> => ({ normalize: (input: T): T => input });
export const flightNormalizer = passthrough<NormalizedFlight>();
export const hotelNormalizer = passthrough<NormalizedHotel>();
export const activityNormalizer = passthrough<NormalizedActivity>();
export const weatherNormalizer = passthrough<NormalizedWeather>();
export const placeNormalizer = passthrough<NormalizedPlace>();
export const routeNormalizer = passthrough<NormalizedRoute>();
export const restaurantNormalizer = passthrough<NormalizedRestaurant>();
export const currencyNormalizer = passthrough<NormalizedCurrency>();
export const visaNormalizer = passthrough<NormalizedVisa>();
export const eventNormalizer = passthrough<NormalizedEvent>();

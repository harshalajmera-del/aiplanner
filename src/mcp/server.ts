import { destinationCatalog, findDestination } from '@/features/destinations/catalog';
import { planItinerary, regenerateDay } from '@/features/itinerary/planner';
import { searchFlights } from '@/features/flights/recommendations';
import { searchHotels } from '@/features/hotels/recommendations';
import { searchActivities } from '@/features/activities/recommendations';
import { weatherAdvice } from '@/features/weather/engine';
import type { DayPlan, TravelerMemory, WeatherKind } from '@/types/travel';

export const mcpTools = {
  suggest_destinations: (query: string) => destinationCatalog.filter(item => item.name.toLowerCase().includes(query.toLowerCase()) || item.summary.toLowerCase().includes(query.toLowerCase())),
  plan_itinerary: (memory: TravelerMemory) => planItinerary(memory),
  regenerate_day: (day: DayPlan, instruction: string) => regenerateDay(day, instruction),
  search_flights: (memory: TravelerMemory) => searchFlights(memory),
  search_hotels: (memory: TravelerMemory) => searchHotels(memory),
  search_activities: (memory: TravelerMemory) => searchActivities(planItinerary(memory)),
  weather_lookup: (kind: WeatherKind) => weatherAdvice[kind],
  destination_information: (name: string) => findDestination(name),
  hotel_recommendations: (memory: TravelerMemory) => searchHotels(memory),
  restaurant_recommendations: (memory: TravelerMemory) => ['Chef-led neighborhood bistro', 'Market counter with seasonal plates', 'Local wine bar'],
  route_planner: () => ({ walking: 'Cluster stops by neighborhood', driving: 'Use taxis only for cross-town transfers', metro: 'Prefer metro for predictable timing' }),
  packing_assistant: (weather: WeatherKind) => ({ advice: weatherAdvice[weather], essentials: ['Comfortable shoes', 'Portable charger', 'Reusable bottle'] }),
  budget_optimizer: (memory: TravelerMemory) => ({ strategy: memory.budget === '$' ? 'Shift hotels outward and keep signature experiences.' : 'Protect location, comfort, and timed-entry convenience.' }),
  visa_information: (passport: string, destination: string) => ({ passport, destination, disclaimer: 'Mock visa guidance for planning only; verify with official government sources before booking.' }),
  currency_converter: (amount: number, from: string, to: string) => ({ amount, from, to, estimate: amount * 0.91, disclaimer: 'Mock conversion rate for development.' }),
  local_transport: () => ['Metro', 'Rideshare', 'Walking routes', 'Private transfer estimate'],
  travel_alerts: () => ['Mock alert: check weather and local advisories 72 hours before departure.']
};

export type McpToolName = keyof typeof mcpTools;

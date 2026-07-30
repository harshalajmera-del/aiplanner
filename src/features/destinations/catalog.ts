import type { Destination } from '@/types/travel';

export const destinationCatalog: Destination[] = [
  { id: 'europe', name: 'Europe', kind: 'continent', emoji: '🇪🇺', summary: 'A broad canvas of culture, food, rail journeys, and iconic cities.', weather: 'cloudy', specific: false, options: ['Portugal', 'Italy', 'France', 'Spain'], coordinates: [48.8566, 2.3522] },
  { id: 'portugal', name: 'Portugal', kind: 'country', emoji: '🇵🇹', summary: 'Atlantic coastline, soulful cities, wine country, and island escapes.', weather: 'sunny', specific: false, options: ['Lisbon', 'Porto', 'Algarve', 'Madeira', 'Douro Valley', 'Sintra'], coordinates: [39.3999, -8.2245] },
  { id: 'japan', name: 'Japan', kind: 'country', emoji: '🇯🇵', summary: 'Temples, bullet trains, food rituals, neon nights, and mountain onsens.', weather: 'night', specific: false, options: ['Tokyo', 'Kyoto', 'Osaka', 'Hokkaido', 'Okinawa'], coordinates: [36.2048, 138.2529] },
  { id: 'california', name: 'California', kind: 'state', emoji: '🌉', summary: 'Coastal drives, national parks, wine valleys, and design-led cities.', weather: 'sunny', specific: false, options: ['San Francisco', 'Los Angeles', 'Napa Valley', 'San Diego', 'Yosemite'], coordinates: [36.7783, -119.4179] },
  { id: 'goa', name: 'Goa', kind: 'region', emoji: '🏝️', summary: 'Beach villages, Portuguese heritage, seafood, and boutique resorts.', weather: 'rain', specific: true, coordinates: [15.2993, 74.124], parent: 'India' },
  { id: 'lisbon', name: 'Lisbon', kind: 'city', emoji: '🏛️', summary: 'Tile-lined hills, viewpoints, seafood, design hotels, and tram rides.', weather: 'sunny', specific: true, coordinates: [38.7223, -9.1393], parent: 'Portugal' },
  { id: 'porto', name: 'Porto', kind: 'city', emoji: '🍷', summary: 'Riverside charm, port lodges, tiled stations, and day trips to Douro.', weather: 'rain', specific: true, coordinates: [41.1579, -8.6291], parent: 'Portugal' },
  { id: 'algarve', name: 'Algarve', kind: 'region', emoji: '🏖️', summary: 'Golden cliffs, sea caves, slow beach towns, and family resorts.', weather: 'wind', specific: true, coordinates: [37.0179, -7.9308], parent: 'Portugal' },
  { id: 'madeira', name: 'Madeira', kind: 'island', emoji: '🌿', summary: 'Levada walks, mountain sunrises, botanical gardens, and ocean pools.', weather: 'fog', specific: true, coordinates: [32.7607, -16.9595], parent: 'Portugal' },
  { id: 'tokyo', name: 'Tokyo', kind: 'city', emoji: '🗼', summary: 'Design hotels, tiny restaurants, temples, galleries, and late-night neighborhoods.', weather: 'night', specific: true, coordinates: [35.6762, 139.6503], parent: 'Japan' }
];

export function findDestination(input: string) {
  const normalized = input.toLowerCase();
  return destinationCatalog.find(destination => normalized.includes(destination.name.toLowerCase()));
}

export function childDestinations(destination: Destination) {
  return destination.options?.map(name => destinationCatalog.find(item => item.name === name)).filter(Boolean) as Destination[] | undefined;
}

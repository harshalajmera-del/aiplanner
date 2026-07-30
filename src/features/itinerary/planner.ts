import type { DayPlan, Itinerary, TravelerMemory } from '@/types/travel';
import { weatherForDate } from '@/features/weather/engine';

const transportDisclaimer = 'Transportation recommendations are provided only for planning purposes. Flights, trains, buses, ferries, taxis and local transport are NOT included in the package and must be booked separately.';

export function planItinerary(memory: TravelerMemory): Itinerary | undefined {
  if (!memory.destination?.specific || !memory.origin || !memory.duration || !memory.travelers || !memory.budget) return undefined;
  const days = Array.from({ length: Math.min(memory.duration, 10) }, (_, index) => buildDay(memory, index + 1));
  return { id: `trip-${memory.destination.id}`, destination: memory.destination, days, transportDisclaimer, status: 'draft' };
}

export function regenerateDay(day: DayPlan, instruction: string): DayPlan {
  if (/food|restaurant/i.test(instruction)) return { ...day, restaurants: ['Chef-led neighborhood bistro', 'Market counter with seasonal plates'], localTip: 'I kept the day intact and only refreshed dining.' };
  if (/relax|slow/i.test(instruction)) return { ...day, morning: 'Slow breakfast and a gentle neighborhood walk', afternoon: 'One signature attraction with buffer time', evening: 'Unhurried dinner close to the hotel', localTip: 'Pace adjusted without replacing the accepted structure.' };
  return { ...day, localTip: `Updated this day for: ${instruction}` };
}

function buildDay(memory: TravelerMemory, day: number): DayPlan {
  const destination = memory.destination!;
  const interest = memory.interests[(day - 1) % Math.max(memory.interests.length, 1)] ?? 'Culture';
  const weather = weatherForDate(destination.weather, day);
  return {
    id: `${destination.id}-day-${day}`,
    day,
    title: `${destination.emoji} ${destination.name} — ${interest} day`,
    morning: `Start with a coffee near your stay, then explore a signature ${destination.name} neighborhood before crowds build.`,
    afternoon: `Book one curated ${interest.toLowerCase()} experience, leaving 45 minutes of buffer between stops.`,
    evening: `Sunset walk, locally loved dinner, and an optional low-key nightcap selected for ${memory.travelers} traveler(s).`,
    restaurants: ['Local seasonal table', 'Neighborhood wine bar', 'Casual market favorite'],
    coffee: 'Independent café with pastry and strong espresso',
    shopping: 'Boutique lane for local makers and design-led souvenirs',
    transport: memory.transportPreference ?? 'Mix walking, metro, and short rideshares only when they save meaningful time',
    walkingTime: '55–75 min total, split into comfortable segments',
    drivingTime: '20–35 min total if using taxis between neighborhoods',
    metro: 'Use public transport for cross-town hops; keep a contactless card ready',
    weather,
    openingHours: 'Most paid attractions: 10:00–18:00; reserve timed tickets where possible',
    bestTime: day % 2 ? 'Morning for landmarks, golden hour for viewpoints' : 'Late morning for museums, early evening for dining',
    crowdLevel: day % 3 === 0 ? 'High' : 'Moderate',
    hiddenGem: 'A quieter side street viewpoint recommended by locals',
    photoSpot: 'Golden-hour overlook with city or coastline framing',
    localTip: 'Avoid stacking too many reservations; premium trips need breathing room.',
    estimatedSpend: memory.budget === '$$$$' ? '$220–$420 pp' : memory.budget === '$$$' ? '$140–$260 pp' : memory.budget === '$$' ? '$80–$160 pp' : '$45–$95 pp',
    avoid: 'Skip restaurants with aggressive street hawkers near major landmarks',
    packingTip: weather === 'rain' ? 'Light waterproof jacket' : weather === 'sunny' ? 'Sunglasses and SPF' : 'Comfortable layers',
    indoorAlternative: 'Design museum, food hall, or guided tasting if weather turns',
    nearby: ['Signature landmark', 'Local market', 'Scenic viewpoint']
  };
}

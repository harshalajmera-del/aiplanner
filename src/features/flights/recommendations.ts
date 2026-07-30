import type { FlightRecommendation, TravelerMemory } from '@/types/travel';
export function searchFlights(memory: TravelerMemory): FlightRecommendation[] {
  const route = `${memory.origin ?? 'Your city'} → ${memory.destination?.name ?? 'destination'}`;
  return [
    { airline: 'Air Vista', duration: '9h 45m', stops: '1 stop', fare: '$620 est.', depart: '08:20', arrive: '17:05', cta: `Book ${route}` },
    { airline: 'Skyline Global', duration: '11h 10m', stops: 'Nonstop / best available', fare: '$780 est.', depart: '22:15', arrive: '06:25 +1', cta: `Reserve ${route}` },
    { airline: 'Aurora Airways', duration: '12h 30m', stops: '1 stop', fare: '$540 est.', depart: '14:40', arrive: '04:10 +1', cta: `Hold fare` }
  ];
}

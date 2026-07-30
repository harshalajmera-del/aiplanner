import type { ActivityRecommendation, Itinerary } from '@/types/travel';
export function searchActivities(itinerary?: Itinerary): ActivityRecommendation[] {
  return (itinerary?.days ?? []).flatMap(day => [
    { day: day.day, name: `${day.title} guided walk`, kind: 'Walking Tour', price: '$35', time: '10:00', reason: 'Adds expert context without overwhelming the day.' },
    { day: day.day, name: 'Local tasting experience', kind: 'Food Tour', price: '$75', time: '17:30', reason: 'Pairs well with the evening restaurant plan.' }
  ]);
}

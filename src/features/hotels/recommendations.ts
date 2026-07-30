import type { HotelRecommendation, TravelerMemory } from '@/types/travel';
export function searchHotels(memory: TravelerMemory): HotelRecommendation[] {
  const city = memory.destination?.name ?? 'the city';
  return [
    { name: `${city} Atelier Suites`, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945', stars: 5, price: '$340/night', neighborhood: 'Design district', walkability: '96/100', nearby: ['Old town', 'Metro', 'Top restaurants'], pros: ['Exceptional concierge', 'Quiet rooms', 'Rooftop breakfast'], bestFor: ['Luxury', 'Couples', 'Business'] },
    { name: `Casa ${city} Boutique`, image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa', stars: 4, price: '$210/night', neighborhood: 'Historic center', walkability: '94/100', nearby: ['Museums', 'Cafés', 'Shopping'], pros: ['Local character', 'Great location', 'Warm service'], bestFor: ['Couples', 'Culture', 'Food'] },
    { name: `${city} Garden Residence`, image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb', stars: 4, price: '$165/night', neighborhood: 'Leafy local quarter', walkability: '88/100', nearby: ['Parks', 'Transit', 'Family dining'], pros: ['Larger rooms', 'Calm area', 'Good value'], bestFor: ['Family', 'Budget', 'Relaxed pace'] }
  ];
}
export function optimizeHotelsForBudget(hotels: HotelRecommendation[], budget: string) { return budget === '$' ? hotels.slice().reverse() : hotels; }

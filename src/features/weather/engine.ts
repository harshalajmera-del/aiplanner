import type { WeatherKind } from '@/types/travel';

export const weatherAdvice: Record<WeatherKind, string> = {
  rain: "It'll be drizzly at times — pack a light waterproof jacket 🌧️",
  snow: 'Expect a magical winter feel; warm layers and grippy shoes will help ❄️',
  sunny: 'Bright, warm days ahead — sunglasses and relaxed outdoor lunches are perfect ☀️',
  cloudy: 'Soft skies make museum time and photography beautifully comfortable ☁️',
  thunderstorm: 'Plan a flexible indoor backup in the afternoon; lightning can roll through quickly ⚡',
  wind: 'A breezy day for coastline views; keep a light layer handy 🍃',
  fog: 'Misty mornings are atmospheric; start slower and save viewpoints for later 🌫️',
  night: 'Clear nights are ideal for skyline views, night markets, and moonlit walks 🌙'
};

export function weatherForDate(base: WeatherKind, day: number): WeatherKind {
  const rotation: WeatherKind[] = [base, base === 'sunny' ? 'cloudy' : 'sunny', base === 'rain' ? 'fog' : 'wind'];
  return rotation[(day - 1) % rotation.length];
}

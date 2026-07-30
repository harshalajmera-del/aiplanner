export type DestinationKind = 'city' | 'country' | 'state' | 'region' | 'island' | 'continent';
export type WeatherKind = 'rain' | 'snow' | 'sunny' | 'cloudy' | 'thunderstorm' | 'wind' | 'fog' | 'night';
export type TripStage = 'greeting' | 'destination' | 'origin' | 'dates' | 'duration' | 'travelers' | 'budget' | 'draft' | 'approved' | 'flights' | 'hotels' | 'activities' | 'checkout';
export type BudgetTier = '$' | '$$' | '$$$' | '$$$$';
export interface Destination { id: string; name: string; kind: DestinationKind; parent?: string; emoji: string; summary: string; weather: WeatherKind; specific: boolean; options?: string[]; coordinates: [number, number]; }
export interface TravelerMemory { destination?: Destination; origin?: string; dates?: { start?: string; end?: string; flexibleMonth?: string }; duration?: number; travelers?: number; budget?: BudgetTier; interests: string[]; hotelStyle?: string; walkingPreference?: string; foodPreference?: string; transportPreference?: string; acceptedDayIds: string[]; }
export interface DayPlan { id: string; day: number; title: string; morning: string; afternoon: string; evening: string; restaurants: string[]; coffee: string; shopping: string; transport: string; walkingTime: string; drivingTime: string; metro: string; weather: WeatherKind; openingHours: string; bestTime: string; crowdLevel: 'Low' | 'Moderate' | 'High'; hiddenGem: string; photoSpot: string; localTip: string; estimatedSpend: string; avoid: string; packingTip: string; indoorAlternative: string; nearby: string[]; }
export interface Itinerary { id: string; destination: Destination; days: DayPlan[]; transportDisclaimer: string; status: 'draft' | 'approved'; }
export interface FlightRecommendation { airline: string; duration: string; stops: string; fare: string; depart: string; arrive: string; cta: string; }
export interface HotelRecommendation { name: string; image: string; stars: number; price: string; neighborhood: string; walkability: string; nearby: string[]; pros: string[]; bestFor: string[]; }
export interface ActivityRecommendation { day: number; name: string; kind: string; price: string; time: string; reason: string; }
export interface ConversationMessage { id: string; role: 'aria' | 'traveler'; text: string; chips?: string[]; }

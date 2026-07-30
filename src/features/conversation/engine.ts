import { findDestination, childDestinations } from '@/features/destinations/catalog';
import { remember, initialMemory } from '@/features/memory/store';
import { planItinerary } from '@/features/itinerary/planner';
import type { BudgetTier, ConversationMessage, Itinerary, TravelerMemory, TripStage } from '@/types/travel';

export interface ConversationState { stage: TripStage; memory: TravelerMemory; messages: ConversationMessage[]; itinerary?: Itinerary; }
export const initialConversation: ConversationState = { stage: 'greeting', memory: initialMemory, messages: [{ id: 'hello', role: 'aria', text: "Hi 👋\n\nI'm Aria.\n\nI'd love to help you plan your next adventure.\n\nTell me where you'd like to go." }] };

export function nextState(state: ConversationState, input: string): ConversationState {
  const message = input.trim();
  const messages = [...state.messages, { id: crypto.randomUUID(), role: 'traveler' as const, text: message }];
  if (state.stage === 'greeting' || state.stage === 'destination') {
    const destination = findDestination(message);
    if (!destination) return ask(messages, state.memory, 'destination', "That sounds exciting 😊 Where are you thinking of going? You can type a city, country, region, island, state, or continent.", ['Europe', 'Japan', 'Goa', 'California', 'Portugal']);
    const memory = remember(state.memory, { destination });
    const children = childDestinations(destination);
    if (!destination.specific && children?.length) return ask(messages, memory, 'destination', `Beautiful choice — ${destination.name} gives us a few great directions. Would you like one of these, or should I match it to your travel style?`, children.map(item => item.name).concat(['Beach', 'Culture', 'Wine', 'Nature', 'Nightlife', 'Family']));
    return ask(messages, memory, 'origin', `Nice choice — ${destination.name} has the kind of trip energy I love ✨ Where are you travelling from?`, ['Mumbai', 'Delhi', 'London', 'Singapore']);
  }
  if (state.stage === 'origin') return ask(messages, remember(state.memory, { origin: message }), 'dates', `Perfect. Around when are you planning to travel from ${message}?`, ['Exact dates', 'Flexible month', 'Next month']);
  if (state.stage === 'dates') return ask(messages, remember(state.memory, { dates: parseDates(message) }), 'duration', 'Got it. How many days should I shape the first draft around?', ['3 days', '5 days', '7 days', '10 days']);
  if (state.stage === 'duration') return ask(messages, remember(state.memory, { duration: Number(message.match(/\d+/)?.[0] ?? 5) }), 'travelers', 'Lovely. Who is coming with you?', ['Solo', '2 travelers', 'Family of 4', 'Friends']);
  if (state.stage === 'travelers') return ask(messages, remember(state.memory, { travelers: Number(message.match(/\d+/)?.[0] ?? 1) }), 'budget', 'And what comfort level should I optimize around?', ['$', '$$', '$$$', '$$$$']);
  if (state.stage === 'budget') {
    const memory = remember(state.memory, { budget: normalizeBudget(message), interests: state.memory.interests.length ? state.memory.interests : ['Culture', 'Food', 'Hidden Gems'] });
    const itinerary = planItinerary(memory);
    return { stage: 'draft', memory, itinerary, messages: [...messages, { id: crypto.randomUUID(), role: 'aria', text: "I drafted something premium but breathable. How does this look?", chips: ['Love it ❤️', 'Make Changes ✏️', 'Change Budget', 'Luxury Hotels', 'More Adventure', 'Food Focus', 'Relaxed Pace'] }] };
  }
  if (/love|approve/i.test(message) && state.itinerary) return { ...state, stage: 'approved', messages: [...messages, { id: crypto.randomUUID(), role: 'aria', text: 'Wonderful — I’ll unlock flights, hotels, and activities now. You stay in control before checkout ✈️', chips: ['Book Flight', 'Book Hotel', 'Book Activities', 'Trip Summary'] }] };
  if (/budget/i.test(message)) return ask(messages, state.memory, 'budget', 'Of course — tell me the new budget tier and I’ll update hotels without rebuilding the whole trip.', ['$', '$$', '$$$', '$$$$']);
  return ask(messages, state.memory, state.stage, 'I can refine that. Which part should I tune first?', ['Change Budget', 'Add City', 'Remove City', 'Family Friendly', 'Romantic', 'Fast Pace']);
}

function ask(messages: ConversationMessage[], memory: TravelerMemory, stage: TripStage, text: string, chips: string[] = []): ConversationState { return { stage, memory, messages: [...messages, { id: crypto.randomUUID(), role: 'aria', text, chips }] }; }
function normalizeBudget(input: string): BudgetTier { return input.includes('$$$$') ? '$$$$' : input.includes('$$$') ? '$$$' : input.includes('$$') ? '$$' : '$'; }
function parseDates(input: string) { const iso = input.match(/\d{4}-\d{2}-\d{2}/g); if (iso?.length) return { start: iso[0], end: iso[1] }; return { flexibleMonth: input }; }

import type { TravelerMemory } from '@/types/travel';

export const initialMemory: TravelerMemory = { interests: [], acceptedDayIds: [] };

export function remember(memory: TravelerMemory, patch: Partial<TravelerMemory>): TravelerMemory {
  return { ...memory, ...patch, interests: patch.interests ?? memory.interests, acceptedDayIds: patch.acceptedDayIds ?? memory.acceptedDayIds };
}

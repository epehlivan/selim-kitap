import { LocalStorageReadingStore } from './localStore';
import type { ReadingLogStore } from './types';

export type { ReadingLogStore };

/**
 * Factory for the reading log store.
 * When Supabase is connected later, swap this to return new SupabaseReadingStore(client).
 */
export function createReadingLogStore(): ReadingLogStore {
  return new LocalStorageReadingStore();
}

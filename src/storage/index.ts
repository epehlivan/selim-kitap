import { LocalStorageReadingStore } from './localStore';
import { SupabaseReadingStore } from './supabaseStore';
import type { ReadingLogStore } from './types';

export type { ReadingLogStore };
export { LocalStorageReadingStore, SupabaseReadingStore };

export function createReadingLogStore(userId?: string | null): ReadingLogStore {
  if (userId) {
    return new SupabaseReadingStore(userId);
  }
  return new LocalStorageReadingStore();
}

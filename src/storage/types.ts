import type { Book, ReadingLogEntry, ReadingLogSnapshot } from '../types';

/**
 * Swappable persistence interface for Selim Kitap.
 * Currently backed by LocalStorageReadingStore; a SupabaseReadingStore
 * can implement this exact interface later without changing UI code.
 */
export interface ReadingLogStore {
  readonly driverName: string;
  loadAllEntries(): Promise<Record<string, ReadingLogEntry>>;
  upsertEntry(entry: ReadingLogEntry): Promise<ReadingLogEntry>;
  deleteEntry(bookId: string): Promise<void>;
  loadCustomBooks(): Promise<Book[]>;
  addCustomBook(book: Book): Promise<Book>;
  deleteCustomBook(bookId: string): Promise<void>;
  exportSnapshot(): Promise<ReadingLogSnapshot>;
  importSnapshot(snapshot: ReadingLogSnapshot): Promise<{ entriesCount: number; customBooksCount: number }>;
}

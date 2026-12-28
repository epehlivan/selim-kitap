import type { Book, ReaderProfile, ReadingLogEntry, ReadingLogSnapshot } from '../types';

export interface ReadingLogStore {
  readonly driverName: string;
  loadAllEntries(): Promise<Record<string, ReadingLogEntry>>;
  upsertEntry(entry: ReadingLogEntry): Promise<ReadingLogEntry>;
  deleteEntry(bookId: string): Promise<void>;
  loadCustomBooks(): Promise<Book[]>;
  addCustomBook(book: Book): Promise<Book>;
  deleteCustomBook(bookId: string): Promise<void>;
  loadProfile(): Promise<ReaderProfile>;
  saveProfile(profile: ReaderProfile): Promise<ReaderProfile>;
  exportSnapshot(): Promise<ReadingLogSnapshot>;
  importSnapshot(snapshot: ReadingLogSnapshot): Promise<{ entriesCount: number; customBooksCount: number }>;
}

import type { Book, ReadingLogEntry, ReadingLogSnapshot } from '../types';
import type { ReadingLogStore } from './types';

const ENTRIES_KEY = 'selim-kitap:v1:entries';
const CUSTOM_BOOKS_KEY = 'selim-kitap:v1:custom-books';

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export class LocalStorageReadingStore implements ReadingLogStore {
  readonly driverName = 'localStorage';

  async loadAllEntries(): Promise<Record<string, ReadingLogEntry>> {
    return safeParse<Record<string, ReadingLogEntry>>(localStorage.getItem(ENTRIES_KEY), {});
  }

  async upsertEntry(entry: ReadingLogEntry): Promise<ReadingLogEntry> {
    const entries = await this.loadAllEntries();
    const updated: ReadingLogEntry = {
      ...entry,
      updatedAt: new Date().toISOString(),
    };
    entries[entry.bookId] = updated;
    localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries));
    return updated;
  }

  async deleteEntry(bookId: string): Promise<void> {
    const entries = await this.loadAllEntries();
    delete entries[bookId];
    localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries));
  }

  async loadCustomBooks(): Promise<Book[]> {
    return safeParse<Book[]>(localStorage.getItem(CUSTOM_BOOKS_KEY), []);
  }

  async addCustomBook(book: Book): Promise<Book> {
    const list = await this.loadCustomBooks();
    const custom: Book = { ...book, isCustom: true };
    const next = [custom, ...list.filter((b) => b.id !== custom.id)];
    localStorage.setItem(CUSTOM_BOOKS_KEY, JSON.stringify(next));
    return custom;
  }

  async deleteCustomBook(bookId: string): Promise<void> {
    const list = await this.loadCustomBooks();
    const next = list.filter((b) => b.id !== bookId);
    localStorage.setItem(CUSTOM_BOOKS_KEY, JSON.stringify(next));
    await this.deleteEntry(bookId);
  }

  async exportSnapshot(): Promise<ReadingLogSnapshot> {
    const [entries, customBooks] = await Promise.all([
      this.loadAllEntries(),
      this.loadCustomBooks(),
    ]);
    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      entries,
      customBooks,
    };
  }

  async importSnapshot(
    snapshot: ReadingLogSnapshot
  ): Promise<{ entriesCount: number; customBooksCount: number }> {
    if (!snapshot || typeof snapshot !== 'object' || typeof snapshot.entries !== 'object') {
      throw new Error('Geçersiz yedek dosyası formatı.');
    }
    const existingEntries = await this.loadAllEntries();
    const mergedEntries: Record<string, ReadingLogEntry> = {
      ...existingEntries,
      ...snapshot.entries,
    };
    localStorage.setItem(ENTRIES_KEY, JSON.stringify(mergedEntries));

    const existingBooks = await this.loadCustomBooks();
    const incomingBooks = Array.isArray(snapshot.customBooks) ? snapshot.customBooks : [];
    const byId = new Map<string, Book>();
    for (const b of existingBooks) byId.set(b.id, b);
    for (const b of incomingBooks) byId.set(b.id, { ...b, isCustom: true });
    const mergedBooks = Array.from(byId.values());
    localStorage.setItem(CUSTOM_BOOKS_KEY, JSON.stringify(mergedBooks));

    return {
      entriesCount: Object.keys(mergedEntries).length,
      customBooksCount: mergedBooks.length,
    };
  }
}

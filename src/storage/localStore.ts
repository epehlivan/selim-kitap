import type { Book, ReaderProfile, ReadingLogEntry, ReadingLogSnapshot, ReadingStatus } from '../types';
import type { ReadingLogStore } from './types';

const ENTRIES_KEY = 'okuma-kutusu:v2:entries';
const CUSTOM_BOOKS_KEY = 'okuma-kutusu:v2:custom-books';
const PROFILE_KEY = 'okuma-kutusu:v2:profile';

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function normalizeStatus(status: string): ReadingStatus {
  if (status === 'finished' || status === 'read') return 'read';
  if (status === 'reading') return 'reading';
  return 'want';
}

export class LocalStorageReadingStore implements ReadingLogStore {
  readonly driverName = 'localStorage';

  async loadAllEntries(): Promise<Record<string, ReadingLogEntry>> {
    const raw = safeParse<Record<string, ReadingLogEntry>>(localStorage.getItem(ENTRIES_KEY), {});
    const normalized: Record<string, ReadingLogEntry> = {};
    for (const [k, v] of Object.entries(raw)) {
      normalized[k] = { ...v, status: normalizeStatus(v.status) };
    }
    return normalized;
  }

  async upsertEntry(entry: ReadingLogEntry): Promise<ReadingLogEntry> {
    const entries = await this.loadAllEntries();
    const updated: ReadingLogEntry = {
      ...entry,
      status: normalizeStatus(entry.status),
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

  async loadProfile(): Promise<ReaderProfile> {
    return safeParse<ReaderProfile>(localStorage.getItem(PROFILE_KEY), {
      readerName: '',
      theme: 'hareketli',
    });
  }

  async saveProfile(profile: ReaderProfile): Promise<ReaderProfile> {
    const updated: ReaderProfile = {
      readerName: profile.readerName.trim(),
      theme: profile.theme === 'klasik' ? 'klasik' : 'hareketli',
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(PROFILE_KEY, JSON.stringify(updated));
    return updated;
  }

  async exportSnapshot(): Promise<ReadingLogSnapshot> {
    const [entries, customBooks, profile] = await Promise.all([
      this.loadAllEntries(),
      this.loadCustomBooks(),
      this.loadProfile(),
    ]);
    return {
      version: 2,
      exportedAt: new Date().toISOString(),
      profile,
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
    const mergedEntries: Record<string, ReadingLogEntry> = { ...existingEntries };
    for (const [k, v] of Object.entries(snapshot.entries)) {
      mergedEntries[k] = { ...v, status: normalizeStatus(v.status) };
    }
    localStorage.setItem(ENTRIES_KEY, JSON.stringify(mergedEntries));

    const existingBooks = await this.loadCustomBooks();
    const incomingBooks = Array.isArray(snapshot.customBooks) ? snapshot.customBooks : [];
    const byId = new Map<string, Book>();
    for (const b of existingBooks) byId.set(b.id, b);
    for (const b of incomingBooks) byId.set(b.id, { ...b, isCustom: true });
    const mergedBooks = Array.from(byId.values());
    localStorage.setItem(CUSTOM_BOOKS_KEY, JSON.stringify(mergedBooks));

    if (snapshot.profile?.readerName) {
      await this.saveProfile(snapshot.profile);
    }

    return {
      entriesCount: Object.keys(mergedEntries).length,
      customBooksCount: mergedBooks.length,
    };
  }
}

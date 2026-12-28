import { supabase } from '../lib/supabase';
import type { Book, ReaderProfile, ReadingLogEntry, ReadingLogSnapshot } from '../types';
import { LocalStorageReadingStore, normalizeStatus } from './localStore';
import type { ReadingLogStore } from './types';

interface DbEntryRow {
  user_id: string;
  book_id: string;
  status: string;
  rating: number | null;
  started_at: string | null;
  finished_at: string | null;
  pages_read: number | null;
  notes: string;
  favorite_character: string;
  new_words: string;
  custom_book: Book | null;
  updated_at: string;
}

function rowToEntry(row: DbEntryRow): ReadingLogEntry {
  return {
    bookId: row.book_id,
    status: normalizeStatus(row.status),
    rating: row.rating ?? undefined,
    startDate: row.started_at ?? undefined,
    finishDate: row.finished_at ?? undefined,
    pagesRead: row.pages_read ?? undefined,
    thoughts: row.notes || undefined,
    favoriteCharacter: row.favorite_character || undefined,
    newWords: row.new_words || undefined,
    customBook: row.custom_book ?? undefined,
    updatedAt: row.updated_at,
  };
}

function entryToRow(userId: string, entry: ReadingLogEntry, customBook?: Book): DbEntryRow {
  return {
    user_id: userId,
    book_id: entry.bookId,
    status: normalizeStatus(entry.status),
    rating: entry.rating && entry.rating >= 1 && entry.rating <= 5 ? entry.rating : null,
    started_at: entry.startDate || null,
    finished_at: entry.finishDate || null,
    pages_read: typeof entry.pagesRead === 'number' && entry.pagesRead >= 0 ? entry.pagesRead : null,
    notes: entry.thoughts || '',
    favorite_character: entry.favoriteCharacter || '',
    new_words: entry.newWords || '',
    custom_book: customBook || entry.customBook || null,
    updated_at: new Date().toISOString(),
  };
}

export class SupabaseReadingStore implements ReadingLogStore {
  readonly driverName = 'Supabase Bulut';
  private readonly userId: string;
  private readonly cache = new LocalStorageReadingStore();
  private customBookCache = new Map<string, Book>();

  constructor(userId: string) {
    this.userId = userId;
  }

  async loadAllEntries(): Promise<Record<string, ReadingLogEntry>> {
    const { data, error } = await supabase
      .from('okuma_kutusu_entries')
      .select('*')
      .eq('user_id', this.userId)
      .order('updated_at', { ascending: false });

    if (error) throw error;
    const map: Record<string, ReadingLogEntry> = {};
    this.customBookCache.clear();
    for (const row of (data || []) as DbEntryRow[]) {
      const entry = rowToEntry(row);
      map[entry.bookId] = entry;
      if (row.custom_book) {
        this.customBookCache.set(row.book_id, { ...row.custom_book, isCustom: true });
      }
    }
    return map;
  }

  async upsertEntry(entry: ReadingLogEntry): Promise<ReadingLogEntry> {
    const custom = entry.customBook || this.customBookCache.get(entry.bookId);
    const payload = entryToRow(this.userId, entry, custom);
    const { data, error } = await supabase
      .from('okuma_kutusu_entries')
      .upsert(payload, { onConflict: 'user_id,book_id' })
      .select('*')
      .single();

    if (error) throw error;
    return rowToEntry(data as DbEntryRow);
  }

  async deleteEntry(bookId: string): Promise<void> {
    const { error } = await supabase
      .from('okuma_kutusu_entries')
      .delete()
      .eq('user_id', this.userId)
      .eq('book_id', bookId);
    if (error) throw error;
    this.customBookCache.delete(bookId);
  }

  async loadCustomBooks(): Promise<Book[]> {
    if (this.customBookCache.size === 0) {
      await this.loadAllEntries();
    }
    return Array.from(this.customBookCache.values());
  }

  async addCustomBook(book: Book): Promise<Book> {
    const custom: Book = { ...book, isCustom: true };
    this.customBookCache.set(custom.id, custom);
    return custom;
  }

  async deleteCustomBook(bookId: string): Promise<void> {
    await this.deleteEntry(bookId);
  }

  async loadProfile(): Promise<ReaderProfile> {
    const { data, error } = await supabase
      .from('okuma_kutusu_profiles')
      .select('reader_name, theme, updated_at')
      .eq('user_id', this.userId)
      .maybeSingle();

    if (error) throw error;
    if (!data) {
      const local = await this.cache.loadProfile();
      return local;
    }
    return {
      readerName: data.reader_name || '',
      theme: data.theme === 'klasik' ? 'klasik' : 'hareketli',
      updatedAt: data.updated_at,
    };
  }

  async saveProfile(profile: ReaderProfile): Promise<ReaderProfile> {
    const now = new Date().toISOString();
    const { error } = await supabase.from('okuma_kutusu_profiles').upsert(
      {
        user_id: this.userId,
        reader_name: profile.readerName.trim(),
        theme: profile.theme === 'klasik' ? 'klasik' : 'hareketli',
        updated_at: now,
      },
      { onConflict: 'user_id' }
    );
    if (error) throw error;
    await this.cache.saveProfile(profile);
    return { ...profile, updatedAt: now };
  }

  /**
   * Merge unsaved local entries & custom books into Supabase on sign-in
   * so nothing the user logged locally before signing in is lost.
   */
  async mergeLocalIntoCloud(): Promise<{ mergedEntries: number }> {
    const [localEntries, localCustomBooks, localProfile, cloudEntries] = await Promise.all([
      this.cache.loadAllEntries(),
      this.cache.loadCustomBooks(),
      this.cache.loadProfile(),
      this.loadAllEntries(),
    ]);

    const customById = new Map(localCustomBooks.map((b) => [b.id, b]));
    const rowsToUpsert: DbEntryRow[] = [];

    for (const [bookId, localEntry] of Object.entries(localEntries)) {
      const cloudEntry = cloudEntries[bookId];
      if (!cloudEntry || (localEntry.updatedAt && localEntry.updatedAt > cloudEntry.updatedAt)) {
        rowsToUpsert.push(entryToRow(this.userId, localEntry, customById.get(bookId)));
      }
    }

    if (rowsToUpsert.length > 0) {
      const { error } = await supabase
        .from('okuma_kutusu_entries')
        .upsert(rowsToUpsert, { onConflict: 'user_id,book_id' });
      if (error) throw error;
    }

    // Ensure profile exists in cloud
    const { data: existingProfile } = await supabase
      .from('okuma_kutusu_profiles')
      .select('user_id, reader_name')
      .eq('user_id', this.userId)
      .maybeSingle();

    if (!existingProfile || (!existingProfile.reader_name && localProfile.readerName)) {
      await this.saveProfile(localProfile);
    }

    return { mergedEntries: rowsToUpsert.length };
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
    const customById = new Map<string, Book>();
    for (const b of snapshot.customBooks || []) {
      customById.set(b.id, { ...b, isCustom: true });
    }
    const rows = Object.values(snapshot.entries).map((e) =>
      entryToRow(this.userId, e, customById.get(e.bookId))
    );
    if (rows.length > 0) {
      const { error } = await supabase
        .from('okuma_kutusu_entries')
        .upsert(rows, { onConflict: 'user_id,book_id' });
      if (error) throw error;
    }
    if (snapshot.profile?.readerName) {
      await this.saveProfile(snapshot.profile);
    }
    const refreshed = await this.loadAllEntries();
    return {
      entriesCount: Object.keys(refreshed).length,
      customBooksCount: this.customBookCache.size,
    };
  }
}

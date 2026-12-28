import type { User } from '@supabase/supabase-js';
import { useEffect, useMemo, useState } from 'react';
import { AddBookModal } from './components/AddBookModal';
import { AuthProfileModal } from './components/AuthProfileModal';
import { BookDetailModal } from './components/BookDetailModal';
import { CatalogSection } from './components/CatalogSection';
import { Header } from './components/Header';
import { RandomBookModal } from './components/RandomBookModal';
import { ReadingJournalSection } from './components/ReadingJournalSection';
import { StoryJourney } from './components/StoryJourney';
import { computeBadges, computeReadingStats } from './data/badges';
import { BOOKS } from './data/books';
import { supabase } from './lib/supabase';
import { createReadingLogStore, SupabaseReadingStore } from './storage';
import type {
  AgeGroup,
  Book,
  BookCategory,
  ReadingLogEntry,
  ReadingLogSnapshot,
  ReadingStatus,
  ThemeMode,
} from './types';

const THEME_STORAGE_KEY = 'okuma-kutusu:theme';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [readerName, setReaderName] = useState<string>('');
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'hareketli' || saved === 'klasik' ? saved : 'hareketli';
  });
  const [entries, setEntries] = useState<Record<string, ReadingLogEntry>>({});
  const [customBooks, setCustomBooks] = useState<Book[]>([]);
  const [activeCategory, setActiveCategory] = useState<BookCategory | 'all'>('all');
  const [activeAgeGroup, setActiveAgeGroup] = useState<AgeGroup | 'all'>('all');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [showAddBook, setShowAddBook] = useState(false);
  const [showRandom, setShowRandom] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);

  const store = useMemo(() => createReadingLogStore(user?.id), [user?.id]);

  // Listen to Supabase Auth session
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  // Load entries, custom books, and profile whenever storage driver switches (guest <-> signed-in)
  useEffect(() => {
    let cancelled = false;
    async function hydrate() {
      try {
        if (store instanceof SupabaseReadingStore) {
          const { mergedEntries } = await store.mergeLocalIntoCloud();
          if (!cancelled && mergedEntries > 0) {
            setSyncNotice(`Bu cihazdaki ${mergedEntries} kayıt bulut hesabınızla eşitlendi.`);
            setTimeout(() => setSyncNotice(null), 5000);
          }
        }
        const [e, c, p] = await Promise.all([
          store.loadAllEntries(),
          store.loadCustomBooks(),
          store.loadProfile(),
        ]);
        if (cancelled) return;
        setEntries(e);
        setCustomBooks(c);
        setReaderName(p.readerName || '');
        if (p.theme === 'hareketli' || p.theme === 'klasik') {
          setTheme(p.theme);
        }
      } catch (err) {
        console.error('Veri yüklenirken hata:', err);
      }
    }
    hydrate();
    return () => {
      cancelled = true;
    };
  }, [store]);

  const allBooks = useMemo(() => [...customBooks, ...BOOKS], [customBooks]);
  const stats = useMemo(() => computeReadingStats(allBooks, entries), [allBooks, entries]);
  const badges = useMemo(() => computeBadges(stats), [stats]);

  const handleThemeChange = (nextTheme: ThemeMode) => {
    setTheme(nextTheme);
    store.saveProfile({ readerName, theme: nextTheme }).catch(() => {});
  };

  const handleSaveReaderName = async (nextName: string) => {
    setReaderName(nextName);
    await store.saveProfile({ readerName: nextName, theme });
  };

  const handleSaveEntry = async (entry: ReadingLogEntry) => {
    const saved = await store.upsertEntry(entry);
    setEntries((prev) => ({ ...prev, [saved.bookId]: saved }));
  };

  const handleQuickStatus = async (book: Book, status: ReadingStatus) => {
    const existing = entries[book.id];
    const today = new Date().toISOString().slice(0, 10);
    if (existing?.status === status) {
      await store.deleteEntry(book.id);
      setEntries((prev) => {
        const next = { ...prev };
        delete next[book.id];
        return next;
      });
      return;
    }
    const nextEntry: ReadingLogEntry = {
      ...existing,
      bookId: book.id,
      status,
      startDate: existing?.startDate || (status !== 'want' ? today : undefined),
      finishDate: status === 'read' ? existing?.finishDate || today : existing?.finishDate,
      pagesRead: status === 'read' ? existing?.pagesRead || book.pageCount : existing?.pagesRead,
      customBook: book.isCustom ? book : existing?.customBook,
      updatedAt: new Date().toISOString(),
    };
    await handleSaveEntry(nextEntry);
  };

  const handleDeleteEntry = async (bookId: string) => {
    await store.deleteEntry(bookId);
    setEntries((prev) => {
      const next = { ...prev };
      delete next[bookId];
      return next;
    });
  };

  const handleAddCustomBook = async (book: Book, initialStatus: ReadingStatus) => {
    const added = await store.addCustomBook(book);
    setCustomBooks((prev) => [added, ...prev]);
    await handleQuickStatus(added, initialStatus);
  };

  const handleDeleteCustomBook = async (bookId: string) => {
    await store.deleteCustomBook(bookId);
    setCustomBooks((prev) => prev.filter((b) => b.id !== bookId));
    setEntries((prev) => {
      const next = { ...prev };
      delete next[bookId];
      return next;
    });
  };

  const handleJumpToCategory = (cat: BookCategory) => {
    setActiveCategory(cat);
    const el = document.getElementById('oneriler');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleJumpToAgeGroup = (age: AgeGroup) => {
    setActiveAgeGroup(age);
    const el = document.getElementById('oneriler');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleExportBackup = async () => {
    const snapshot = await store.exportSnapshot();
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `okuma-kutusu-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = async (file: File) => {
    const text = await file.text();
    const parsed = JSON.parse(text) as ReadingLogSnapshot;
    await store.importSnapshot(parsed);
    const [e, c, p] = await Promise.all([
      store.loadAllEntries(),
      store.loadCustomBooks(),
      store.loadProfile(),
    ]);
    setEntries(e);
    setCustomBooks(c);
    if (p.readerName) setReaderName(p.readerName);
  };

  return (
    <div id="top" className={`app-shell theme-${theme}`}>
      <Header
        theme={theme}
        onThemeChange={handleThemeChange}
        loggedCount={Object.keys(entries).length}
        readerName={readerName}
        isCloudSynced={Boolean(user)}
        onOpenAuth={() => setShowAuth(true)}
        onOpenRandom={() => setShowRandom(true)}
        onOpenAddBook={() => setShowAddBook(true)}
      />

      {syncNotice && (
        <div className="global-sync-toast" role="status">
          {syncNotice}
        </div>
      )}

      <main>
        {theme === 'hareketli' && (
          <StoryJourney
            books={allBooks}
            entries={entries}
            readerName={readerName}
            onSelectBook={setSelectedBook}
            onJumpToCategory={handleJumpToCategory}
            onJumpToAgeGroup={handleJumpToAgeGroup}
            onOpenRandom={() => setShowRandom(true)}
          />
        )}

        <CatalogSection
          books={allBooks}
          entries={entries}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          activeAgeGroup={activeAgeGroup}
          onAgeGroupChange={setActiveAgeGroup}
          onSelectBook={setSelectedBook}
          onQuickStatus={handleQuickStatus}
          onOpenAddBook={() => setShowAddBook(true)}
        />

        <ReadingJournalSection
          books={allBooks}
          entries={entries}
          stats={stats}
          badges={badges}
          readerName={readerName}
          isCloudSynced={Boolean(user)}
          onOpenAuth={() => setShowAuth(true)}
          onSelectBook={setSelectedBook}
          onOpenAddBook={() => setShowAddBook(true)}
          onExportBackup={handleExportBackup}
          onImportBackup={handleImportBackup}
        />
      </main>

      <footer className="site-footer">
        <div className="section-container site-footer__inner">
          <div>
            <strong>Okuma Kutusu</strong> · Çocuklar ve Aileler İçin Görsel Okuma Günlüğü
          </div>
          <div className="site-footer__note">
            Depolama: <strong>{user ? 'Supabase Bulut' : 'Bu Cihaz (Yerel)'}</strong> ·
            İstediğiniz zaman JSON yedeği indirip aktarabilirsiniz.
          </div>
        </div>
      </footer>

      {selectedBook && (
        <BookDetailModal
          book={selectedBook}
          entry={entries[selectedBook.id]}
          readerName={readerName}
          onSave={handleSaveEntry}
          onDeleteEntry={handleDeleteEntry}
          onDeleteCustomBook={handleDeleteCustomBook}
          onClose={() => setSelectedBook(null)}
        />
      )}

      {showAddBook && (
        <AddBookModal onAdd={handleAddCustomBook} onClose={() => setShowAddBook(false)} />
      )}

      {showRandom && (
        <RandomBookModal
          books={allBooks}
          entries={entries}
          onSelectBook={setSelectedBook}
          onClose={() => setShowRandom(false)}
        />
      )}

      {showAuth && (
        <AuthProfileModal
          user={user}
          readerName={readerName}
          onSaveReaderName={handleSaveReaderName}
          onClose={() => setShowAuth(false)}
        />
      )}
    </div>
  );
}

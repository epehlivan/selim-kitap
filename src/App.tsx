import { useEffect, useMemo, useState } from 'react';
import { AddBookModal } from './components/AddBookModal';
import { BookDetailModal } from './components/BookDetailModal';
import { CatalogSection } from './components/CatalogSection';
import { Header } from './components/Header';
import { RandomBookModal } from './components/RandomBookModal';
import { ReadingJournalSection } from './components/ReadingJournalSection';
import { StoryJourney } from './components/StoryJourney';
import { computeBadges, computeReadingStats } from './data/badges';
import { BOOKS } from './data/books';
import { createReadingLogStore } from './storage';
import type {
  Book,
  BookCategory,
  ReadingLogEntry,
  ReadingLogSnapshot,
  ReadingStatus,
  ThemeMode,
} from './types';

const THEME_STORAGE_KEY = 'selim-kitap:theme';
const store = createReadingLogStore();

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'hareketli' || saved === 'klasik' ? saved : 'hareketli';
  });
  const [entries, setEntries] = useState<Record<string, ReadingLogEntry>>({});
  const [customBooks, setCustomBooks] = useState<Book[]>([]);
  const [activeCategory, setActiveCategory] = useState<BookCategory | 'all'>('all');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [showAddBook, setShowAddBook] = useState(false);
  const [showRandom, setShowRandom] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    Promise.all([store.loadAllEntries(), store.loadCustomBooks()]).then(([e, c]) => {
      setEntries(e);
      setCustomBooks(c);
    });
  }, []);

  const allBooks = useMemo(() => [...customBooks, ...BOOKS], [customBooks]);
  const stats = useMemo(() => computeReadingStats(allBooks, entries), [allBooks, entries]);
  const badges = useMemo(() => computeBadges(stats), [stats]);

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
      finishDate: status === 'finished' ? existing?.finishDate || today : existing?.finishDate,
      pagesRead:
        status === 'finished' ? existing?.pagesRead || book.pageCount : existing?.pagesRead,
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

  const handleExportBackup = async () => {
    const snapshot = await store.exportSnapshot();
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `selim-kitap-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = async (file: File) => {
    const text = await file.text();
    const parsed = JSON.parse(text) as ReadingLogSnapshot;
    await store.importSnapshot(parsed);
    const [e, c] = await Promise.all([store.loadAllEntries(), store.loadCustomBooks()]);
    setEntries(e);
    setCustomBooks(c);
  };

  return (
    <div id="top" className={`app-shell theme-${theme}`}>
      <Header
        theme={theme}
        onThemeChange={setTheme}
        loggedCount={Object.keys(entries).length}
        onOpenRandom={() => setShowRandom(true)}
        onOpenAddBook={() => setShowAddBook(true)}
      />

      <main>
        {theme === 'hareketli' && (
          <StoryJourney
            books={allBooks}
            entries={entries}
            onSelectBook={setSelectedBook}
            onJumpToCategory={handleJumpToCategory}
            onOpenRandom={() => setShowRandom(true)}
          />
        )}

        <CatalogSection
          books={allBooks}
          entries={entries}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectBook={setSelectedBook}
          onQuickStatus={handleQuickStatus}
          onOpenAddBook={() => setShowAddBook(true)}
        />

        <ReadingJournalSection
          books={allBooks}
          entries={entries}
          stats={stats}
          badges={badges}
          onSelectBook={setSelectedBook}
          onOpenAddBook={() => setShowAddBook(true)}
          onExportBackup={handleExportBackup}
          onImportBackup={handleImportBackup}
        />
      </main>

      <footer className="site-footer">
        <div className="section-container site-footer__inner">
          <div>
            <strong>Selim Kitap</strong> · Ertuğrul &amp; Selim Aile Okuma Kütüphanesi
          </div>
          <div className="site-footer__note">
            Notlar bu cihazda güvenle saklanır ({store.driverName}). İstediğiniz zaman JSON yedeği
            indirip başka cihaza aktarabilirsiniz.
          </div>
        </div>
      </footer>

      {selectedBook && (
        <BookDetailModal
          book={selectedBook}
          entry={entries[selectedBook.id]}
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
    </div>
  );
}

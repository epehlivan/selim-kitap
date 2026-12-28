import { BookMarked, Check, Plus, Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AGE_GROUPS, CATEGORY_LIST, CATEGORY_MAP } from '../data/books';
import type { AgeGroup, Book, BookCategory, ReadingLogEntry, ReadingStatus } from '../types';
import { BookCover } from './BookCover';

interface CatalogSectionProps {
  books: Book[];
  entries: Record<string, ReadingLogEntry>;
  activeCategory: BookCategory | 'all';
  onCategoryChange: (cat: BookCategory | 'all') => void;
  activeAgeGroup: AgeGroup | 'all';
  onAgeGroupChange: (age: AgeGroup | 'all') => void;
  onSelectBook: (book: Book) => void;
  onQuickStatus: (book: Book, status: ReadingStatus) => void;
  onOpenAddBook: () => void;
}

export function CatalogSection({
  books,
  entries,
  activeCategory,
  onCategoryChange,
  activeAgeGroup,
  onAgeGroupChange,
  onSelectBook,
  onQuickStatus,
  onOpenAddBook,
}: CatalogSectionProps) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ReadingStatus | 'unread'>('all');
  const [sortBy, setSortBy] = useState<'recommended' | 'pages-asc' | 'title'>('recommended');

  const ageCounts = useMemo(() => {
    const counts: Record<AgeGroup, number> = { '5-6': 0, '7-8': 0, '9-10': 0, '11-12': 0 };
    for (const b of books) {
      if (b.ageGroup in counts) counts[b.ageGroup] += 1;
    }
    return counts;
  }, [books]);

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr-TR');
    const list = books.filter((b) => {
      if (activeAgeGroup !== 'all' && b.ageGroup !== activeAgeGroup) return false;
      if (activeCategory !== 'all' && b.category !== activeCategory) return false;
      const entry = entries[b.id];
      if (statusFilter === 'unread' && entry) return false;
      if (statusFilter !== 'all' && statusFilter !== 'unread' && entry?.status !== statusFilter) {
        return false;
      }
      if (!q) return true;
      const haystack = [b.title, b.author, b.publisher, b.summary, b.ageRange, ...b.tags]
        .join(' ')
        .toLocaleLowerCase('tr-TR');
      return haystack.includes(q);
    });

    if (sortBy === 'pages-asc') {
      return [...list].sort((a, b) => a.pageCount - b.pageCount);
    }
    if (sortBy === 'title') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title, 'tr-TR'));
    }
    return list;
  }, [books, entries, activeAgeGroup, activeCategory, query, statusFilter, sortBy]);

  return (
    <section id="oneriler" className="catalog-section">
      <div className="section-container">
        <div className="section-head">
          <div>
            <p className="section-eyebrow">ÖNERİLER · 5–12 YAŞ TÜRKÇE ÇOCUK KÜTÜPHANESİ</p>
            <h2 className="section-title">Yaş grubuna göre seçilmiş kitaplar</h2>
            <p className="section-lead">
              Türkçe çocuk edebiyatının sevilen yazarları ve dünya klasiklerinden {books.length}{' '}
              kitaplık özenli seçki. Bir kitaba tıklayıp okuma günlüğüne not düşebilirsin.
            </p>
          </div>
          <div className="section-head__right">
            <span className="result-counter">
              <strong>{filtered.length}</strong> / {books.length} kitap
            </span>
            <button type="button" className="btn-primary-outline" onClick={onOpenAddBook}>
              <Plus size={16} />
              <span>Katalog Dışı Kitap Ekle</span>
            </button>
          </div>
        </div>

        <div className="filter-panel">
          <div className="search-box">
            <Search size={18} className="search-box__icon" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Kitap, yazar veya konu ara... (ör. Roald Dahl, Behiç Ak, uzay, Kral Şakir, Harry Potter)"
              aria-label="Kitap ara"
            />
          </div>

          <div className="filter-row">
            <span className="filter-row__label">YAŞ</span>
            <div className="pill-group">
              <button
                type="button"
                className={`filter-pill ${activeAgeGroup === 'all' ? 'is-active' : ''}`}
                onClick={() => onAgeGroupChange('all')}
              >
                Tümü ({books.length})
              </button>
              {AGE_GROUPS.map((ag) => (
                <button
                  key={ag.id}
                  type="button"
                  className={`filter-pill ${activeAgeGroup === ag.id ? 'is-active' : ''}`}
                  onClick={() => onAgeGroupChange(ag.id)}
                >
                  {ag.label} ({ageCounts[ag.id]})
                </button>
              ))}
            </div>
          </div>

          <div className="filter-row">
            <span className="filter-row__label">DÜNYA</span>
            <div className="pill-group">
              <button
                type="button"
                className={`filter-pill ${activeCategory === 'all' ? 'is-active' : ''}`}
                onClick={() => onCategoryChange('all')}
              >
                Tümü
              </button>
              {CATEGORY_LIST.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`filter-pill ${activeCategory === cat.id ? 'is-active' : ''}`}
                  onClick={() => onCategoryChange(cat.id)}
                >
                  <span className="filter-pill__dot" style={{ background: cat.accent }} />
                  {cat.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-row filter-row--split">
            <div className="filter-row__inline">
              <span className="filter-row__label">DURUM</span>
              <div className="pill-group">
                {(
                  [
                    ['all', 'Hepsi'],
                    ['want', 'Okumak İstiyoruz'],
                    ['reading', 'Okuyoruz'],
                    ['read', 'Okuduk'],
                    ['unread', 'Henüz Başlamadık'],
                  ] as const
                ).map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    className={`filter-pill ${statusFilter === val ? 'is-active' : ''}`}
                    onClick={() => setStatusFilter(val)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div className="sort-box">
              <SlidersHorizontal size={15} />
              <label htmlFor="sort-select">Sırala:</label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              >
                <option value="recommended">Önerilen sıra</option>
                <option value="pages-asc">Sayfa sayısı (azdan çoğa)</option>
                <option value="title">Alfabetik (A–Z)</option>
              </select>
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <p>Bu filtrelere uyan kitap bulunamadı.</p>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setQuery('');
                onAgeGroupChange('all');
                onCategoryChange('all');
                setStatusFilter('all');
              }}
            >
              Filtreleri Sıfırla
            </button>
          </div>
        ) : (
          <div className="book-grid">
            {filtered.map((book) => {
              const entry = entries[book.id];
              const cat = CATEGORY_MAP[book.category];
              return (
                <article
                  key={book.id}
                  className="book-card"
                  style={{ ['--card-accent' as string]: book.accentColor }}
                >
                  <button
                    type="button"
                    className="book-card__cover-btn"
                    onClick={() => onSelectBook(book)}
                    aria-label={`${book.title} detaylarını aç`}
                  >
                    <BookCover book={book} entry={entry} size="md" />
                  </button>

                  <div className="book-card__body">
                    <div className="book-card__top">
                      <span className="book-card__cat" style={{ color: cat?.accent }}>
                        {cat?.label}
                      </span>
                      {book.isCustom && <span className="book-card__custom-tag">Kendi Kitabımız</span>}
                    </div>

                    <h3 className="book-card__title">
                      <button type="button" onClick={() => onSelectBook(book)}>
                        {book.title}
                      </button>
                    </h3>
                    <p className="book-card__author">{book.author}</p>

                    <div className="book-card__meta">
                      <span>{book.publisher}</span>
                      <span>{book.ageRange}</span>
                      <span>{book.pageCount} sayfa</span>
                    </div>

                    <p className="book-card__summary">{book.summary}</p>

                    <div className="book-card__why">
                      <strong>Neden Öneriyoruz?</strong> {book.whyRecommended}
                    </div>

                    <div className="book-card__tags">
                      {book.tags.slice(0, 3).map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>

                    <div className="book-card__actions">
                      <button
                        type="button"
                        className={`card-action-btn ${entry?.status === 'want' ? 'is-selected' : ''}`}
                        onClick={() => onQuickStatus(book, 'want')}
                      >
                        <BookMarked size={14} />
                        <span>İstiyoruz</span>
                      </button>
                      <button
                        type="button"
                        className={`card-action-btn ${entry?.status === 'read' ? 'is-selected is-done' : ''}`}
                        onClick={() => onQuickStatus(book, 'read')}
                      >
                        <Check size={14} />
                        <span>Okuduk</span>
                      </button>
                      <button
                        type="button"
                        className="card-detail-btn"
                        onClick={() => onSelectBook(book)}
                      >
                        Not / Detay
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

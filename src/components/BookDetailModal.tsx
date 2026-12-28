import { Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { RATING_EMOJIS } from '../data/badges';
import { CATEGORY_MAP } from '../data/books';
import type { Book, ReadingLogEntry, ReadingStatus } from '../types';
import { BookCover } from './BookCover';

interface BookDetailModalProps {
  book: Book;
  entry?: ReadingLogEntry;
  readerName?: string;
  onSave: (entry: ReadingLogEntry) => void;
  onDeleteEntry: (bookId: string) => void;
  onDeleteCustomBook?: (bookId: string) => void;
  onClose: () => void;
}

export function BookDetailModal({
  book,
  entry,
  readerName,
  onSave,
  onDeleteEntry,
  onDeleteCustomBook,
  onClose,
}: BookDetailModalProps) {
  const [status, setStatus] = useState<ReadingStatus>(entry?.status || 'want');
  const [startDate, setStartDate] = useState(entry?.startDate || '');
  const [finishDate, setFinishDate] = useState(entry?.finishDate || '');
  const [pagesRead, setPagesRead] = useState<string>(
    entry?.pagesRead !== undefined ? String(entry.pagesRead) : String(book.pageCount)
  );
  const [rating, setRating] = useState<number>(entry?.rating || 0);
  const [thoughts, setThoughts] = useState(entry?.thoughts || '');
  const [favoriteCharacter, setFavoriteCharacter] = useState(entry?.favoriteCharacter || '');
  const [newWords, setNewWords] = useState(entry?.newWords || '');

  const cat = CATEGORY_MAP[book.category];

  const handleStatusClick = (next: ReadingStatus) => {
    setStatus(next);
    const today = new Date().toISOString().slice(0, 10);
    if (next === 'reading' && !startDate) setStartDate(today);
    if (next === 'read') {
      if (!finishDate) setFinishDate(today);
      if (!pagesRead || Number(pagesRead) === 0) setPagesRead(String(book.pageCount));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      bookId: book.id,
      status,
      startDate: startDate || undefined,
      finishDate: finishDate || undefined,
      pagesRead: pagesRead ? Math.max(0, Number(pagesRead)) : undefined,
      rating: rating || undefined,
      thoughts: thoughts.trim() || undefined,
      favoriteCharacter: favoriteCharacter.trim() || undefined,
      newWords: newWords.trim() || undefined,
      customBook: book.isCustom ? book : undefined,
      updatedAt: new Date().toISOString(),
    });
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={book.title}
      onClick={onClose}
    >
      <div className="modal-card modal-card--wide" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Kapat">
          <X size={20} />
        </button>

        <div className="detail-layout">
          <div className="detail-left" style={{ ['--card-accent' as string]: book.accentColor }}>
            <BookCover book={book} entry={entry} size="lg" />
            <div className="detail-info">
              <span className="detail-cat" style={{ color: cat?.accent }}>
                {cat?.label}
              </span>
              <h2>{book.title}</h2>
              <p className="detail-author">{book.author}</p>
              <div className="detail-meta-pills">
                <span>{book.publisher}</span>
                <span>{book.ageRange}</span>
                <span>{book.pageCount} sayfa</span>
              </div>
              <p className="detail-summary">{book.summary}</p>
              <div className="detail-why">
                <strong>Neden Öneriyoruz?</strong>
                <p>{book.whyRecommended}</p>
              </div>
            </div>
          </div>

          <form className="detail-form" onSubmit={handleSubmit}>
            <h3>Okuma Günlüğü Notu</h3>

            <div className="form-field">
              <label>Okuma Durumu</label>
              <div className="status-segmented">
                {(
                  [
                    ['want', 'Okumak İstiyoruz'],
                    ['reading', 'Okuyoruz'],
                    ['read', 'Okuduk'],
                  ] as const
                ).map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    className={status === val ? 'is-active' : ''}
                    onClick={() => handleStatusClick(val)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-row-3">
              <div className="form-field">
                <label htmlFor="start-date">Başlangıç</label>
                <input
                  id="start-date"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="finish-date">Bitiş</label>
                <input
                  id="finish-date"
                  type="date"
                  value={finishDate}
                  onChange={(e) => setFinishDate(e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="pages-read">Okunan Sayfa</label>
                <input
                  id="pages-read"
                  type="number"
                  min={0}
                  max={2000}
                  value={pagesRead}
                  onChange={(e) => setPagesRead(e.target.value)}
                />
              </div>
            </div>

            <div className="form-field">
              <label>{readerName ? `${readerName} Puanı` : 'Okur Puanı'} (1–5 Yıldız)</label>
              <div className="emoji-rating">
                {RATING_EMOJIS.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    className={`emoji-rating__btn ${rating === r.value ? 'is-active' : ''}`}
                    onClick={() => setRating(rating === r.value ? 0 : r.value)}
                  >
                    <span className="emoji-rating__face">{r.emoji}</span>
                    <span className="emoji-rating__stars">{'★'.repeat(r.value)}</span>
                    <span className="emoji-rating__label">{r.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="thoughts">Kitap Hakkında Düşüncelerimiz</label>
              <textarea
                id="thoughts"
                rows={3}
                value={thoughts}
                onChange={(e) => setThoughts(e.target.value)}
                placeholder="En çok hangi bölüm heyecanlıydı? Neye güldük?"
              />
            </div>

            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="fav-char">En Sevdiğim Kahraman</label>
                <input
                  id="fav-char"
                  type="text"
                  value={favoriteCharacter}
                  onChange={(e) => setFavoriteCharacter(e.target.value)}
                  placeholder="ör. Charlie, Roz, Fil Necati..."
                />
              </div>
              <div className="form-field">
                <label htmlFor="new-words">Yeni Öğrendiğim Kelimeler</label>
                <input
                  id="new-words"
                  type="text"
                  value={newWords}
                  onChange={(e) => setNewWords(e.target.value)}
                  placeholder="ör. kâşif, pusula, gezegen..."
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-save">
                Günlüğe Kaydet
              </button>
              {entry && (
                <button
                  type="button"
                  className="btn-danger-ghost"
                  onClick={() => {
                    onDeleteEntry(book.id);
                    onClose();
                  }}
                >
                  <Trash2 size={15} />
                  <span>Kaydı Sil</span>
                </button>
              )}
              {book.isCustom && onDeleteCustomBook && (
                <button
                  type="button"
                  className="btn-danger-ghost"
                  onClick={() => {
                    onDeleteCustomBook(book.id);
                    onClose();
                  }}
                >
                  <Trash2 size={15} />
                  <span>Kitabı Kaldır</span>
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

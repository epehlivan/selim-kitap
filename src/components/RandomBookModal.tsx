import { Dices, X } from 'lucide-react';
import { useState } from 'react';
import type { Book, ReadingLogEntry } from '../types';
import { BookCover } from './BookCover';

interface RandomBookModalProps {
  books: Book[];
  entries: Record<string, ReadingLogEntry>;
  onSelectBook: (book: Book) => void;
  onClose: () => void;
}

export function RandomBookModal({ books, entries, onSelectBook, onClose }: RandomBookModalProps) {
  const unreadPool = books.filter((b) => entries[b.id]?.status !== 'read');
  const pool = unreadPool.length > 0 ? unreadPool : books;

  const [picked, setPicked] = useState<Book>(() => pool[Math.floor(Math.random() * pool.length)]);

  const reroll = () => {
    const others = pool.filter((b) => b.id !== picked.id);
    const nextPool = others.length > 0 ? others : pool;
    setPicked(nextPool[Math.floor(Math.random() * nextPool.length)]);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Bu Akşam Ne Okuyalım?"
      onClick={onClose}
    >
      <div className="modal-card modal-card--random" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Kapat">
          <X size={20} />
        </button>

        <p className="section-eyebrow">BU AKŞAM NE OKUYALIM?</p>
        <div className="random-pick">
          <BookCover book={picked} entry={entries[picked.id]} size="lg" />
          <div className="random-pick__info">
            <h3>{picked.title}</h3>
            <p className="detail-author">
              {picked.author} · {picked.pageCount} sayfa · {picked.ageRange}
            </p>
            <p className="detail-summary">{picked.summary}</p>
            <div className="detail-why">
              <strong>Neden bu akşam?</strong>
              <p>{picked.whyRecommended}</p>
            </div>
            <div className="random-pick__actions">
              <button
                type="button"
                className="btn-save"
                onClick={() => {
                  onClose();
                  onSelectBook(picked);
                }}
              >
                Günlükte Aç / İşaretle
              </button>
              <button type="button" className="btn-secondary" onClick={reroll}>
                <Dices size={16} />
                <span>Başka Kitap Çek</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { RATING_EMOJIS } from '../data/badges';
import type { Book, ReadingLogEntry } from '../types';

interface BookCoverProps {
  book: Book;
  entry?: ReadingLogEntry;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const STATUS_LABELS: Record<string, { text: string; cls: string }> = {
  want: { text: 'Okumak İstiyoruz', cls: 'status-want' },
  reading: { text: 'Okuyoruz', cls: 'status-reading' },
  read: { text: 'Okuduk ✓', cls: 'status-finished' },
};

export function BookCover({ book, entry, size = 'md', className = '' }: BookCoverProps) {
  const [imgError, setImgError] = useState(false);
  const statusInfo = entry ? STATUS_LABELS[entry.status] : null;
  const ratingObj = entry?.rating ? RATING_EMOJIS.find((r) => r.value === entry.rating) : null;

  return (
    <div
      className={`book-cover book-cover--${size} ${className}`}
      style={{ ['--book-accent' as string]: book.accentColor }}
    >
      {!imgError && book.coverUrl ? (
        <img
          src={book.coverUrl}
          alt={`${book.title} kapak görseli`}
          loading="lazy"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="book-cover__fallback">
          <span className="book-cover__fallback-pub">{book.publisher || 'Okuma Kutusu'}</span>
          <strong className="book-cover__fallback-title">{book.title}</strong>
          <span className="book-cover__fallback-author">{book.author}</span>
        </div>
      )}

      {statusInfo && (
        <span className={`book-cover__badge ${statusInfo.cls}`}>{statusInfo.text}</span>
      )}

      {ratingObj && (
        <span
          className="book-cover__rating"
          title={`Okur puanı: ${entry?.rating}/5 (${ratingObj.label})`}
        >
          {ratingObj.emoji} {'★'.repeat(entry?.rating || 0)}
        </span>
      )}
    </div>
  );
}

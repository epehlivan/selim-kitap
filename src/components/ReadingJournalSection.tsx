import {
  Award,
  BookOpen,
  Cloud,
  CloudOff,
  Download,
  Flame,
  NotebookPen,
  Plus,
  Upload,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { RATING_EMOJIS } from '../data/badges';
import type { BadgeInfo, Book, ReadingLogEntry, ReadingStats, ReadingStatus } from '../types';
import { BookCover } from './BookCover';

interface ReadingJournalSectionProps {
  books: Book[];
  entries: Record<string, ReadingLogEntry>;
  stats: ReadingStats;
  badges: BadgeInfo[];
  readerName: string;
  isCloudSynced: boolean;
  onOpenAuth: () => void;
  onSelectBook: (book: Book) => void;
  onOpenAddBook: () => void;
  onExportBackup: () => void;
  onImportBackup: (file: File) => Promise<void>;
}

const STATUS_TABS: { id: 'all' | ReadingStatus; label: string }[] = [
  { id: 'all', label: 'Tümü' },
  { id: 'reading', label: 'Şu An Okuyoruz' },
  { id: 'read', label: 'Okuduk' },
  { id: 'want', label: 'Okumak İstiyoruz' },
];

export function ReadingJournalSection({
  books,
  entries,
  stats,
  badges,
  readerName,
  isCloudSynced,
  onOpenAuth,
  onSelectBook,
  onOpenAddBook,
  onExportBackup,
  onImportBackup,
}: ReadingJournalSectionProps) {
  const [tab, setTab] = useState<'all' | ReadingStatus>('all');
  const [backupMsg, setBackupMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const bookMap = new Map(books.map((b) => [b.id, b]));
  const loggedItems = Object.values(entries)
    .map((entry) => ({ entry, book: bookMap.get(entry.bookId) || entry.customBook }))
    .filter((item): item is { entry: ReadingLogEntry; book: Book } => Boolean(item.book))
    .filter((item) => tab === 'all' || item.entry.status === tab)
    .sort((a, b) => (b.entry.updatedAt || '').localeCompare(a.entry.updatedAt || ''));

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await onImportBackup(file);
      setBackupMsg('Yedek başarıyla yüklendi!');
      setTimeout(() => setBackupMsg(null), 4000);
    } catch (err) {
      setBackupMsg(err instanceof Error ? err.message : 'Yedek yüklenemedi.');
    } finally {
      e.target.value = '';
    }
  };

  const journalHeading = readerName ? `${readerName} · Okuma Defteri` : 'Okuma Defteri';

  return (
    <section id="gunluk" className="journal-section">
      <div className="section-container">
        <div className="section-head">
          <div>
            <p className="section-eyebrow">AİLE OKUMA GÜNLÜĞÜ</p>
            <h2 className="section-title">{journalHeading}</h2>
            <p className="section-lead">
              Okuduğunuz kitapları, puanları, en sevilen kahramanları ve yeni öğrenilen kelimeleri
              burada biriktirin.
            </p>
          </div>
          <div className="journal-backup-actions">
            <button
              type="button"
              className={`sync-pill-btn ${isCloudSynced ? 'is-cloud' : 'is-local'}`}
              onClick={onOpenAuth}
            >
              {isCloudSynced ? <Cloud size={15} /> : <CloudOff size={15} />}
              <span>{isCloudSynced ? 'Bulutta kayıtlı' : 'Sadece bu cihazda (Yerel)'}</span>
            </button>
            <button type="button" className="btn-primary-outline" onClick={onOpenAddBook}>
              <Plus size={16} />
              <span>Kitap Ekle</span>
            </button>
            <button type="button" className="btn-secondary" onClick={onExportBackup}>
              <Download size={15} />
              <span>Yedeği İndir</span>
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={15} />
              <span>Yedeği Yükle</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
          </div>
        </div>

        {backupMsg && <div className="backup-toast">{backupMsg}</div>}

        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-card__icon">
              <BookOpen size={20} />
            </span>
            <div>
              <strong className="stat-card__value">{stats.finishedCount}</strong>
              <span className="stat-card__label">Bitirilen Kitap</span>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-card__icon">
              <NotebookPen size={20} />
            </span>
            <div>
              <strong className="stat-card__value">{stats.totalPages.toLocaleString('tr-TR')}</strong>
              <span className="stat-card__label">Okunan Sayfa</span>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-card__icon">
              <Flame size={20} />
            </span>
            <div>
              <strong className="stat-card__value">{stats.streakDays} gün</strong>
              <span className="stat-card__label">Okuma Serisi</span>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-card__icon">
              <Award size={20} />
            </span>
            <div>
              <strong className="stat-card__value">
                {badges.filter((b) => b.unlocked).length} / {badges.length}
              </strong>
              <span className="stat-card__label">Kazanılan Rozet</span>
            </div>
          </div>
        </div>

        <div className="journal-tabs">
          {STATUS_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`filter-pill ${tab === t.id ? 'is-active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {loggedItems.length === 0 ? (
          <div className="empty-state">
            <p>
              Bu sekmede henüz kayıtlı kitap yok. Yukarıdaki önerilerden bir kitaba tıklayıp
              “Okuyoruz” veya “Okuduk” olarak işaretleyebilir ya da kendi kitabınızı ekleyebilirsiniz.
            </p>
            <button type="button" className="btn-primary-outline" onClick={onOpenAddBook}>
              <Plus size={16} />
              <span>İlk Kitabı Ekle</span>
            </button>
          </div>
        ) : (
          <div className="journal-list">
            {loggedItems.map(({ book, entry }) => {
              const ratingObj = entry.rating
                ? RATING_EMOJIS.find((r) => r.value === entry.rating)
                : null;
              return (
                <article key={book.id} className="journal-card">
                  <BookCover book={book} entry={entry} size="sm" />
                  <div className="journal-card__content">
                    <div className="journal-card__head">
                      <div>
                        <h3>{book.title}</h3>
                        <p className="journal-card__author">
                          {book.author} · {entry.pagesRead || book.pageCount} sayfa
                        </p>
                      </div>
                      <button
                        type="button"
                        className="card-detail-btn"
                        onClick={() => onSelectBook(book)}
                      >
                        Notu Düzenle
                      </button>
                    </div>

                    <div className="journal-card__dates">
                      {entry.startDate && <span>Başlangıç: {entry.startDate}</span>}
                      {entry.finishDate && <span>Bitiş: {entry.finishDate}</span>}
                      {ratingObj && (
                        <span className="journal-card__rating">
                          {ratingObj.emoji} {entry.rating}/5 · {ratingObj.label}
                        </span>
                      )}
                    </div>

                    {entry.thoughts && (
                      <p className="journal-card__note">
                        <strong>Düşüncelerimiz:</strong> “{entry.thoughts}”
                      </p>
                    )}

                    <div className="journal-card__extras">
                      {entry.favoriteCharacter && (
                        <span>
                          <strong>Favori Kahraman:</strong> {entry.favoriteCharacter}
                        </span>
                      )}
                      {entry.newWords && (
                        <span>
                          <strong>Yeni Kelimeler:</strong> {entry.newWords}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div id="rozetler" className="badges-block">
          <div className="badges-block__head">
            <p className="section-eyebrow">BAŞARI ROZETLERİ</p>
            <h3>Okudukça açılan rozetler</h3>
          </div>
          <div className="badges-grid">
            {badges.map((b) => {
              const pct = Math.min(100, Math.round((b.progress / b.target) * 100));
              return (
                <div key={b.id} className={`badge-card ${b.unlocked ? 'is-unlocked' : 'is-locked'}`}>
                  <div className="badge-card__icon" aria-hidden="true">
                    {b.icon}
                  </div>
                  <div className="badge-card__body">
                    <div className="badge-card__title-row">
                      <strong>{b.title}</strong>
                      <span>{b.unlocked ? 'Açıldı!' : `${b.progress}/${b.target}`}</span>
                    </div>
                    <p>{b.description}</p>
                    <div className="badge-card__bar">
                      <span style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

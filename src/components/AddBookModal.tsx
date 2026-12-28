import { X } from 'lucide-react';
import { useState } from 'react';
import { AGE_GROUPS, CATEGORY_LIST } from '../data/books';
import type { AgeGroup, Book, BookCategory, ReadingStatus } from '../types';

interface AddBookModalProps {
  onAdd: (book: Book, initialStatus: ReadingStatus) => void;
  onClose: () => void;
}

export function AddBookModal({ onAdd, onClose }: AddBookModalProps) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [publisher, setPublisher] = useState('');
  const [pageCount, setPageCount] = useState('120');
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('7-8');
  const [category, setCategory] = useState<BookCategory>('macera');
  const [status, setStatus] = useState<ReadingStatus>('reading');
  const [summary, setSummary] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const catMeta = CATEGORY_LIST.find((c) => c.id === category);
    const ageMeta = AGE_GROUPS.find((a) => a.id === ageGroup);
    const id = 'custom-' + Date.now().toString(36);
    const book: Book = {
      id,
      title: title.trim(),
      author: author.trim() || 'Belirtilmedi',
      publisher: publisher.trim() || 'Kendi Kitaplığımız',
      ageGroup,
      ageRange: ageMeta?.label || '7–8 Yaş',
      pageCount: Math.max(10, Number(pageCount) || 100),
      category,
      tags: ['Kendi Kitabımız'],
      summary: summary.trim() || 'Aile kitaplığımızdan okuma günlüğüne eklendi.',
      whyRecommended: 'Birlikte seçtiğimiz özel kitap.',
      coverUrl: '',
      accentColor: catMeta?.accent || '#F26430',
      isCustom: true,
    };
    onAdd(book, status);
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Katalog Dışı Kitap Ekle"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Kapat">
          <X size={20} />
        </button>

        <h2>Katalog Dışı Kitap Ekle</h2>
        <p className="modal-sub">
          Evdeki kitaplıktan veya kütüphaneden aldığınız herhangi bir kitabı okuma günlüğünüze
          ekleyin.
        </p>

        <form className="detail-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="custom-title">Kitap Adı *</label>
            <input
              id="custom-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="ör. Küçük Fil’in Büyük Yolculuğu"
            />
          </div>

          <div className="form-row-2">
            <div className="form-field">
              <label htmlFor="custom-author">Yazar</label>
              <input
                id="custom-author"
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Yazar adı"
              />
            </div>
            <div className="form-field">
              <label htmlFor="custom-pub">Yayınevi</label>
              <input
                id="custom-pub"
                type="text"
                value={publisher}
                onChange={(e) => setPublisher(e.target.value)}
                placeholder="ör. Can Çocuk"
              />
            </div>
          </div>

          <div className="form-row-3">
            <div className="form-field">
              <label htmlFor="custom-pages">Sayfa Sayısı</label>
              <input
                id="custom-pages"
                type="number"
                min={10}
                max={1500}
                value={pageCount}
                onChange={(e) => setPageCount(e.target.value)}
              />
            </div>
            <div className="form-field">
              <label htmlFor="custom-age">Yaş Grubu</label>
              <select
                id="custom-age"
                value={ageGroup}
                onChange={(e) => setAgeGroup(e.target.value as AgeGroup)}
              >
                {AGE_GROUPS.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="custom-cat">Kategori</label>
              <select
                id="custom-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as BookCategory)}
              >
                {CATEGORY_LIST.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-field">
            <label>Başlangıç Durumu</label>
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
                  onClick={() => setStatus(val)}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="custom-summary">Kısa Not (İsteğe bağlı)</label>
            <textarea
              id="custom-summary"
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Kitap ne anlatıyor?"
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-save">
              Kitabı Günlüğe Ekle
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

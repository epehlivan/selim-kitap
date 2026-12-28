import type { BadgeInfo, Book, ReadingLogEntry, ReadingStats } from '../types';

function computeStreakDays(entries: Record<string, ReadingLogEntry>): number {
  const dateSet = new Set<string>();
  for (const e of Object.values(entries)) {
    if (e.finishDate) dateSet.add(e.finishDate);
    if (e.startDate) dateSet.add(e.startDate);
    if (e.updatedAt) dateSet.add(e.updatedAt.slice(0, 10));
  }
  if (dateSet.size === 0) return 0;

  const sorted = Array.from(dateSet).sort().reverse();
  let streak = 1;
  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1] + 'T00:00:00');
    const curr = new Date(sorted[i] + 'T00:00:00');
    const diffDays = Math.round((prev.getTime() - curr.getTime()) / 86400000);
    if (diffDays === 1) {
      streak += 1;
    } else if (diffDays > 1) {
      break;
    }
  }
  return streak;
}

export function computeReadingStats(
  books: Book[],
  entries: Record<string, ReadingLogEntry>
): ReadingStats {
  const bookMap = new Map(books.map((b) => [b.id, b]));
  let finishedCount = 0;
  let readingCount = 0;
  let wantCount = 0;
  let totalPages = 0;
  let notesCount = 0;
  const finishedCats = new Set<string>();

  for (const entry of Object.values(entries)) {
    const book = bookMap.get(entry.bookId) || entry.customBook;
    if (entry.status === 'read') {
      finishedCount += 1;
      totalPages += entry.pagesRead && entry.pagesRead > 0 ? entry.pagesRead : book?.pageCount || 0;
      if (book) finishedCats.add(book.category);
    } else if (entry.status === 'reading') {
      readingCount += 1;
      totalPages += entry.pagesRead && entry.pagesRead > 0 ? entry.pagesRead : 0;
    } else if (entry.status === 'want') {
      wantCount += 1;
    }

    if (
      (entry.thoughts && entry.thoughts.trim().length > 0) ||
      (entry.favoriteCharacter && entry.favoriteCharacter.trim().length > 0) ||
      (entry.newWords && entry.newWords.trim().length > 0)
    ) {
      notesCount += 1;
    }
  }

  return {
    finishedCount,
    readingCount,
    wantCount,
    totalPages,
    notesCount,
    streakDays: computeStreakDays(entries),
    categoriesFinished: finishedCats.size,
  };
}

export function computeBadges(stats: ReadingStats): BadgeInfo[] {
  return [
    {
      id: 'ilk-kivilcim',
      title: 'İlk Kıvılcım',
      description: 'İlk kitabını bitirip günlüğe kaydet.',
      icon: '✨',
      unlocked: stats.finishedCount >= 1,
      progress: Math.min(stats.finishedCount, 1),
      target: 1,
    },
    {
      id: 'kitap-kurdu',
      title: 'Kitap Kurdu',
      description: '3 kitabı baştan sona bitir.',
      icon: '🐛',
      unlocked: stats.finishedCount >= 3,
      progress: Math.min(stats.finishedCount, 3),
      target: 3,
    },
    {
      id: 'usta-okur',
      title: 'Usta Okur',
      description: '5 kitap bitirerek kütüphane şampiyonu ol.',
      icon: '🏆',
      unlocked: stats.finishedCount >= 5,
      progress: Math.min(stats.finishedCount, 5),
      target: 5,
    },
    {
      id: 'sayfa-kasifi',
      title: '500 Sayfa Kâşifi',
      description: 'Toplamda 500 sayfa oku.',
      icon: '🧭',
      unlocked: stats.totalPages >= 500,
      progress: Math.min(stats.totalPages, 500),
      target: 500,
    },
    {
      id: 'bin-sayfa',
      title: '1000 Sayfa Kahramanı',
      description: 'Toplamda 1000 sayfaya ulaş.',
      icon: '🚀',
      unlocked: stats.totalPages >= 1000,
      progress: Math.min(stats.totalPages, 1000),
      target: 1000,
    },
    {
      id: 'not-tutucu',
      title: 'Not Tutucu',
      description: '3 kitaba düşüncelerini veya yeni kelimelerini yaz.',
      icon: '📝',
      unlocked: stats.notesCount >= 3,
      progress: Math.min(stats.notesCount, 3),
      target: 3,
    },
    {
      id: 'dunya-gezgini',
      title: 'Dünya Gezgini',
      description: 'En az 3 farklı kategoriden kitap bitir.',
      icon: '🌍',
      unlocked: stats.categoriesFinished >= 3,
      progress: Math.min(stats.categoriesFinished, 3),
      target: 3,
    },
    {
      id: 'seri-okur',
      title: 'Okuma Serisi',
      description: 'Günlükte 3 günlük okuma serisi yakala.',
      icon: '🔥',
      unlocked: stats.streakDays >= 3,
      progress: Math.min(stats.streakDays, 3),
      target: 3,
    },
  ];
}

export const RATING_EMOJIS: { value: number; emoji: string; label: string }[] = [
  { value: 1, emoji: '😐', label: 'Eh işte' },
  { value: 2, emoji: '🙂', label: 'Fena değil' },
  { value: 3, emoji: '😊', label: 'Beğendim' },
  { value: 4, emoji: '🤩', label: 'Çok sevdim!' },
  { value: 5, emoji: '🚀', label: 'Efsane!' },
];

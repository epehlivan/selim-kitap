export type BookCategory = 'macera' | 'bilim' | 'mizah' | 'doga' | 'klasik';

export type AgeGroup = '5-6' | '7-8' | '9-10' | '11-12';

export type ReadingStatus = 'want' | 'reading' | 'read';

export type ThemeMode = 'hareketli' | 'klasik';

export interface Book {
  id: string;
  title: string;
  author: string;
  publisher: string;
  ageGroup: AgeGroup;
  ageRange: string;
  pageCount: number;
  category: BookCategory;
  tags: string[];
  summary: string;
  whyRecommended: string;
  coverUrl: string;
  accentColor: string;
  isCustom?: boolean;
}

export interface ReadingLogEntry {
  bookId: string;
  status: ReadingStatus;
  startDate?: string;
  finishDate?: string;
  pagesRead?: number;
  rating?: number; // 1..5
  thoughts?: string;
  favoriteCharacter?: string;
  newWords?: string;
  customBook?: Book;
  updatedAt: string;
}

export interface ReaderProfile {
  readerName: string;
  theme: ThemeMode;
  updatedAt?: string;
}

export interface ReadingLogSnapshot {
  version: 2;
  exportedAt: string;
  profile?: ReaderProfile;
  entries: Record<string, ReadingLogEntry>;
  customBooks: Book[];
}

export interface CategoryMeta {
  id: BookCategory;
  label: string;
  shortLabel: string;
  accent: string;
  bgDark: string;
  bgLight: string;
  chapterTitle: string;
  chapterSubtitle: string;
  chapterEyebrow: string;
}

export interface BadgeInfo {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
  target: number;
}

export interface ReadingStats {
  finishedCount: number;
  readingCount: number;
  wantCount: number;
  totalPages: number;
  notesCount: number;
  streakDays: number;
  categoriesFinished: number;
}

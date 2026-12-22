import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, Dices } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CATEGORY_LIST } from '../data/books';
import type { Book, BookCategory, ReadingLogEntry } from '../types';

gsap.registerPlugin(ScrollTrigger);

interface StoryJourneyProps {
  books: Book[];
  entries: Record<string, ReadingLogEntry>;
  onSelectBook: (book: Book) => void;
  onJumpToCategory: (cat: BookCategory) => void;
  onOpenRandom: () => void;
}

const CHAPTER_CONFIG: {
  id: string;
  railLabel: string;
  category: BookCategory;
  extraCategory?: BookCategory;
  featuredIds: string[];
  themeClass: string;
}[] = [
  {
    id: 'bolum-macera',
    railLabel: 'Macera',
    category: 'macera',
    featuredIds: ['charlie-cikolata', 'matilda', 'afacan-besler-define'],
    themeClass: 'chapter--macera',
  },
  {
    id: 'bolum-bilim',
    railLabel: 'Bilim & Uzay',
    category: 'bilim',
    featuredIds: ['vahsi-robot', 'george-evrenin-anahtari', 'kasif-bilgin-uzay'],
    themeClass: 'chapter--bilim',
  },
  {
    id: 'bolum-mizah',
    railLabel: 'Mizah',
    category: 'mizah',
    featuredIds: ['kral-sakir-1', 'abartma-tozu', 'pippi-uzuncorap'],
    themeClass: 'chapter--mizah',
  },
  {
    id: 'bolum-doga',
    railLabel: 'Doğa & Klasik',
    category: 'doga',
    extraCategory: 'klasik',
    featuredIds: ['kucuk-prens', 'martiya-ucmayi-ogreten-kedi', 'yaman-tilki'],
    themeClass: 'chapter--doga',
  },
];

export function StoryJourney({
  books,
  entries,
  onSelectBook,
  onJumpToCategory,
  onOpenRandom,
}: StoryJourneyProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeRail, setActiveRail] = useState<string>('yolculuk');
  const [scrollPct, setScrollPct] = useState(0);
  const [railVisible, setRailVisible] = useState(true);

  const bookMap = new Map(books.map((b) => [b.id, b]));
  const heroBooks = ['kucuk-prens', 'kral-sakir-1', 'vahsi-robot']
    .map((id) => bookMap.get(id))
    .filter((b): b is Book => Boolean(b));

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const handleScrollProgress = () => {
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const pct = Math.max(0, Math.min(100, (-rect.top / total) * 100));
      setScrollPct(pct);
      setRailVisible(rect.bottom > window.innerHeight * 0.45);
    };
    window.addEventListener('scroll', handleScrollProgress, { passive: true });
    handleScrollProgress();

    if (prefersReduced) {
      return () => window.removeEventListener('scroll', handleScrollProgress);
    }

    const ctx = gsap.context(() => {
      // Hero book opening & floating covers scrub
      gsap.to('.hero-book__cover-front', {
        rotateY: -128,
        ease: 'none',
        scrollTrigger: {
          trigger: '.journey-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      });

      gsap.to('.hero-fan-card--0', {
        x: -36,
        y: -28,
        rotate: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: '.journey-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      gsap.to('.hero-fan-card--1', {
        y: -48,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: {
          trigger: '.journey-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      gsap.to('.hero-fan-card--2', {
        x: 38,
        y: -22,
        rotate: 13,
        ease: 'none',
        scrollTrigger: {
          trigger: '.journey-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      // Rail active section tracking
      const sections = ['yolculuk', ...CHAPTER_CONFIG.map((c) => c.id)];
      sections.forEach((secId) => {
        ScrollTrigger.create({
          trigger: `#${secId}`,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setActiveRail(secId),
          onEnterBack: () => setActiveRail(secId),
        });
      });

      // Per-chapter scrubbed parallax fan & text entrance
      gsap.utils.toArray<HTMLElement>('.journey-chapter').forEach((chapter) => {
        const cards = chapter.querySelectorAll('.chapter-card');
        if (cards[0]) {
          gsap.fromTo(
            cards[0],
            { y: 55, rotate: -14, x: 24 },
            {
              y: -28,
              rotate: -7,
              x: -10,
              ease: 'none',
              scrollTrigger: {
                trigger: chapter,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.9,
              },
            }
          );
        }
        if (cards[1]) {
          gsap.fromTo(
            cards[1],
            { y: 80, rotate: 9, x: -16 },
            {
              y: -36,
              rotate: 5,
              x: 12,
              ease: 'none',
              scrollTrigger: {
                trigger: chapter,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.9,
              },
            }
          );
        }
        if (cards[2]) {
          gsap.fromTo(
            cards[2],
            { y: 110, rotate: -3, scale: 0.95 },
            {
              y: -20,
              rotate: 1,
              scale: 1.03,
              ease: 'none',
              scrollTrigger: {
                trigger: chapter,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.9,
              },
            }
          );
        }
      });
    }, containerRef);

    return () => {
      ctx.revert();
      window.removeEventListener('scroll', handleScrollProgress);
    };
  }, []);

  const finishedTotal = Object.values(entries).filter((e) => e.status === 'finished').length;

  return (
    <div ref={containerRef} className="story-journey">
      {/* Top Scroll Progress Bar */}
      <div className="journey-progress" aria-hidden="true">
        <span style={{ width: `${scrollPct}%` }} />
      </div>

      {/* Right-Side Sticky Chapter Rail (inspired by Tekin coffee-bean journey) */}
      <aside className={`chapter-rail ${railVisible ? '' : 'is-hidden'}`} aria-label="Bölüm rehberi">
        <a
          href="#yolculuk"
          className={`chapter-rail__item ${activeRail === 'yolculuk' ? 'is-active' : ''}`}
        >
          <span>Giriş</span>
          <i />
        </a>
        {CHAPTER_CONFIG.map((ch) => (
          <a
            key={ch.id}
            href={`#${ch.id}`}
            className={`chapter-rail__item ${activeRail === ch.id ? 'is-active' : ''}`}
          >
            <span>{ch.railLabel}</span>
            <i />
          </a>
        ))}
        <a href="#oneriler" className="chapter-rail__item">
          <span>Katalog</span>
          <i />
        </a>
      </aside>

      {/* HERO SECTION */}
      <section id="yolculuk" className="journey-hero">
        <div className="journey-hero__bg" aria-hidden="true">
          <div className="hero-moon" />
          <div className="hero-stars" />
          <svg className="hero-hills" viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path
              d="M0,224L80,208C160,192,320,160,480,170.7C640,181,800,235,960,234.7C1120,235,1280,181,1360,154.7L1440,128L1440,320L0,320Z"
              fill="#0A2620"
            />
            <path
              d="M0,272L120,250.7C240,229,480,187,720,197.3C960,208,1200,272,1320,298.7L1440,320L1440,320L0,320Z"
              fill="#071C17"
            />
          </svg>
        </div>

        <div className="section-container journey-hero__grid">
          <div className="journey-hero__copy">
            <p className="hero-eyebrow">
              <span className="hero-eyebrow__dot" />
              SELİM İÇİN ÖZENLE SEÇİLMİŞ OKUMA DÜNYASI
            </p>
            <h1 className="hero-title">
              <em>Selim’in</em>
              <span>Kitap Dünyası</span>
            </h1>
            <p className="hero-lead">
              Kaydırdıkça kapağı açılan bir hikâye yolculuğu: macera, uzay, mizah ve zamansız
              klasikler. Okuduklarımızı not düşelim, rozetleri toplayalım.
            </p>

            <div className="hero-stats-pills">
              <span>
                <strong>{books.length}</strong> Seçkin Kitap
              </span>
              <span>
                <strong>7–10</strong> Yaş Odaklı
              </span>
              <span>
                <strong>{finishedTotal}</strong> Bitirilen Kitap
              </span>
            </div>

            <div className="hero-ctas">
              <a href="#bolum-macera" className="btn-hero-gold">
                <span>Yolculuğa Başla</span>
                <ArrowDown size={17} />
              </a>
              <button type="button" className="btn-hero-glass" onClick={onOpenRandom}>
                <Dices size={17} />
                <span>Bu Akşam Ne Okuyalım?</span>
              </button>
            </div>

            <div className="hero-world-chips">
              {CATEGORY_LIST.map((cat) => {
                const count = books.filter((b) => b.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className="world-chip"
                    onClick={() => onJumpToCategory(cat.id)}
                  >
                    <i style={{ background: cat.accent }} />
                    <span>{cat.shortLabel}</span>
                    <strong>{count}</strong>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3D Scroll-Opening Storybook + Flying Book Covers */}
          <div className="journey-hero__stage">
            <div className="hero-fan">
              {heroBooks.map((book, idx) => (
                <button
                  key={book.id}
                  type="button"
                  className={`hero-fan-card hero-fan-card--${idx}`}
                  onClick={() => onSelectBook(book)}
                  aria-label={`${book.title} kitabını incele`}
                >
                  <img src={book.coverUrl} alt={book.title} />
                  <span className="hero-fan-card__tag">{book.ageRange}</span>
                </button>
              ))}
            </div>

            <div className="hero-book" aria-hidden="true">
              <div className="hero-book__pages">
                <div className="hero-book__page-left">
                  <span>SELİM KİTAP</span>
                  <strong>Her sayfa yeni bir keşif...</strong>
                </div>
                <div className="hero-book__page-right">
                  <div className="hero-book__lines">
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </div>
              <div className="hero-book__cover-front">
                <span>★ 2026</span>
                <strong>Selim’in Okuma Atlası</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 SCROLL-DRIVEN STORY CHAPTERS */}
      {CHAPTER_CONFIG.map((ch) => {
        const meta = CATEGORY_LIST.find((c) => c.id === ch.category)!;
        const chapterBooks = books.filter(
          (b) => b.category === ch.category || (ch.extraCategory && b.category === ch.extraCategory)
        );
        const featured = ch.featuredIds
          .map((id) => bookMap.get(id))
          .filter((b): b is Book => Boolean(b));

        return (
          <section key={ch.id} id={ch.id} className={`journey-chapter ${ch.themeClass}`}>
            <div className="section-container journey-chapter__grid">
              <div className="journey-chapter__copy">
                <p className="chapter-eyebrow" style={{ color: meta.accent }}>
                  {meta.chapterEyebrow}
                </p>
                <h2 className="chapter-title">{meta.chapterTitle}</h2>
                <p className="chapter-subtitle">{meta.chapterSubtitle}</p>

                <div className="chapter-pills">
                  {chapterBooks.slice(0, 8).map((book) => (
                    <button
                      key={book.id}
                      type="button"
                      className="chapter-book-pill"
                      onClick={() => onSelectBook(book)}
                    >
                      {book.title}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className="btn-chapter-cta"
                  onClick={() => onJumpToCategory(ch.category)}
                >
                  <span>Bu dünyayı katalogda gör</span>
                  <ArrowRight size={16} />
                </button>
              </div>

              <div className="journey-chapter__deck">
                {featured.map((book, idx) => (
                  <button
                    key={book.id}
                    type="button"
                    className={`chapter-card chapter-card--${idx}`}
                    onClick={() => onSelectBook(book)}
                    aria-label={`${book.title} detayını aç`}
                  >
                    <img src={book.coverUrl} alt={book.title} loading="lazy" />
                    <span className="chapter-card__pill">{book.pageCount} sf</span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

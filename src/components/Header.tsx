import { BookOpen, Cloud, CloudOff, Dices, Menu, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import type { ThemeMode } from '../types';

interface HeaderProps {
  theme: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
  loggedCount: number;
  readerName: string;
  isCloudSynced: boolean;
  onOpenAuth: () => void;
  onOpenRandom: () => void;
  onOpenAddBook: () => void;
}

export function Header({
  theme,
  onThemeChange,
  loggedCount,
  readerName,
  isCloudSynced,
  onOpenAuth,
  onOpenRandom,
  onOpenAddBook,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a href="#top" className="brand">
          <span className="brand__icon" aria-hidden="true">
            <BookOpen size={20} strokeWidth={2.4} />
          </span>
          <span className="brand__text">
            <strong>Okuma</strong> <span>Kutusu</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Ana gezinme">
          {theme === 'hareketli' && (
            <a href="#yolculuk" className="site-nav__link">
              Kitap Yolculuğu
            </a>
          )}
          <a href="#oneriler" className="site-nav__link">
            Öneriler
          </a>
          <a href="#gunluk" className="site-nav__link">
            Okuma Günlüğü
            <span className="site-nav__pill">{loggedCount}</span>
          </a>
          <a href="#rozetler" className="site-nav__link">
            Rozetler
          </a>
        </nav>

        <div className="site-header__actions">
          <button
            type="button"
            className={`btn-cloud-chip ${isCloudSynced ? 'is-synced' : ''}`}
            onClick={onOpenAuth}
            title="Okur profili ve bulut eşitleme"
          >
            {isCloudSynced ? <Cloud size={15} /> : <CloudOff size={15} />}
            <span>
              {readerName
                ? readerName
                : isCloudSynced
                  ? 'Bulut Açık'
                  : 'Giriş Yap / Bulut'}
            </span>
          </button>

          <button type="button" className="btn-surprise" onClick={onOpenRandom}>
            <Dices size={16} />
            <span>Ne Okuyalım?</span>
          </button>

          <div className="theme-toggle" role="group" aria-label="Tema seçimi">
            <button
              type="button"
              className={`theme-toggle__btn ${theme === 'hareketli' ? 'is-active' : ''}`}
              onClick={() => onThemeChange('hareketli')}
              aria-pressed={theme === 'hareketli'}
            >
              <Sparkles size={13} />
              <span>Hareketli Tema</span>
            </button>
            <button
              type="button"
              className={`theme-toggle__btn ${theme === 'klasik' ? 'is-active' : ''}`}
              onClick={() => onThemeChange('klasik')}
              aria-pressed={theme === 'klasik'}
            >
              <span>Klasik Tema</span>
            </button>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menüyü aç veya kapat"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          {theme === 'hareketli' && (
            <a href="#yolculuk" onClick={() => setMenuOpen(false)}>
              Kitap Yolculuğu
            </a>
          )}
          <a href="#oneriler" onClick={() => setMenuOpen(false)}>
            Öneriler
          </a>
          <a href="#gunluk" onClick={() => setMenuOpen(false)}>
            Okuma Günlüğü ({loggedCount})
          </a>
          <a href="#rozetler" onClick={() => setMenuOpen(false)}>
            Rozetler
          </a>
          <div className="mobile-drawer__actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setMenuOpen(false);
                onOpenAuth();
              }}
            >
              {isCloudSynced ? <Cloud size={15} /> : <CloudOff size={15} />}
              <span>{isCloudSynced ? 'Bulut Hesabı / Profil' : 'Giriş Yap / Bulut Kaydı'}</span>
            </button>
            <button
              type="button"
              className="btn-surprise"
              onClick={() => {
                setMenuOpen(false);
                onOpenRandom();
              }}
            >
              <Dices size={16} />
              <span>Bu Akşam Ne Okuyalım?</span>
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setMenuOpen(false);
                onOpenAddBook();
              }}
            >
              + Katalog Dışı Kitap Ekle
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

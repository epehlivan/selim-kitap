import { Cloud, CloudOff, LogOut, MailCheck, User, X } from 'lucide-react';
import { useState } from 'react';
import { supabase } from '../lib/supabase';
import type { User as SupabaseUser } from '@supabase/supabase-js';

interface AuthProfileModalProps {
  user: SupabaseUser | null;
  readerName: string;
  onSaveReaderName: (name: string) => Promise<void>;
  onClose: () => void;
}

export function AuthProfileModal({
  user,
  readerName,
  onSaveReaderName,
  onClose,
}: AuthProfileModalProps) {
  const [nameInput, setNameInput] = useState(readerName);
  const [nameSaved, setNameSaved] = useState(false);

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    try {
      await onSaveReaderName(nameInput.trim());
      setNameSaved(true);
      setTimeout(() => setNameSaved(false), 2500);
    } catch {
      setErrorMsg('Okur adı kaydedilirken bir hata oluştu.');
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErrorMsg(null);
    setInfoMsg(null);
    try {
      if (mode === 'signin') {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) {
          if (error.message.toLowerCase().includes('email not confirmed')) {
            setErrorMsg('E-posta adresiniz henüz doğrulanmamış. Lütfen gelen kutunuzdaki doğrulama bağlantısına tıklayın.');
          } else if (error.message.toLowerCase().includes('invalid login')) {
            setErrorMsg('E-posta veya şifre hatalı. Lütfen tekrar deneyin.');
          } else {
            setErrorMsg(error.message);
          }
          return;
        }
        onClose();
      } else {
        const redirectUrl = window.location.origin + window.location.pathname;
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: redirectUrl,
          },
        });
        if (error) {
          setErrorMsg(error.message);
          return;
        }
        if (data.session) {
          onClose();
        } else {
          setInfoMsg(
            'Hesabınız oluşturuldu! E-posta kutunuza gönderilen doğrulama bağlantısına tıkladıktan sonra giriş yapabilirsiniz.'
          );
        }
      }
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    setBusy(true);
    try {
      await supabase.auth.signOut();
      onClose();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Okur Profili ve Bulut Kaydı"
      onClick={onClose}
    >
      <div className="modal-card modal-card--auth" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Kapat">
          <X size={20} />
        </button>

        <p className="section-eyebrow">OKUR PROFİLİ &amp; BULUT EŞİTLEME</p>
        <h2>Okuma Kutusu Hesabı</h2>

        {/* Sync Status Banner */}
        <div className={`sync-banner ${user ? 'is-cloud' : 'is-local'}`}>
          {user ? <Cloud size={18} /> : <CloudOff size={18} />}
          <div>
            <strong>{user ? 'Bulutta kayıtlı' : 'Sadece bu cihazda (Yerel)'}</strong>
            <span>
              {user
                ? `${user.email} ile tüm cihazlarda otomatik eşitlenir.`
                : 'Giriş yaptığınızda bu cihazdaki notlarınız otomatik olarak buluta aktarılır.'}
            </span>
          </div>
        </div>

        {/* Optional Reader Name */}
        <form className="profile-form" onSubmit={handleSaveName}>
          <div className="form-field">
            <label htmlFor="reader-name">
              <User size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
              Okur Adı (İsteğe bağlı)
            </label>
            <div className="profile-form__row">
              <input
                id="reader-name"
                type="text"
                maxLength={40}
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="ör. Zeynep, Ali, Deniz... (boş bırakılabilir)"
              />
              <button type="submit" className="btn-save">
                {nameSaved ? 'Kaydedildi ✓' : 'Kaydet'}
              </button>
            </div>
          </div>
        </form>

        <hr className="modal-divider" />

        {user ? (
          <div className="auth-signed-in">
            <p className="modal-sub">
              Oturum açık: <strong>{user.email}</strong>. Yeni eklediğiniz tüm kitaplar, puanlar ve
              notlar Supabase bulut hesabınıza kaydedilir.
            </p>
            <button
              type="button"
              className="btn-danger-ghost"
              onClick={handleSignOut}
              disabled={busy}
            >
              <LogOut size={15} />
              <span>Çıkış Yap (Yerel Moda Dön)</span>
            </button>
          </div>
        ) : (
          <form className="detail-form" onSubmit={handleAuth}>
            <div className="status-segmented" style={{ gridTemplateColumns: '1fr 1fr' }}>
              <button
                type="button"
                className={mode === 'signin' ? 'is-active' : ''}
                onClick={() => {
                  setMode('signin');
                  setErrorMsg(null);
                  setInfoMsg(null);
                }}
              >
                Giriş Yap
              </button>
              <button
                type="button"
                className={mode === 'signup' ? 'is-active' : ''}
                onClick={() => {
                  setMode('signup');
                  setErrorMsg(null);
                  setInfoMsg(null);
                }}
              >
                Yeni Hesap Oluştur
              </button>
            </div>

            {errorMsg && <div className="auth-alert is-error">{errorMsg}</div>}
            {infoMsg && (
              <div className="auth-alert is-info">
                <MailCheck size={16} />
                <span>{infoMsg}</span>
              </div>
            )}

            <div className="form-field">
              <label htmlFor="auth-email">E-posta Adresi</label>
              <input
                id="auth-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ornek@eposta.com"
              />
            </div>

            <div className="form-field">
              <label htmlFor="auth-password">Şifre (en az 6 karakter)</label>
              <input
                id="auth-password"
                type="password"
                required
                minLength={6}
                autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-save" disabled={busy}>
                {busy
                  ? 'İşleniyor...'
                  : mode === 'signin'
                    ? 'Giriş Yap ve Bulutla Eşitle'
                    : 'Kayıt Ol'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

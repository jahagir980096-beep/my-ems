import React, { useState } from 'react';
import { Lock, User, Sparkles } from 'lucide-react';
import type { Language } from '@shared/types';
import { LanguageSwitcher } from './LanguageSwitcher';

interface Props {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: (k: string) => string;
  onLogin: (data: { user: any; activeInstitution: any }) => void;
}

export const LoginView: React.FC<Props> = ({ lang, onChangeLang, t, onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await window.myEms.auth.login({ username, password });
      if (!res.ok) {
        setError(res.error ?? 'Login failed.');
        return;
      }
      onLogin(res.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login error.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="liquid-shell relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-10">
      {/* Decorative liquid glass blobs */}
      <div className="pointer-events-none absolute -start-24 -top-24 h-72 w-72 rounded-full bg-pink-300/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -end-24 h-80 w-80 rounded-full bg-rose-300/35 blur-3xl" />

      <div className="relative z-10 mb-5">
        <LanguageSwitcher value={lang} onChange={onChangeLang} />
      </div>

      <div className="glass-strong relative z-10 w-full max-w-md rounded-3xl p-8">
        <div className="mb-6 flex flex-col items-center text-center">
          <img
            src="./my-ems-logo.png"
            alt="MY EMS"
            className="mb-4 h-24 w-24 rounded-full bg-white object-contain p-1 shadow-lg border-2 border-blue-200"
          />
          <div className="mb-2 inline-flex items-center gap-1 rounded-full bg-pink-100/90 px-3 py-0.5 text-[11px] font-semibold text-pink-700">
            <Sparkles className="h-3 w-3" />
            MY EMS • Offline First
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-pink-950">
            {t('loginTitle')}
          </h1>
          <p className="mt-1 text-sm text-pink-800/80">{t('loginSubtitle')}</p>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-rose-300 bg-rose-50/90 px-3.5 py-2.5 text-sm font-medium text-rose-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-pink-900">
              {t('username')}
            </label>
            <div className="relative">
              <User className="absolute start-3.5 top-3 h-4 w-4 text-pink-500" />
              <input
                required
                autoFocus
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="glass-input w-full rounded-xl py-2.5 pe-3.5 ps-10 text-sm font-medium"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-pink-900">
              {t('password')}
            </label>
            <div className="relative">
              <Lock className="absolute start-3.5 top-3 h-4 w-4 text-pink-500" />
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="glass-input w-full rounded-xl py-2.5 pe-3.5 ps-10 text-sm font-medium"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="pink-btn w-full rounded-xl py-3 text-sm font-bold disabled:opacity-60"
          >
            {submitting ? t('loading') : t('login')}
          </button>
        </form>

        <div className="mt-6 border-t border-pink-200/70 pt-4 text-center text-[11px] font-medium text-pink-800/75">
          जाहागिर (Jahagir) • +977 9800961009
        </div>
      </div>
    </div>
  );
};

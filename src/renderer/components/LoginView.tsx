import React, { useState } from 'react';
import { GraduationCap, Lock, User } from 'lucide-react';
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
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-100 px-4">
      <div className="mb-4">
        <LanguageSwitcher value={lang} onChange={onChangeLang} />
      </div>

      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-700 text-white shadow">
            <GraduationCap className="h-8 w-8" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">{t('loginTitle')}</h1>
          <p className="mt-1 text-sm text-slate-500">{t('loginSubtitle')}</p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              {t('username')}
            </label>
            <div className="relative">
              <User className="absolute start-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                required
                autoFocus
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-lg border border-slate-300 py-2 pe-3 ps-9 text-sm focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              {t('password')}
            </label>
            <div className="relative">
              <Lock className="absolute start-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-300 py-2 pe-3 ps-9 text-sm focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-emerald-700 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
          >
            {submitting ? t('loading') : t('login')}
          </button>
        </form>
      </div>
    </div>
  );
};

import React from 'react';
import { Globe } from 'lucide-react';
import type { Language } from '@shared/types';

interface Props {
  value: Language;
  onChange: (lang: Language) => void;
}

const LANGS: { code: Language; label: string }[] = [
  { code: 'ne', label: 'नेपाली' },
  { code: 'en', label: 'English' },
  { code: 'ur', label: 'اردو' },
];

export const LanguageSwitcher: React.FC<Props> = ({ value, onChange }) => {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-1 shadow-sm">
      <Globe className="h-4 w-4 text-slate-500" />
      {LANGS.map((lang) => (
        <button
          key={lang.code}
          type="button"
          onClick={() => onChange(lang.code)}
          className={`rounded-md px-2 py-0.5 text-xs font-medium transition ${
            value === lang.code
              ? 'bg-emerald-600 text-white'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
};

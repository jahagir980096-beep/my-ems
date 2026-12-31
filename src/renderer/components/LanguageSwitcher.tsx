import React from 'react';
import { Globe } from 'lucide-react';
import type { Language } from '@shared/types';

interface Props {
  value: Language;
  onChange: (lang: Language) => void;
}

const LANGS: { code: Language; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'ne', label: 'नेपाली' },
  { code: 'ur', label: 'اردو' },
];

export const LanguageSwitcher: React.FC<Props> = ({ value, onChange }) => {
  return (
    <div className="glass inline-flex items-center gap-1 rounded-full px-2.5 py-1">
      <Globe className="me-1 h-4 w-4 text-pink-600" />
      {LANGS.map((lang) => (
        <button
          key={lang.code}
          type="button"
          onClick={() => onChange(lang.code)}
          className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
            value === lang.code
              ? 'pink-btn'
              : 'text-pink-900 hover:bg-pink-100/80'
          }`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
};

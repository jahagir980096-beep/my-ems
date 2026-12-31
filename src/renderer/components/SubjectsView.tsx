import React, { useEffect, useState } from 'react';
import { BookOpen, Plus, Download } from 'lucide-react';
import type { SubjectTrack } from '@shared/types';

interface Props {
  t: (k: string) => string;
  institutionType: 'school' | 'madrasa' | 'combined';
}

export const SubjectsView: React.FC<Props> = ({ t, institutionType }) => {
  const [subjects, setSubjects] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: '',
    nameNe: '',
    nameUr: '',
    code: '',
    track: (institutionType === 'madrasa' ? 'madrasa' : 'school') as SubjectTrack,
    isOptional: false,
    fullMarks: 100,
    passMarks: 35,
    theoryMarks: 75,
    practicalMarks: 25,
  });

  const loadSubjects = async () => {
    const res = await window.myEms.subjects.list();
    if (res.ok) setSubjects(res.data ?? []);
  };

  useEffect(() => {
    void loadSubjects();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMsg(null);
    const res = await window.myEms.subjects.create(form);
    if (!res.ok) return setError(res.error ?? 'Error');
    setMsg(t('success'));
    setForm({ ...form, name: '', nameNe: '', nameUr: '', code: '' });
    void loadSubjects();
  };

  const handleLoadTemplates = async (track: 'school' | 'madrasa') => {
    setError(null);
    setMsg(null);
    const res = await window.myEms.subjects.loadTemplates(track);
    if (!res.ok) return setError(res.error ?? 'Error');
    setMsg(`Loaded ${res.data?.inserted ?? 0} subject templates.`);
    void loadSubjects();
  };

  return (
    <div className="space-y-6">
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
          {error}
        </div>
      )}
      {msg && (
        <div className="rounded-lg border border-pink-200 bg-pink-50/90 px-4 py-2 text-sm text-pink-700">
          {msg}
        </div>
      )}

      <div className="glass rounded-2xl p-5 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-pink-700" />
            <h3 className="text-base font-bold text-pink-950">{t('addSubject')}</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {(institutionType === 'school' || institutionType === 'combined') && (
              <button
                type="button"
                onClick={() => handleLoadTemplates('school')}
                className="inline-flex items-center gap-1 rounded-lg border border-pink-300/70 bg-white px-3 py-1.5 text-xs font-medium text-pink-900 hover:bg-pink-50/70"
              >
                <Download className="h-3.5 w-3.5" />
                {t('loadSchoolTemplates')}
              </button>
            )}
            {(institutionType === 'madrasa' || institutionType === 'combined') && (
              <button
                type="button"
                onClick={() => handleLoadTemplates('madrasa')}
                className="inline-flex items-center gap-1 rounded-lg border border-pink-300 bg-pink-50/90 px-3 py-1.5 text-xs font-medium text-pink-900 hover:bg-pink-100/90"
              >
                <Download className="h-3.5 w-3.5" />
                {t('loadMadrasaTemplates')}
              </button>
            )}
          </div>
        </div>

        <form onSubmit={handleCreate} className="grid grid-cols-1 gap-3 md:grid-cols-4">
          <input
            required
            placeholder="Subject Name (English)"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="rounded-lg border border-pink-300/70 px-3 py-2 text-sm"
          />
          <input
            placeholder={t('nepaliName')}
            value={form.nameNe}
            onChange={(e) => setForm({ ...form, nameNe: e.target.value })}
            className="rounded-lg border border-pink-300/70 px-3 py-2 text-sm"
          />
          <input
            placeholder={t('urduName')}
            value={form.nameUr}
            onChange={(e) => setForm({ ...form, nameUr: e.target.value })}
            className="rounded-lg border border-pink-300/70 px-3 py-2 text-sm"
          />
          <input
            required
            placeholder={t('subjectCode')}
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value })}
            className="rounded-lg border border-pink-300/70 px-3 py-2 text-sm uppercase"
          />
          <select
            value={form.track}
            onChange={(e) => setForm({ ...form, track: e.target.value as SubjectTrack })}
            className="rounded-lg border border-pink-300/70 px-3 py-2 text-sm"
          >
            <option value="school">{t('trackSchool')}</option>
            <option value="madrasa">{t('trackMadrasa')}</option>
            <option value="common">{t('trackCommon')}</option>
          </select>
          <input
            type="number"
            min={1}
            placeholder={t('fullMarks')}
            value={form.fullMarks}
            onChange={(e) => setForm({ ...form, fullMarks: Number(e.target.value) })}
            className="rounded-lg border border-pink-300/70 px-3 py-2 text-sm"
          />
          <input
            type="number"
            min={0}
            placeholder={t('passMarks')}
            value={form.passMarks}
            onChange={(e) => setForm({ ...form, passMarks: Number(e.target.value) })}
            className="rounded-lg border border-pink-300/70 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1 rounded-lg pink-btn px-4 py-2 text-sm font-medium text-white hover:pink-btn"
          >
            <Plus className="h-4 w-4" />
            {t('save')}
          </button>
        </form>
      </div>

      <div className="glass rounded-2xl p-5 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead className="border-b border-pink-200/70 text-xs text-pink-700/80">
              <tr>
                <th className="py-2 text-start">{t('subjectCode')}</th>
                <th className="py-2 text-start">Name</th>
                <th className="py-2 text-start">{t('nepaliName')}</th>
                <th className="py-2 text-start">{t('urduName')}</th>
                <th className="py-2 text-start">{t('track')}</th>
                <th className="py-2 text-start">{t('fullMarks')} / {t('passMarks')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-100/80">
              {!subjects.length ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-pink-500/80">
                    {t('noData')}
                  </td>
                </tr>
              ) : (
                subjects.map((s) => (
                  <tr key={s.id}>
                    <td className="py-2 font-mono text-xs font-semibold text-pink-900">{s.code}</td>
                    <td className="py-2 font-medium text-pink-950">{s.name}</td>
                    <td className="py-2 text-pink-800/85">{s.nameNe ?? '-'}</td>
                    <td className="py-2 text-pink-800/85" dir="rtl">
                      {s.nameUr ?? '-'}
                    </td>
                    <td className="py-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                          s.track === 'madrasa'
                            ? 'bg-pink-100/90 text-pink-900'
                            : s.track === 'school'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-pink-50/70 text-pink-900'
                        }`}
                      >
                        {s.track}
                      </span>
                    </td>
                    <td className="py-2 text-xs text-pink-800/85">
                      {s.fullMarks} / {s.passMarks}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { Calendar, Layers, Plus } from 'lucide-react';
import { adToBs, getTodayAd } from '@shared/date-utils';
import type { SubjectTrack } from '@shared/types';

interface Props {
  t: (k: string) => string;
  institutionType: 'school' | 'madrasa' | 'combined';
}

export const AcademicView: React.FC<Props> = ({ t, institutionType }) => {
  const [years, setYears] = useState<any[]>([]);
  const [classes, setClasses] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const today = getTodayAd();
  const [yearForm, setYearForm] = useState({
    name: '',
    startDateAd: today,
    endDateAd: `${Number(today.slice(0, 4)) + 1}${today.slice(4)}`,
    isCurrent: true,
  });

  const [classForm, setClassForm] = useState({
    name: '',
    nameNe: '',
    nameUr: '',
    track: (institutionType === 'madrasa' ? 'madrasa' : institutionType === 'school' ? 'school' : 'common') as SubjectTrack,
    displayOrder: 1,
    capacity: 40,
  });

  const [sectionForm, setSectionForm] = useState({
    classId: 0,
    name: '',
    roomNumber: '',
    capacity: 40,
  });

  const loadAll = async () => {
    const [yRes, cRes] = await Promise.all([
      window.myEms.academicYears.list(),
      window.myEms.classes.list(),
    ]);
    if (yRes.ok) setYears(yRes.data ?? []);
    if (cRes.ok) {
      const list = cRes.data ?? [];
      setClasses(list);
      if (list.length > 0 && sectionForm.classId === 0) {
        setSectionForm((prev) => ({ ...prev, classId: list[0].id }));
      }
    }
  };

  useEffect(() => {
    void loadAll();
  }, []);

  const handleCreateYear = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMsg(null);
    const res = await window.myEms.academicYears.create({
      ...yearForm,
      startDateBs: adToBs(yearForm.startDateAd),
      endDateBs: adToBs(yearForm.endDateAd),
    });
    if (!res.ok) return setError(res.error ?? 'Error');
    setMsg(t('success'));
    setYearForm({ ...yearForm, name: '' });
    void loadAll();
  };

  const handleCreateClass = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMsg(null);
    const currentYear = years.find((y) => y.isCurrent);
    const res = await window.myEms.classes.create({
      ...classForm,
      academicYearId: currentYear?.id ?? null,
    });
    if (!res.ok) return setError(res.error ?? 'Error');
    setMsg(t('success'));
    setClassForm({ ...classForm, name: '', nameNe: '', nameUr: '' });
    void loadAll();
  };

  const handleCreateSection = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMsg(null);
    const res = await window.myEms.sections.create(sectionForm);
    if (!res.ok) return setError(res.error ?? 'Error');
    setMsg(t('success'));
    setSectionForm({ ...sectionForm, name: '', roomNumber: '' });
    void loadAll();
  };

  return (
    <div className="space-y-6">
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
          {error}
        </div>
      )}
      {msg && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm text-emerald-700">
          {msg}
        </div>
      )}

      {/* Academic Years */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <Calendar className="h-5 w-5 text-emerald-700" />
          <h3 className="text-base font-bold text-slate-900">{t('academicYear')}</h3>
        </div>

        <form onSubmit={handleCreateYear} className="mb-4 grid grid-cols-1 gap-3 md:grid-cols-5">
          <input
            required
            placeholder="e.g. 2084/2085"
            value={yearForm.name}
            onChange={(e) => setYearForm({ ...yearForm, name: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            required
            type="date"
            value={yearForm.startDateAd}
            onChange={(e) => setYearForm({ ...yearForm, startDateAd: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            required
            type="date"
            value={yearForm.endDateAd}
            onChange={(e) => setYearForm({ ...yearForm, endDateAd: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <label className="flex items-center gap-2 text-xs text-slate-700">
            <input
              type="checkbox"
              checked={yearForm.isCurrent}
              onChange={(e) => setYearForm({ ...yearForm, isCurrent: e.target.checked })}
            />
            {t('setAsCurrent')}
          </label>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700"
          >
            <Plus className="h-4 w-4" />
            {t('addAcademicYear')}
          </button>
        </form>

        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead className="border-b border-slate-200 text-xs text-slate-500">
              <tr>
                <th className="py-2 text-start">{t('academicYear')}</th>
                <th className="py-2 text-start">{t('startDateAd')}</th>
                <th className="py-2 text-start">{t('endDateAd')}</th>
                <th className="py-2 text-start">BS</th>
                <th className="py-2 text-start">{t('status')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {years.map((y) => (
                <tr key={y.id}>
                  <td className="py-2 font-semibold text-slate-800">{y.name}</td>
                  <td className="py-2">{y.startDateAd}</td>
                  <td className="py-2">{y.endDateAd}</td>
                  <td className="py-2 text-xs text-slate-500">
                    {y.startDateBs} → {y.endDateBs}
                  </td>
                  <td className="py-2">
                    {y.isCurrent ? (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                        {t('active')}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-500">{y.status}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dynamic Classes & Sections */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Layers className="h-5 w-5 text-emerald-700" />
            <h3 className="text-base font-bold text-slate-900">{t('addClass')}</h3>
          </div>
          <form onSubmit={handleCreateClass} className="space-y-3">
            <input
              required
              placeholder={`${t('class')} (e.g. Grade 1 / Hifz 1)`}
              value={classForm.name}
              onChange={(e) => setClassForm({ ...classForm, name: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder={t('nepaliName')}
                value={classForm.nameNe}
                onChange={(e) => setClassForm({ ...classForm, nameNe: e.target.value })}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                placeholder={t('urduName')}
                value={classForm.nameUr}
                onChange={(e) => setClassForm({ ...classForm, nameUr: e.target.value })}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <select
                value={classForm.track}
                onChange={(e) =>
                  setClassForm({ ...classForm, track: e.target.value as SubjectTrack })
                }
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="common">{t('trackCommon')}</option>
                <option value="school">{t('trackSchool')}</option>
                <option value="madrasa">{t('trackMadrasa')}</option>
              </select>
              <input
                type="number"
                min={0}
                value={classForm.displayOrder}
                onChange={(e) =>
                  setClassForm({ ...classForm, displayOrder: Number(e.target.value) })
                }
                placeholder="Order"
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                type="number"
                min={1}
                value={classForm.capacity}
                onChange={(e) =>
                  setClassForm({ ...classForm, capacity: Number(e.target.value) })
                }
                placeholder={t('capacity')}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
            >
              <Plus className="h-4 w-4" />
              {t('addClass')}
            </button>
          </form>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Layers className="h-5 w-5 text-blue-700" />
            <h3 className="text-base font-bold text-slate-900">{t('addSection')}</h3>
          </div>
          <form onSubmit={handleCreateSection} className="space-y-3">
            <select
              required
              value={sectionForm.classId}
              onChange={(e) =>
                setSectionForm({ ...sectionForm, classId: Number(e.target.value) })
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value={0}>-- {t('class')} --</option>
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <div className="grid grid-cols-3 gap-3">
              <input
                required
                placeholder="Section (e.g. A)"
                value={sectionForm.name}
                onChange={(e) => setSectionForm({ ...sectionForm, name: e.target.value })}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                placeholder={t('roomNumber')}
                value={sectionForm.roomNumber}
                onChange={(e) =>
                  setSectionForm({ ...sectionForm, roomNumber: e.target.value })
                }
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                type="number"
                min={1}
                value={sectionForm.capacity}
                onChange={(e) =>
                  setSectionForm({ ...sectionForm, capacity: Number(e.target.value) })
                }
                placeholder={t('capacity')}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={!classes.length || !sectionForm.classId}
              className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
            >
              <Plus className="h-4 w-4" />
              {t('addSection')}
            </button>
          </form>
        </div>
      </div>

      {/* List of Classes and Sections */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-3 text-base font-bold text-slate-900">
          {t('class')} & {t('section')}
        </h3>
        {!classes.length ? (
          <p className="py-6 text-center text-sm text-slate-400">{t('noData')}</p>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {classes.map((cls) => (
              <div key={cls.id} className="rounded-lg border border-slate-200 p-4">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-slate-900">{cls.name}</div>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                    {cls.track}
                  </span>
                </div>
                {(cls.nameNe || cls.nameUr) && (
                  <p className="mt-0.5 text-xs text-slate-500">
                    {[cls.nameNe, cls.nameUr].filter(Boolean).join(' • ')}
                  </p>
                )}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {cls.sections?.length ? (
                    cls.sections.map((sec: any) => (
                      <span
                        key={sec.id}
                        className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 border border-emerald-200"
                      >
                        {sec.name}
                        {sec.roomNumber ? ` (${sec.roomNumber})` : ''}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-400">{t('noData')}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

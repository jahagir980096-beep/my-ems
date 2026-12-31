import React, { useState } from 'react';
import { Building2, GraduationCap, ShieldCheck, Calendar, CheckCircle2 } from 'lucide-react';
import { NEPAL_PROVINCES, type InstitutionType, type Language } from '@shared/types';
import { adToBs, getTodayAd } from '@shared/date-utils';
import { LanguageSwitcher } from './LanguageSwitcher';

interface Props {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: (k: string) => string;
  onComplete: (data: { user: any; institution: any }) => void;
}

export const SetupWizard: React.FC<Props> = ({ lang, onChangeLang, t, onComplete }) => {
  const today = getTodayAd();
  const nextYear = `${Number(today.slice(0, 4)) + 1}${today.slice(4)}`;

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [institution, setInstitution] = useState({
    name: '',
    type: 'combined' as InstitutionType,
    registrationNumber: '',
    panVatNumber: '',
    address: '',
    province: 'Bagmati Province',
    district: '',
    municipality: '',
    wardNumber: '',
    phone: '',
    email: '',
    website: '',
    principalName: '',
    defaultLanguage: lang,
  });

  const [academicYear, setAcademicYear] = useState({
    name: '2083/2084',
    startDateAd: today,
    endDateAd: nextYear,
    startDateBs: adToBs(today) ?? '',
    endDateBs: adToBs(nextYear) ?? '',
  });

  const [admin, setAdmin] = useState({
    fullName: '',
    username: 'admin',
    password: '',
    confirmPassword: '',
    email: '',
    phone: '',
  });

  const [seedSubjectTemplates, setSeedSubjectTemplates] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (admin.password !== admin.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await window.myEms.system.completeSetup({
        institution: { ...institution, defaultLanguage: lang },
        academicYear,
        admin: {
          fullName: admin.fullName,
          username: admin.username,
          password: admin.password,
          email: admin.email,
          phone: admin.phone,
        },
        seedSubjectTemplates,
      });

      if (!res.ok) {
        setError(res.error ?? 'Setup failed.');
        return;
      }
      onComplete(res.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unexpected setup error.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-700 text-white shadow">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">{t('wizardTitle')}</h1>
              <p className="text-sm text-slate-600">{t('wizardSubtitle')}</p>
            </div>
          </div>
          <LanguageSwitcher value={lang} onChange={onChangeLang} />
        </div>

        {/* Stepper */}
        <div className="mb-6 grid grid-cols-3 gap-3">
          {[
            { num: 1 as const, label: t('wizardStep1'), Icon: Building2 },
            { num: 2 as const, label: t('wizardStep2'), Icon: Calendar },
            { num: 3 as const, label: t('wizardStep3'), Icon: ShieldCheck },
          ].map(({ num, label, Icon }) => (
            <button
              key={num}
              type="button"
              onClick={() => setStep(num)}
              className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition ${
                step === num
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                  : step > num
                    ? 'border-emerald-200 bg-white text-emerald-700'
                    : 'border-slate-200 bg-white text-slate-500'
              }`}
            >
              {step > num ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              ) : (
                <Icon className="h-4 w-4" />
              )}
              <span className="truncate">{label}</span>
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          {error && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {step === 1 && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {t('institutionType')} *
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {(
                    [
                      { value: 'school', label: t('typeSchool') },
                      { value: 'madrasa', label: t('typeMadrasa') },
                      { value: 'combined', label: t('typeCombined') },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setInstitution({ ...institution, type: opt.value })}
                      className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition ${
                        institution.type === opt.value
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {t('institutionName')} *
                </label>
                <input
                  required
                  value={institution.name}
                  onChange={(e) => setInstitution({ ...institution, name: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {t('principalName')} *
                </label>
                <input
                  required
                  value={institution.principalName}
                  onChange={(e) => setInstitution({ ...institution, principalName: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {t('phone')} *
                </label>
                <input
                  required
                  value={institution.phone}
                  onChange={(e) => setInstitution({ ...institution, phone: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {t('province')} *
                </label>
                <select
                  value={institution.province}
                  onChange={(e) => setInstitution({ ...institution, province: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                >
                  {NEPAL_PROVINCES.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {t('district')} *
                </label>
                <input
                  required
                  value={institution.district}
                  onChange={(e) => setInstitution({ ...institution, district: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {t('municipality')}
                </label>
                <input
                  value={institution.municipality}
                  onChange={(e) => setInstitution({ ...institution, municipality: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {t('wardNumber')}
                </label>
                <input
                  value={institution.wardNumber}
                  onChange={(e) => setInstitution({ ...institution, wardNumber: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {t('address')} *
                </label>
                <input
                  required
                  value={institution.address}
                  onChange={(e) => setInstitution({ ...institution, address: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {t('registrationNumber')}
                </label>
                <input
                  value={institution.registrationNumber}
                  onChange={(e) =>
                    setInstitution({ ...institution, registrationNumber: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {t('panVatNumber')}
                </label>
                <input
                  value={institution.panVatNumber}
                  onChange={(e) => setInstitution({ ...institution, panVatNumber: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t('academicYear')} *
                  </label>
                  <input
                    required
                    value={academicYear.name}
                    onChange={(e) => setAcademicYear({ ...academicYear, name: e.target.value })}
                    placeholder="e.g. 2083/2084"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t('startDateAd')} *
                  </label>
                  <input
                    required
                    type="date"
                    value={academicYear.startDateAd}
                    onChange={(e) =>
                      setAcademicYear({
                        ...academicYear,
                        startDateAd: e.target.value,
                        startDateBs: adToBs(e.target.value) ?? '',
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t('endDateAd')} *
                  </label>
                  <input
                    required
                    type="date"
                    value={academicYear.endDateAd}
                    onChange={(e) =>
                      setAcademicYear({
                        ...academicYear,
                        endDateAd: e.target.value,
                        endDateBs: adToBs(e.target.value) ?? '',
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Start Date (BS)
                  </label>
                  <input
                    value={academicYear.startDateBs}
                    onChange={(e) =>
                      setAcademicYear({ ...academicYear, startDateBs: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    End Date (BS)
                  </label>
                  <input
                    value={academicYear.endDateBs}
                    onChange={(e) =>
                      setAcademicYear({ ...academicYear, endDateBs: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <label className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
                <input
                  type="checkbox"
                  checked={seedSubjectTemplates}
                  onChange={(e) => setSeedSubjectTemplates(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-emerald-400 text-emerald-600"
                />
                <span>{t('seedTemplatesLabel')}</span>
              </label>
            </div>
          )}

          {step === 3 && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {t('fullName')} *
                </label>
                <input
                  required
                  value={admin.fullName}
                  onChange={(e) => setAdmin({ ...admin, fullName: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {t('username')} *
                </label>
                <input
                  required
                  value={admin.username}
                  onChange={(e) => setAdmin({ ...admin, username: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {t('phone')}
                </label>
                <input
                  value={admin.phone}
                  onChange={(e) => setAdmin({ ...admin, phone: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {t('password')} *
                </label>
                <input
                  required
                  type="password"
                  minLength={6}
                  value={admin.password}
                  onChange={(e) => setAdmin({ ...admin, password: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {t('confirm')} {t('password')} *
                </label>
                <input
                  required
                  type="password"
                  minLength={6}
                  value={admin.confirmPassword}
                  onChange={(e) => setAdmin({ ...admin, confirmPassword: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>
          )}

          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
            <button
              type="button"
              disabled={step === 1}
              onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : s))}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 disabled:opacity-40"
            >
              ← Back
            </button>
            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep((s) => (s < 3 ? ((s + 1) as 1 | 2 | 3) : s))}
                className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                Next →
              </button>
            ) : (
              <button
                type="submit"
                disabled={submitting}
                className="rounded-lg bg-emerald-700 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
              >
                {submitting ? t('loading') : t('completeSetup')}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

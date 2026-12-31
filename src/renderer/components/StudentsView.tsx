import React, { useEffect, useState } from 'react';
import {
  UserPlus,
  Search,
  Eye,
  IdCard,
  ArrowLeft,
  Printer,
  History,
  Users,
} from 'lucide-react';
import { adToBs, getTodayAd } from '@shared/date-utils';
import type { Gender, GuardianRelation, StudentAdmissionStatus } from '@shared/types';

interface Props {
  t: (k: string) => string;
}

type ViewMode = 'list' | 'admit' | 'profile' | 'idcard';

export const StudentsView: React.FC<Props> = ({ t }) => {
  const [mode, setMode] = useState<ViewMode>('list');
  const [students, setStudents] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [classes, setClasses] = useState<any[]>([]);
  const [years, setYears] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [filterClassId, setFilterClassId] = useState<number | ''>('');
  const [error, setError] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const [selectedProfile, setSelectedProfile] = useState<any>(null);
  const [idCardData, setIdCardData] = useState<any>(null);

  const today = getTodayAd();
  const [form, setForm] = useState({
    admissionNumber: '',
    admissionDateAd: today,
    academicYearId: 0,
    classId: 0,
    sectionId: '' as string,
    rollNumber: '',
    firstName: '',
    lastName: '',
    nepaliName: '',
    urduName: '',
    dobAd: '2016-01-01',
    gender: 'male' as Gender,
    bloodGroup: '',
    religion: '',
    nationality: 'Nepali',
    previousSchool: '',
    previousClass: '',
    previousResult: '',
    address: '',
    phone: '',
    email: '',
    photoBase64: '' as string,
    photoFileName: '' as string,
    guardianRelation: 'father' as GuardianRelation,
    guardianName: '',
    guardianPhone: '',
    guardianOccupation: '',
    guardianEmergencyPhone: '',
  });

  const [statusUpdate, setStatusUpdate] = useState({
    admissionStatus: 'active' as StudentAdmissionStatus,
    classId: 0,
    remarks: '',
  });

  const loadMeta = async () => {
    const [cRes, yRes] = await Promise.all([
      window.myEms.classes.list(),
      window.myEms.academicYears.list(),
    ]);
    if (cRes.ok) {
      const list = cRes.data ?? [];
      setClasses(list);
      if (list.length > 0 && form.classId === 0) {
        setForm((p) => ({ ...p, classId: list[0].id }));
      }
    }
    if (yRes.ok) {
      const list = yRes.data ?? [];
      setYears(list);
      const cur = list.find((y: any) => y.isCurrent) ?? list[0];
      if (cur && form.academicYearId === 0) {
        setForm((p) => ({ ...p, academicYearId: cur.id }));
      }
    }
  };

  const loadStudents = async () => {
    const res = await window.myEms.students.list({
      search: search || undefined,
      classId: filterClassId || undefined,
      page: 1,
      pageSize: 50,
    });
    if (res.ok) {
      setStudents(res.data?.items ?? []);
      setTotal(res.data?.total ?? 0);
    } else {
      setError(res.error ?? 'Failed to load students');
    }
  };

  useEffect(() => {
    void loadMeta();
    void loadStudents();
  }, []);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        photoBase64: typeof reader.result === 'string' ? reader.result : '',
        photoFileName: file.name,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleAdmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMsg(null);

    const res = await window.myEms.students.create({
      admissionNumber: form.admissionNumber || undefined,
      admissionDateAd: form.admissionDateAd,
      admissionDateBs: adToBs(form.admissionDateAd),
      academicYearId: Number(form.academicYearId),
      classId: Number(form.classId),
      sectionId: form.sectionId ? Number(form.sectionId) : null,
      rollNumber: form.rollNumber ? Number(form.rollNumber) : null,
      firstName: form.firstName,
      lastName: form.lastName,
      nepaliName: form.nepaliName || undefined,
      urduName: form.urduName || undefined,
      dobAd: form.dobAd,
      dobBs: adToBs(form.dobAd),
      gender: form.gender,
      bloodGroup: form.bloodGroup || undefined,
      religion: form.religion || undefined,
      nationality: form.nationality,
      previousSchool: form.previousSchool || undefined,
      previousClass: form.previousClass || undefined,
      previousResult: form.previousResult || undefined,
      address: form.address,
      phone: form.phone || undefined,
      email: form.email || undefined,
      photoBase64: form.photoBase64 || null,
      photoFileName: form.photoFileName || null,
      guardians: [
        {
          relation: form.guardianRelation,
          fullName: form.guardianName,
          phone: form.guardianPhone,
          emergencyPhone: form.guardianEmergencyPhone || undefined,
          occupation: form.guardianOccupation || undefined,
          isPrimary: true,
        },
      ],
    });

    if (!res.ok) return setError(res.error ?? 'Failed to admit student.');
    setMsg(`${t('success')} — ${res.data.admissionNumber}`);
    setForm((prev) => ({
      ...prev,
      admissionNumber: '',
      firstName: '',
      lastName: '',
      nepaliName: '',
      urduName: '',
      rollNumber: '',
      phone: '',
      email: '',
      photoBase64: '',
      photoFileName: '',
      guardianName: '',
      guardianPhone: '',
      guardianOccupation: '',
      guardianEmergencyPhone: '',
    }));
    setMode('list');
    void loadStudents();
  };

  const openProfile = async (studentId: number) => {
    setError(null);
    const res = await window.myEms.students.profile(studentId);
    if (!res.ok) return setError(res.error ?? 'Failed to load profile.');
    setSelectedProfile(res.data);
    setStatusUpdate({
      admissionStatus: res.data.student.admissionStatus,
      classId: res.data.student.classId,
      remarks: '',
    });
    setMode('profile');
  };

  const openIdCard = async (studentId: number) => {
    setError(null);
    const res = await window.myEms.students.idCard(studentId);
    if (!res.ok) return setError(res.error ?? 'Failed to generate ID card.');
    setIdCardData(res.data);
    setMode('idcard');
  };

  const handleStatusUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProfile) return;
    setError(null);
    setMsg(null);
    const res = await window.myEms.students.update({
      id: selectedProfile.student.id,
      admissionStatus: statusUpdate.admissionStatus,
      classId: Number(statusUpdate.classId),
      remarks: statusUpdate.remarks || undefined,
    });
    if (!res.ok) return setError(res.error ?? 'Failed to update student.');
    setMsg(t('success'));
    void openProfile(selectedProfile.student.id);
    void loadStudents();
  };

  const selectedClassObj = classes.find((c) => c.id === Number(form.classId));

  if (mode === 'idcard' && idCardData) {
    const { student, institution, qrDataUrl } = idCardData;
    return (
      <div className="space-y-4">
        <div className="no-print flex items-center justify-between">
          <button
            type="button"
            onClick={() => setMode('list')}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700"
          >
            <ArrowLeft className="h-4 w-4" />
            {t('backToList')}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            <Printer className="h-4 w-4" />
            {t('printIdCard')}
          </button>
        </div>

        <div className="mx-auto w-[340px] overflow-hidden rounded-xl border-2 border-emerald-700 bg-white shadow-md">
          <div className="bg-emerald-700 px-4 py-3 text-center text-white">
            <div className="text-sm font-bold">{institution?.name}</div>
            <div className="text-[11px] opacity-90">
              {institution?.address}, {institution?.district}
            </div>
            <div className="mt-1 inline-block rounded bg-white/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide">
              STUDENT ID CARD
            </div>
          </div>

          <div className="p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-24 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-300 bg-slate-100 text-xs text-slate-400">
                {student.photoDataUrl ? (
                  <img
                    src={student.photoDataUrl}
                    alt={student.fullName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  'Photo'
                )}
              </div>
              <div className="min-w-0 space-y-1 text-xs">
                <div className="text-sm font-bold text-slate-900">{student.fullName}</div>
                {student.nepaliName && (
                  <div className="text-slate-600">{student.nepaliName}</div>
                )}
                <div>
                  <span className="text-slate-500">{t('admissionNumber')}: </span>
                  <span className="font-mono font-semibold">{student.admissionNumber}</span>
                </div>
                <div>
                  <span className="text-slate-500">{t('class')}: </span>
                  <span className="font-semibold">
                    {student.className}
                    {student.sectionName ? ` - ${student.sectionName}` : ''}
                  </span>
                </div>
                {student.rollNumber && (
                  <div>
                    <span className="text-slate-500">{t('rollNumber')}: </span>
                    <span className="font-semibold">{student.rollNumber}</span>
                  </div>
                )}
                <div>
                  <span className="text-slate-500">{t('phone')}: </span>
                  <span>{student.phone ?? '-'}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
              <div className="text-[10px] text-slate-500">
                <div>{t('academicYear')}: {student.academicYearName}</div>
                <div>DOB: {student.dobBs ?? student.dobAd}</div>
              </div>
              {qrDataUrl && <img src={qrDataUrl} alt="QR" className="h-14 w-14" />}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'profile' && selectedProfile) {
    const { student, guardians, history } = selectedProfile;
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setMode('list')}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700"
          >
            <ArrowLeft className="h-4 w-4" />
            {t('backToList')}
          </button>
          <button
            type="button"
            onClick={() => openIdCard(student.id)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-sm font-semibold text-white"
          >
            <IdCard className="h-4 w-4" />
            {t('idCard')}
          </button>
        </div>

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

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
            <div className="flex items-start gap-4">
              <div className="flex h-24 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-100 text-xs text-slate-400">
                {student.photoDataUrl ? (
                  <img
                    src={student.photoDataUrl}
                    alt={student.fullName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  'Photo'
                )}
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">{student.fullName}</h2>
                <p className="text-sm text-slate-500">
                  {[student.nepaliName, student.urduName].filter(Boolean).join(' • ')}
                </p>
                <div className="mt-2 flex flex-wrap gap-2 text-xs">
                  <span className="rounded bg-slate-100 px-2 py-0.5 font-mono font-semibold">
                    {student.admissionNumber}
                  </span>
                  <span className="rounded bg-emerald-100 px-2 py-0.5 font-semibold text-emerald-800">
                    {student.className}
                    {student.sectionName ? ` - ${student.sectionName}` : ''}
                  </span>
                  <span className="rounded bg-blue-100 px-2 py-0.5 font-semibold text-blue-800">
                    {student.admissionStatus}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-sm sm:grid-cols-3">
              <div><span className="block text-xs text-slate-500">{t('dobAd')}</span>{student.dobAd}</div>
              <div><span className="block text-xs text-slate-500">{t('dobBs')}</span>{student.dobBs ?? '-'}</div>
              <div><span className="block text-xs text-slate-500">{t('gender')}</span>{student.gender}</div>
              <div><span className="block text-xs text-slate-500">{t('bloodGroup')}</span>{student.bloodGroup ?? '-'}</div>
              <div><span className="block text-xs text-slate-500">{t('phone')}</span>{student.phone ?? '-'}</div>
              <div><span className="block text-xs text-slate-500">{t('address')}</span>{student.address}</div>
            </div>
          </div>

          <form
            onSubmit={handleStatusUpdate}
            className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h3 className="text-sm font-bold text-slate-900">{t('updateStatus')}</h3>
            <select
              value={statusUpdate.admissionStatus}
              onChange={(e) =>
                setStatusUpdate({
                  ...statusUpdate,
                  admissionStatus: e.target.value as StudentAdmissionStatus,
                })
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="active">active</option>
              <option value="transferred">transferred</option>
              <option value="withdrawn">withdrawn</option>
              <option value="dropout">dropout</option>
              <option value="graduated">graduated</option>
              <option value="archived">archived</option>
            </select>
            <select
              value={statusUpdate.classId}
              onChange={(e) =>
                setStatusUpdate({ ...statusUpdate, classId: Number(e.target.value) })
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <input
              placeholder="Remarks"
              value={statusUpdate.remarks}
              onChange={(e) => setStatusUpdate({ ...statusUpdate, remarks: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="w-full rounded-lg bg-emerald-600 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              {t('save')}
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
              <Users className="h-4 w-4 text-emerald-700" />
              <h3 className="text-sm font-bold text-slate-900">{t('guardianInfo')}</h3>
            </div>
            <div className="space-y-2 text-sm">
              {guardians.map((g: any) => (
                <div key={g.id} className="rounded-lg border border-slate-200 p-3">
                  <div className="flex justify-between font-semibold">
                    <span>{g.fullName}</span>
                    <span className="text-xs uppercase text-emerald-700">{g.relation}</span>
                  </div>
                  <div className="mt-1 text-xs text-slate-600">
                    {t('phone')}: {g.phone} {g.occupation ? `• ${g.occupation}` : ''}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
              <History className="h-4 w-4 text-blue-700" />
              <h3 className="text-sm font-bold text-slate-900">{t('enrollmentHistory')}</h3>
            </div>
            <div className="space-y-2 text-xs">
              {history.map((h: any) => (
                <div key={h.id} className="rounded-lg border border-slate-200 p-3">
                  <div className="flex justify-between font-semibold text-slate-800">
                    <span className="uppercase">{h.action}</span>
                    <span>{h.effectiveDate}</span>
                  </div>
                  <div className="mt-0.5 text-slate-600">
                    {h.academicYearName} • {h.className}
                    {h.sectionName ? ` - ${h.sectionName}` : ''}
                  </div>
                  {h.remarks && <div className="mt-0.5 text-slate-500">{h.remarks}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'admit') {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setMode('list')}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700"
        >
          <ArrowLeft className="h-4 w-4" />
          {t('backToList')}
        </button>

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleAdmit} className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900">{t('studentAdmission')}</h3>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                {t('admissionNumber')} ({t('autoGenerated')})
              </label>
              <input
                value={form.admissionNumber}
                onChange={(e) => setForm({ ...form, admissionNumber: e.target.value })}
                placeholder="Leave blank to auto-generate"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                {t('academicYear')} *
              </label>
              <select
                required
                value={form.academicYearId}
                onChange={(e) =>
                  setForm({ ...form, academicYearId: Number(e.target.value) })
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                {years.map((y) => (
                  <option key={y.id} value={y.id}>
                    {y.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                {t('admissionDateAd')} *
              </label>
              <input
                required
                type="date"
                value={form.admissionDateAd}
                onChange={(e) => setForm({ ...form, admissionDateAd: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                {t('class')} *
              </label>
              <select
                required
                value={form.classId}
                onChange={(e) =>
                  setForm({ ...form, classId: Number(e.target.value), sectionId: '' })
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value={0}>--</option>
                {classes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                {t('section')}
              </label>
              <select
                value={form.sectionId}
                onChange={(e) => setForm({ ...form, sectionId: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="">--</option>
                {(selectedClassObj?.sections ?? []).map((s: any) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                {t('rollNumber')}
              </label>
              <input
                type="number"
                min={1}
                value={form.rollNumber}
                onChange={(e) => setForm({ ...form, rollNumber: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                {t('firstName')} *
              </label>
              <input
                required
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                {t('lastName')} *
              </label>
              <input
                required
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                {t('nepaliName')}
              </label>
              <input
                value={form.nepaliName}
                onChange={(e) => setForm({ ...form, nepaliName: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                {t('urduName')}
              </label>
              <input
                dir="rtl"
                value={form.urduName}
                onChange={(e) => setForm({ ...form, urduName: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                {t('dobAd')} * ({adToBs(form.dobAd) ?? '-'} BS)
              </label>
              <input
                required
                type="date"
                value={form.dobAd}
                onChange={(e) => setForm({ ...form, dobAd: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                {t('gender')} *
              </label>
              <select
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value as Gender })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="male">{t('male')}</option>
                <option value="female">{t('female')}</option>
                <option value="other">{t('other')}</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                {t('address')} *
              </label>
              <input
                required
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                {t('phone')}
              </label>
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                {t('bloodGroup')}
              </label>
              <input
                placeholder="A+, O+, B+"
                value={form.bloodGroup}
                onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                {t('photoUpload')}
              </label>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handlePhotoChange}
                className="w-full text-xs text-slate-600"
              />
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <h4 className="mb-3 text-sm font-bold text-slate-800">{t('guardianInfo')} *</h4>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <select
                value={form.guardianRelation}
                onChange={(e) =>
                  setForm({ ...form, guardianRelation: e.target.value as GuardianRelation })
                }
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="father">{t('father')}</option>
                <option value="mother">{t('mother')}</option>
                <option value="guardian">{t('guardian')}</option>
              </select>
              <input
                required
                placeholder={`${t('fullName')} *`}
                value={form.guardianName}
                onChange={(e) => setForm({ ...form, guardianName: e.target.value })}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                required
                placeholder={`${t('phone')} *`}
                value={form.guardianPhone}
                onChange={(e) => setForm({ ...form, guardianPhone: e.target.value })}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                placeholder={t('emergencyPhone')}
                value={form.guardianEmergencyPhone}
                onChange={(e) =>
                  setForm({ ...form, guardianEmergencyPhone: e.target.value })
                }
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                placeholder={t('occupation')}
                value={form.guardianOccupation}
                onChange={(e) =>
                  setForm({ ...form, guardianOccupation: e.target.value })
                }
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => setMode('list')}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-700"
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              disabled={!classes.length || !years.length}
              className="rounded-lg bg-emerald-700 px-6 py-2 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
            >
              {t('save')}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-4">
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

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="absolute start-2.5 top-2.5 h-4 w-4 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && void loadStudents()}
              placeholder={`${t('search')}...`}
              className="rounded-lg border border-slate-300 py-1.5 pe-3 ps-8 text-sm"
            />
          </div>
          <select
            value={filterClassId}
            onChange={(e) => setFilterClassId(e.target.value ? Number(e.target.value) : '')}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
          >
            <option value="">{t('class')}: All</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => void loadStudents()}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            {t('filter')}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMode('admit')}
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
        >
          <UserPlus className="h-4 w-4" />
          {t('studentAdmission')}
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-3 text-xs text-slate-500">
          Total: <strong>{total}</strong>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead className="border-b border-slate-200 text-xs text-slate-500">
              <tr>
                <th className="py-2 text-start">{t('admissionNumber')}</th>
                <th className="py-2 text-start">{t('fullName')}</th>
                <th className="py-2 text-start">{t('class')}</th>
                <th className="py-2 text-start">{t('gender')}</th>
                <th className="py-2 text-start">{t('status')}</th>
                <th className="py-2 text-start">{t('actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {!students.length ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">
                    {t('noData')}
                  </td>
                </tr>
              ) : (
                students.map((s) => (
                  <tr key={s.id}>
                    <td className="py-2.5 font-mono text-xs font-semibold text-slate-700">
                      {s.admissionNumber}
                    </td>
                    <td className="py-2.5">
                      <div className="font-medium text-slate-900">{s.fullName}</div>
                      {s.nepaliName && <div className="text-xs text-slate-500">{s.nepaliName}</div>}
                    </td>
                    <td className="py-2.5 text-slate-700">
                      {s.className}
                      {s.sectionName ? ` - ${s.sectionName}` : ''}
                    </td>
                    <td className="py-2.5 text-xs text-slate-600">{s.gender}</td>
                    <td className="py-2.5">
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                        {s.admissionStatus}
                      </span>
                    </td>
                    <td className="py-2.5">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => void openProfile(s.id)}
                          className="inline-flex items-center gap-1 rounded border border-slate-300 px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          {t('studentProfile')}
                        </button>
                        <button
                          type="button"
                          onClick={() => void openIdCard(s.id)}
                          className="inline-flex items-center gap-1 rounded border border-emerald-300 bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-800 hover:bg-emerald-100"
                        >
                          <IdCard className="h-3.5 w-3.5" />
                          {t('idCard')}
                        </button>
                      </div>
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

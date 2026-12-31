import React, { useEffect, useState } from 'react';
import { Users, BookOpen, Layers, Shield, Database, UserCheck, UserPlus, Clock } from 'lucide-react';

interface Props {
  t: (k: string) => string;
  institution: any;
}

export const DashboardView: React.FC<Props> = ({ t, institution }) => {
  const [stats, setStats] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const loadStats = async () => {
    setLoading(true);
    setError(null);
    const res = await window.myEms.dashboard.stats();
    if (res.ok) setStats(res.data);
    else setError(res.error ?? 'Failed to load dashboard.');
    setLoading(false);
  };

  useEffect(() => {
    void loadStats();
  }, [institution?.id]);

  if (loading) {
    return <div className="py-12 text-center text-sm text-slate-500">{t('loading')}</div>;
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        {error}
      </div>
    );
  }

  const cards = [
    { label: t('totalStudents'), value: stats?.totalStudents ?? 0, Icon: Users, color: 'text-emerald-700 bg-emerald-50' },
    { label: t('activeStudents'), value: stats?.activeStudents ?? 0, Icon: UserCheck, color: 'text-blue-700 bg-blue-50' },
    { label: t('newAdmissionsToday'), value: stats?.newAdmissionsToday ?? 0, Icon: UserPlus, color: 'text-indigo-700 bg-indigo-50' },
    { label: `${t('maleStudents')} / ${t('femaleStudents')}`, value: `${stats?.maleStudents ?? 0} / ${stats?.femaleStudents ?? 0}`, Icon: Users, color: 'text-slate-700 bg-slate-100' },
    { label: t('totalClasses'), value: stats?.totalClasses ?? 0, Icon: Layers, color: 'text-amber-700 bg-amber-50' },
    { label: t('totalSections'), value: stats?.totalSections ?? 0, Icon: Layers, color: 'text-orange-700 bg-orange-50' },
    { label: t('totalSubjects'), value: stats?.totalSubjects ?? 0, Icon: BookOpen, color: 'text-teal-700 bg-teal-50' },
    { label: t('totalUsers'), value: stats?.totalUsers ?? 0, Icon: Shield, color: 'text-purple-700 bg-purple-50' },
  ];

  const typeLabel =
    stats?.institution?.type === 'madrasa'
      ? t('typeMadrasa')
      : stats?.institution?.type === 'school'
        ? t('typeSchool')
        : t('typeCombined');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
            {typeLabel}
          </span>
          <h2 className="mt-1 text-xl font-bold text-slate-900">
            {stats?.institution?.name}
          </h2>
          <p className="text-xs text-slate-500">
            {stats?.institution?.address}, {stats?.institution?.district}, {stats?.institution?.province}
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-xs">
          <div className="rounded-lg bg-slate-50 px-3 py-2 border border-slate-200">
            <div className="text-slate-500">{t('currentAcademicYear')}</div>
            <div className="font-semibold text-slate-900">
              {stats?.currentAcademicYear?.name ?? '-'}
            </div>
          </div>
          <div className="rounded-lg bg-slate-50 px-3 py-2 border border-slate-200">
            <div className="flex items-center gap-1 text-slate-500">
              <Database className="h-3.5 w-3.5" />
              <span>{t('lastBackup')}</span>
            </div>
            <div className="font-semibold text-slate-900">
              {stats?.lastBackup
                ? new Date(stats.lastBackup.createdAt).toLocaleString()
                : t('noBackupYet')}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ label, value, Icon, color }) => (
          <div
            key={label}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div>
              <p className="text-xs font-medium text-slate-500">{label}</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
            </div>
            <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${color}`}>
              <Icon className="h-5 w-5" />
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-3 flex items-center gap-2">
          <Clock className="h-4 w-4 text-slate-500" />
          <h3 className="text-sm font-bold text-slate-900">{t('recentActivities')}</h3>
        </div>
        {!stats?.recentActivities?.length ? (
          <p className="py-4 text-center text-sm text-slate-400">{t('noData')}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start text-sm">
              <thead className="border-b border-slate-200 text-xs text-slate-500">
                <tr>
                  <th className="py-2 text-start font-semibold">Action</th>
                  <th className="py-2 text-start font-semibold">Module</th>
                  <th className="py-2 text-start font-semibold">User</th>
                  <th className="py-2 text-start font-semibold">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {stats.recentActivities.map((act: any) => (
                  <tr key={act.id}>
                    <td className="py-2 font-medium text-slate-800">{act.action}</td>
                    <td className="py-2 text-slate-600">{act.module}</td>
                    <td className="py-2 text-slate-600">{act.username ?? '-'}</td>
                    <td className="py-2 text-xs text-slate-500">
                      {new Date(act.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

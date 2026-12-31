import React, { useEffect, useState } from 'react';
import { Shield, UserPlus } from 'lucide-react';
import type { Language, SystemRoleCode } from '@shared/types';

interface Props {
  t: (k: string) => string;
  lang: Language;
}

export const UsersRolesView: React.FC<Props> = ({ t, lang }) => {
  const [users, setUsers] = useState<any[]>([]);
  const [roles, setRoles] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const [form, setForm] = useState({
    fullName: '',
    username: '',
    password: '',
    roleCode: 'teacher' as SystemRoleCode,
    email: '',
    phone: '',
    language: lang,
  });

  const loadAll = async () => {
    const [uRes, rRes] = await Promise.all([
      window.myEms.users.list(),
      window.myEms.roles.list(),
    ]);
    if (uRes.ok) setUsers(uRes.data ?? []);
    if (rRes.ok) setRoles(rRes.data ?? []);
  };

  useEffect(() => {
    void loadAll();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMsg(null);
    const res = await window.myEms.users.create(form);
    if (!res.ok) return setError(res.error ?? 'Error');
    setMsg(t('success'));
    setForm({ ...form, fullName: '', username: '', password: '', email: '', phone: '' });
    void loadAll();
  };

  const roleLabel = (r: any) =>
    lang === 'ne' ? r.nameNe : lang === 'ur' ? r.nameUr : r.nameEn;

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
        <div className="mb-4 flex items-center gap-2">
          <UserPlus className="h-5 w-5 text-pink-700" />
          <h3 className="text-base font-bold text-pink-950">{t('addUser')}</h3>
        </div>
        <form onSubmit={handleCreate} className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <input
            required
            placeholder={t('fullName')}
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="rounded-lg border border-pink-300/70 px-3 py-2 text-sm"
          />
          <input
            required
            placeholder={t('username')}
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            className="rounded-lg border border-pink-300/70 px-3 py-2 text-sm"
          />
          <input
            required
            type="password"
            minLength={6}
            placeholder={t('password')}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="rounded-lg border border-pink-300/70 px-3 py-2 text-sm"
          />
          <select
            value={form.roleCode}
            onChange={(e) =>
              setForm({ ...form, roleCode: e.target.value as SystemRoleCode })
            }
            className="rounded-lg border border-pink-300/70 px-3 py-2 text-sm"
          >
            {roles.map((r) => (
              <option key={r.code} value={r.code}>
                {roleLabel(r)}
              </option>
            ))}
          </select>
          <input
            placeholder={t('phone')}
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="rounded-lg border border-pink-300/70 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded-lg pink-btn px-4 py-2 text-sm font-medium text-white hover:pink-btn"
          >
            {t('save')}
          </button>
        </form>
      </div>

      <div className="glass rounded-2xl p-5 shadow-sm">
        <div className="mb-3 flex items-center gap-2">
          <Shield className="h-5 w-5 text-pink-800/85" />
          <h3 className="text-base font-bold text-pink-950">{t('navUsers')}</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead className="border-b border-pink-200/70 text-xs text-pink-700/80">
              <tr>
                <th className="py-2 text-start">{t('fullName')}</th>
                <th className="py-2 text-start">{t('username')}</th>
                <th className="py-2 text-start">{t('role')}</th>
                <th className="py-2 text-start">{t('phone')}</th>
                <th className="py-2 text-start">{t('lastLogin')}</th>
                <th className="py-2 text-start">{t('status')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-100/80">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="py-2 font-medium text-pink-950">{u.fullName}</td>
                  <td className="py-2 font-mono text-xs">{u.username}</td>
                  <td className="py-2">
                    <span className="rounded-full bg-pink-50/70 px-2 py-0.5 text-xs font-medium text-pink-900">
                      {lang === 'ne' ? u.roleNameNe : lang === 'ur' ? u.roleNameUr : u.roleNameEn}
                    </span>
                  </td>
                  <td className="py-2 text-pink-800/85">{u.phone ?? '-'}</td>
                  <td className="py-2 text-xs text-pink-700/80">
                    {u.lastLoginAt ? new Date(u.lastLoginAt).toLocaleString() : '-'}
                  </td>
                  <td className="py-2">
                    <span className="rounded-full bg-pink-100/90 px-2 py-0.5 text-xs font-semibold text-pink-700">
                      {u.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { Database, ShieldCheck, RotateCcw, Plus } from 'lucide-react';

interface Props {
  t: (k: string) => string;
}

export const BackupsView: React.FC<Props> = ({ t }) => {
  const [backups, setBackups] = useState<any[]>([]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = async () => {
    const res = await window.myEms.backups.list();
    if (res.ok) setBackups(res.data ?? []);
    else setError(res.error ?? 'Failed to load backups.');
  };

  useEffect(() => {
    void load();
  }, []);

  const handleCreate = async () => {
    setBusy(true);
    setError(null);
    setMsg(null);
    const res = await window.myEms.backups.create({ backupType: 'manual', notes: notes || undefined });
    setBusy(false);
    if (!res.ok) return setError(res.error ?? 'Backup failed.');
    setMsg(`${t('success')} — ${res.data.filename}`);
    setNotes('');
    void load();
  };

  const handleVerify = async (id: number) => {
    setError(null);
    setMsg(null);
    const res = await window.myEms.backups.verify(id);
    if (!res.ok) return setError(res.error ?? 'Verify failed.');
    if (res.data?.valid) setMsg(`${t('verified')} ✓ SHA-256 OK`);
    else setError(res.data?.reason ?? 'Checksum mismatch!');
  };

  const handleRestore = async (id: number) => {
    if (!window.confirm(t('restoreConfirm'))) return;
    setBusy(true);
    setError(null);
    setMsg(null);
    const res = await window.myEms.backups.restore(id);
    setBusy(false);
    if (!res.ok) return setError(res.error ?? 'Restore failed.');
    setMsg(`${t('success')} — Restored ${res.data.filename}`);
    void load();
  };

  const formatBytes = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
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

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-3 flex items-center gap-2">
          <Database className="h-5 w-5 text-emerald-700" />
          <h3 className="text-base font-bold text-slate-900">{t('navBackups')}</h3>
        </div>
        <div className="flex flex-wrap gap-3">
          <input
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={t('backupNotes')}
            className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <button
            type="button"
            disabled={busy}
            onClick={() => void handleCreate()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
            {t('createBackup')}
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead className="border-b border-slate-200 text-xs text-slate-500">
              <tr>
                <th className="py-2 text-start">Filename</th>
                <th className="py-2 text-start">{t('backupType')}</th>
                <th className="py-2 text-start">{t('fileSize')}</th>
                <th className="py-2 text-start">Created</th>
                <th className="py-2 text-start">{t('actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {!backups.length ? (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-slate-400">
                    {t('noData')}
                  </td>
                </tr>
              ) : (
                backups.map((b) => (
                  <tr key={b.id}>
                    <td className="py-2 font-mono text-xs text-slate-800">{b.filename}</td>
                    <td className="py-2">
                      <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium">
                        {b.backupType}
                      </span>
                    </td>
                    <td className="py-2 text-xs text-slate-600">{formatBytes(b.sizeBytes)}</td>
                    <td className="py-2 text-xs text-slate-500">
                      {new Date(b.createdAt).toLocaleString()}
                    </td>
                    <td className="py-2">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => void handleVerify(b.id)}
                          className="inline-flex items-center gap-1 rounded border border-emerald-300 bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-800"
                        >
                          <ShieldCheck className="h-3.5 w-3.5" />
                          {t('verifyBackup')}
                        </button>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => void handleRestore(b.id)}
                          className="inline-flex items-center gap-1 rounded border border-amber-300 bg-amber-50 px-2 py-1 text-xs font-medium text-amber-800"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          {t('restoreBackup')}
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

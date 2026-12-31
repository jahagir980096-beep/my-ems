import React, { useEffect, useState } from 'react';
import { FileSearch, RefreshCw } from 'lucide-react';

interface Props {
  t: (k: string) => string;
}

export const AuditLogsView: React.FC<Props> = ({ t }) => {
  const [logs, setLogs] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setError(null);
    const res = await window.myEms.audit.list(150);
    if (res.ok) setLogs(res.data ?? []);
    else setError(res.error ?? 'Failed to load audit logs.');
  };

  useEffect(() => {
    void load();
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileSearch className="h-5 w-5 text-emerald-700" />
          <h3 className="text-base font-bold text-slate-900">{t('navAudit')}</h3>
        </div>
        <button
          type="button"
          onClick={() => void load()}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          {t('refresh')}
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-start text-xs">
            <thead className="border-b border-slate-200 text-slate-500">
              <tr>
                <th className="py-2 text-start">Time</th>
                <th className="py-2 text-start">User</th>
                <th className="py-2 text-start">Action</th>
                <th className="py-2 text-start">Module</th>
                <th className="py-2 text-start">Record</th>
                <th className="py-2 text-start">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {!logs.length ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-slate-400">
                    {t('noData')}
                  </td>
                </tr>
              ) : (
                logs.map((l) => (
                  <tr key={l.id}>
                    <td className="py-2 text-slate-500">
                      {new Date(l.createdAt).toLocaleString()}
                    </td>
                    <td className="py-2 font-medium text-slate-800">{l.username ?? '-'}</td>
                    <td className="py-2 font-mono font-semibold text-emerald-700">{l.action}</td>
                    <td className="py-2 text-slate-600">{l.module}</td>
                    <td className="py-2 text-slate-600">
                      {l.recordType ? `${l.recordType}#${l.recordId ?? ''}` : '-'}
                    </td>
                    <td className="max-w-xs truncate py-2 font-mono text-[11px] text-slate-500">
                      {l.newValue ?? '-'}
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

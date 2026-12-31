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
          <FileSearch className="h-5 w-5 text-pink-700" />
          <h3 className="text-base font-bold text-pink-950">{t('navAudit')}</h3>
        </div>
        <button
          type="button"
          onClick={() => void load()}
          className="inline-flex items-center gap-1 rounded-lg border border-pink-300/70 bg-white px-3 py-1.5 text-xs font-medium text-pink-900"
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

      <div className="glass rounded-2xl p-5 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-start text-xs">
            <thead className="border-b border-pink-200/70 text-pink-700/80">
              <tr>
                <th className="py-2 text-start">Time</th>
                <th className="py-2 text-start">User</th>
                <th className="py-2 text-start">Action</th>
                <th className="py-2 text-start">Module</th>
                <th className="py-2 text-start">Record</th>
                <th className="py-2 text-start">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-100/80">
              {!logs.length ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-pink-500/80">
                    {t('noData')}
                  </td>
                </tr>
              ) : (
                logs.map((l) => (
                  <tr key={l.id}>
                    <td className="py-2 text-pink-700/80">
                      {new Date(l.createdAt).toLocaleString()}
                    </td>
                    <td className="py-2 font-medium text-pink-950">{l.username ?? '-'}</td>
                    <td className="py-2 font-mono font-semibold text-pink-700">{l.action}</td>
                    <td className="py-2 text-pink-800/85">{l.module}</td>
                    <td className="py-2 text-pink-800/85">
                      {l.recordType ? `${l.recordType}#${l.recordId ?? ''}` : '-'}
                    </td>
                    <td className="max-w-xs truncate py-2 font-mono text-[11px] text-pink-700/80">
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

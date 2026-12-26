'use client';
import { useEffect, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { api, taka } from '@/lib/client';

export default function AdminTransactions() {
  const [list, setList] = useState();

  useEffect(() => {
    api('/api/admin/transactions').then(setList).catch(() => {});
  }, []);

  const total = (list || []).reduce((s, t) => s + Number(t.amount || 0), 0);

  return (
    <DashboardShell role="admin" title="Platform Transactions" subtitle="Payment Monitoring">
      <div className="bg-white border border-ink/15 p-4 max-w-xs">
        <p className="text-xs font-bold uppercase text-ink/60">Total Verified Revenue</p>
        <p className="font-head text-2xl font-extrabold mt-1">{taka(total)}</p>
      </div>

      <div className="bg-white border border-ink/15 overflow-x-auto">
        {!list ? <p className="p-5 text-ink/70">Loading transactions…</p> : !list.length ? (
          <p className="p-5 text-ink/60">No transactions recorded yet.</p>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="border-b border-ink/15 text-xs uppercase text-ink/60 bg-cream/60">
              <tr><th className="p-3">Customer</th><th className="p-3">Package</th><th className="p-3">Transaction ID</th><th className="p-3">Method</th><th className="p-3">Amount</th><th className="p-3">Status</th></tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {list.map(t => (
                <tr key={t._id}>
                  <td className="p-3 font-medium">{t.customerName}</td>
                  <td className="p-3">{t.packageName}</td>
                  <td className="p-3 font-mono text-xs">{t.transactionId}</td>
                  <td className="p-3">{t.method}</td>
                  <td className="p-3 font-bold">{taka(t.amount)}</td>
                  <td className="p-3 text-olive font-bold">{t.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </DashboardShell>
  );
}

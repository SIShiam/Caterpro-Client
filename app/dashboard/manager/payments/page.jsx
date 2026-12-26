'use client';
import { useEffect, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { api, taka } from '@/lib/client';

export default function ManagerPayments() {
  const [data, setData] = useState({ transactions: [], awaitingPayment: [] });

  useEffect(() => {
    api('/api/payments').then(setData).catch(() => {});
  }, []);

  const totalReceived = data.transactions.reduce((s, t) => s + Number(t.amount || 0), 0);

  return (
    <DashboardShell role="manager" title="Payments & Revenue" subtitle="Verified Stripe Transactions">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="bg-white border border-ink/15 p-4"><p className="text-xs uppercase font-bold text-ink/60">Total Revenue Received</p><p className="font-head text-2xl font-extrabold mt-1">{taka(totalReceived)}</p></div>
        <div className="bg-white border border-ink/15 p-4"><p className="text-xs uppercase font-bold text-ink/60">Successful Transactions</p><p className="font-head text-2xl font-extrabold mt-1">{data.transactions.length}</p></div>
        <div className="bg-white border border-ink/15 p-4"><p className="text-xs uppercase font-bold text-ink/60">Completed Awaiting Payment</p><p className="font-head text-2xl font-extrabold mt-1">{data.awaitingPayment.length}</p></div>
      </div>

      <div className="bg-white border border-ink/15 p-5">
        <h2 className="font-head text-lg font-bold uppercase mb-3">Completed Bookings Awaiting Payment</h2>
        {!data.awaitingPayment.length ? <p className="text-sm text-ink/60">None pending.</p> : (
          <div className="divide-y divide-ink/10 text-sm">
            {data.awaitingPayment.map(b => (
              <div key={b._id} className="py-2.5 flex justify-between gap-4">
                <span>{b.customerName} — {b.package.name} ({b.date})</span>
                <b className="text-flame">{taka(b.total)}</b>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white border border-ink/15 p-5 overflow-x-auto">
        <h2 className="font-head text-lg font-bold uppercase mb-3">Transactions</h2>
        {!data.transactions.length ? <p className="text-sm text-ink/60">No transactions yet.</p> : (
          <table className="w-full text-sm text-left">
            <thead className="border-b border-ink/15 text-xs uppercase text-ink/60">
              <tr><th className="py-2 pr-4">Customer</th><th className="py-2 pr-4">Package</th><th className="py-2 pr-4">Method</th><th className="py-2 pr-4">Amount</th><th className="py-2">Status</th></tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {data.transactions.map(t => (
                <tr key={t._id}><td className="py-2.5 pr-4">{t.customerName}</td><td className="py-2.5 pr-4">{t.packageName}</td><td className="py-2.5 pr-4">{t.method}</td><td className="py-2.5 pr-4 font-bold">{taka(t.amount)}</td><td className="py-2.5 text-olive font-bold">{t.status}</td></tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </DashboardShell>
  );
}

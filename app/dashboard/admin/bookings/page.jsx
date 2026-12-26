'use client';
import { useEffect, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { api, taka } from '@/lib/client';

export default function AdminBookings() {
  const [list, setList] = useState();
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');

  const load = () => api(`/api/admin/bookings?${new URLSearchParams({ q, status })}`).then(setList).catch(() => {});
  useEffect(load, [status]);

  return (
    <DashboardShell role="admin" title="All Platform Bookings" subtitle="Bookings Monitor">
      <form onSubmit={e => { e.preventDefault(); load(); }} className="flex flex-wrap gap-3">
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search customer name" className="sm:w-64" />
        <select value={status} onChange={e => setStatus(e.target.value)} className="sm:w-48">
          <option value="">All statuses</option>
          {['Pending', 'Confirmed', 'Preparation', 'In Progress', 'Completed', 'Cancelled', 'Rejected'].map(s => <option key={s}>{s}</option>)}
        </select>
        <button type="submit" className="btn btn-flame">Filter</button>
      </form>

      <div className="bg-white border border-ink/15 overflow-x-auto">
        {!list ? <p className="p-5 text-ink/70">Loading bookings…</p> : (
          <table className="w-full text-sm text-left">
            <thead className="border-b border-ink/15 text-xs uppercase text-ink/60 bg-cream/60">
              <tr><th className="p-3">Customer</th><th className="p-3">Package</th><th className="p-3">Date</th><th className="p-3">Total</th><th className="p-3">Status</th><th className="p-3">Payment</th></tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {list.map(b => (
                <tr key={b._id}>
                  <td className="p-3 font-medium">{b.customerName}</td>
                  <td className="p-3">{b.package.name}</td>
                  <td className="p-3">{b.date}</td>
                  <td className="p-3 font-bold">{taka(b.total)}</td>
                  <td className="p-3 text-xs font-bold uppercase text-olive">{b.status}</td>
                  <td className="p-3 text-xs uppercase">{b.status === 'Completed' && b.paymentStatus !== 'Paid' ? 'Awaiting Payment' : b.paymentStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </DashboardShell>
  );
}

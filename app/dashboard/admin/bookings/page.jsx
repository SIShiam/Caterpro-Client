'use client';
import { useEffect, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { useToast } from '@/components/ToastProvider';
import { api, taka } from '@/lib/client';

export default function AdminBookings() {
  const { toast } = useToast();
  const [list, setList] = useState();
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [busyId, setBusyId] = useState(null);

  const load = () => api(`/api/admin/bookings?${new URLSearchParams({ q, status })}`).then(setList).catch(() => {});
  useEffect(() => { load(); }, [status]);

  async function markDone(booking) {
    if (!confirm(`Mark ${booking.package.name} for ${booking.customerName} as completed? This makes payment available to the customer.`)) return;
    setBusyId(booking._id);
    try {
      await api(`/api/admin/bookings/${booking._id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: 'Completed' }),
      });
      toast('Booking marked completed. Customer payment is now available.');
      await load();
    } catch (e) {
      toast(e.message, 'error');
    } finally {
      setBusyId(null);
    }
  }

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
              <tr><th className="p-3">Customer</th><th className="p-3">Package</th><th className="p-3">Date</th><th className="p-3">Total</th><th className="p-3">Status</th><th className="p-3">Payment</th><th className="p-3">Manage</th></tr>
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
                  <td className="p-3">
                    {b.status === 'Completed' ? (
                      <span className="text-xs font-bold uppercase text-olive">Done</span>
                    ) : ['Cancelled', 'Rejected'].includes(b.status) ? (
                      <span className="text-xs text-ink/50">Closed</span>
                    ) : (
                      <button type="button" disabled={busyId === b._id} onClick={() => markDone(b)} className="btn btn-flame px-3 py-2 text-xs whitespace-nowrap">
                        {busyId === b._id ? 'Saving...' : 'Mark done'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </DashboardShell>
  );
}

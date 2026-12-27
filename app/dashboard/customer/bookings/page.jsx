'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { useToast } from '@/components/ToastProvider';
import { api, taka } from '@/lib/client';

export default function CustomerBookings() {
  const { toast } = useToast();
  const [list, setList] = useState();
  const [payments, setPayments] = useState([]);

  const load = () => {
    api('/api/bookings').then(setList).catch(e => toast(e.message, 'error'));
    api('/api/payments').then(d => setPayments(d.transactions || [])).catch(() => {});
  };

  useEffect(() => { load(); }, []);

  async function cancelBooking(id) {
    if (!confirm('Cancel this pending booking request?')) return;
    try {
      await api(`/api/bookings/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status: 'Cancelled' }) });
      toast('Booking cancelled.');
      load();
    } catch (e) {
      toast(e.message, 'error');
    }
  }

  return (
    <DashboardShell role="customer" title="My Bookings" subtitle="Orders & Payment History">
      {!list ? (
        <p className="text-ink/70">Loading bookings…</p>
      ) : !list.length ? (
        <div className="bg-white border border-ink/15 p-8 text-center">
          <p>You have not submitted any booking requests yet.</p>
          <Link href="/dashboard/customer/packages" className="btn btn-flame mt-4">Explore Packages</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {list.map(b => (
            <article key={b._id} className="bg-white border border-ink/15 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-head text-lg font-bold uppercase">{b.package.name}</h2>
                  <span className="text-xs font-bold uppercase px-2 py-0.5 bg-olive/10 text-olive">{b.status}</span>
                  <span className="text-xs font-bold uppercase px-2 py-0.5 bg-cream border border-ink/15">
                    Payment: {b.status === 'Completed' && b.paymentStatus !== 'Paid' ? 'Awaiting Payment' : b.paymentStatus}
                  </span>
                </div>
                <p className="text-sm text-ink/75">{b.date} · {b.location} · {b.guests} guests · <b>{taka(b.total)}</b></p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href={`/dashboard/customer/bookings/${b._id}`} className="btn btn-outline">
                  {b.status === 'Completed' && b.paymentStatus !== 'Paid' ? 'Pay Now / Details' : 'View Details'}
                </Link>
                {b.status === 'Pending' && (
                  <button type="button" onClick={() => cancelBooking(b._id)} className="btn btn-flame">Cancel</button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {payments.length > 0 && (
        <div className="bg-white border border-ink/15 p-5">
          <h2 className="font-head text-lg font-bold uppercase mb-3">Payment History</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="border-b border-ink/15 text-xs uppercase text-ink/60">
                <tr><th className="py-2 pr-4">Package</th><th className="py-2 pr-4">Transaction ID</th><th className="py-2 pr-4">Amount</th><th className="py-2">Status</th></tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {payments.map(p => (
                  <tr key={p._id}>
                    <td className="py-2.5 pr-4 font-medium">{p.packageName}</td>
                    <td className="py-2.5 pr-4 text-xs font-mono">{p.transactionId}</td>
                    <td className="py-2.5 pr-4 font-bold">{taka(p.amount)}</td>
                    <td className="py-2.5 text-olive font-bold">{p.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}

'use client';
import { useEffect, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { useToast } from '@/components/ToastProvider';
import { api, taka } from '@/lib/client';

export default function ManagerBookingRequests() {
  const { toast } = useToast();
  const [list, setList] = useState();

  const load = () => api('/api/bookings').then(d => setList(d.filter(b => b.status === 'Pending'))).catch(e => toast(e.message, 'error'));
  useEffect(() => { load(); }, []);

  async function decide(id, status) {
    if (status === 'Rejected' && !confirm('Reject this booking request?')) return;
    try {
      await api(`/api/bookings/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });
      toast(`Booking marked ${status}.`);
      load();
    } catch (e) {
      toast(e.message, 'error');
    }
  }

  return (
    <DashboardShell role="manager" title="Booking Requests" subtitle="Pending Customer Inquiries">
      {!list ? <p className="text-ink/70">Loading requests…</p> : !list.length ? (
        <div className="bg-white border border-ink/15 p-8 text-center text-ink/75">No pending booking requests right now.</div>
      ) : (
        <div className="space-y-4">
          {list.map(b => (
            <article key={b._id} className="bg-white border border-ink/15 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="font-head text-lg font-bold uppercase">{b.package.name}</h2>
                <p className="text-sm"><b>Customer:</b> {b.customerName} · <b>Event:</b> {b.eventType}</p>
                <p className="text-sm text-ink/75">{b.date} · {b.location} · {b.guests} guests · <b>{taka(b.total)}</b></p>
                {b.notes && <p className="text-xs text-ink/65">Notes: {b.notes}</p>}
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => decide(b._id, 'Confirmed')} className="btn btn-flame">Accept</button>
                <button type="button" onClick={() => decide(b._id, 'Rejected')} className="btn btn-outline">Reject</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}

'use client';
import { useEffect, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { useToast } from '@/components/ToastProvider';
import { api, taka } from '@/lib/client';

const NEXT = { Confirmed: 'Preparation', Preparation: 'In Progress', 'In Progress': 'Completed' };

export default function ManagerEvents() {
  const { toast } = useToast();
  const [list, setList] = useState();

  const load = () =>
    api('/api/bookings')
      .then(d => setList(d.filter(b => ['Confirmed', 'Preparation', 'In Progress', 'Completed'].includes(b.status))))
      .catch(e => toast(e.message, 'error'));

  useEffect(() => { load(); }, []);

  async function advance(id, status) {
    try {
      await api(`/api/bookings/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });
      toast(`Event updated to ${status}.`);
      load();
    } catch (e) {
      toast(e.message, 'error');
    }
  }

  return (
    <DashboardShell role="manager" title="Confirmed Events" subtitle="Event Progress Workflow">
      {!list ? <p className="text-ink/70">Loading events…</p> : !list.length ? (
        <div className="bg-white border border-ink/15 p-8 text-center text-ink/75">No confirmed events yet.</div>
      ) : (
        <div className="space-y-4">
          {list.map(b => (
            <article key={b._id} className="bg-white border border-ink/15 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-head text-lg font-bold uppercase">{b.package.name}</h2>
                  <span className="text-xs font-bold uppercase px-2 py-0.5 bg-olive/10 text-olive">{b.status}</span>
                </div>
                <p className="text-sm"><b>Customer:</b> {b.customerName} · {b.date} · {b.location}</p>
                <p className="text-sm text-ink/75">{b.guests} guests · {taka(b.total)} · Payment: {b.status === 'Completed' && b.paymentStatus !== 'Paid' ? 'Awaiting Payment' : b.paymentStatus}</p>
              </div>
              {NEXT[b.status] && (
                <button type="button" onClick={() => advance(b._id, NEXT[b.status])} className="btn btn-flame">
                  Mark {NEXT[b.status]}
                </button>
              )}
            </article>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}

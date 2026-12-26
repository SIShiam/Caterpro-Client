'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { api, authClient, taka } from '@/lib/client';

const ACTIONS = {
  manager: { Pending: ['Confirmed', 'Rejected'], Confirmed: ['Preparation'], Preparation: ['In Progress'], 'In Progress': ['Completed'] },
  customer: { Pending: ['Cancelled'] },
};

export default function Dashboard() {
  const router = useRouter();
  const { data, isPending } = authClient.useSession();
  const [list, setList] = useState();
  const [error, setError] = useState('');

  const load = () => api('/api/bookings').then(setList).catch(e => setError(e.message));

  useEffect(() => {
    if (isPending) return;
    data ? load() : router.replace('/login');
  }, [isPending, data?.user.id]);

  async function change(id, status) {
    if (['Rejected', 'Cancelled'].includes(status) && !confirm(`Mark this booking as ${status}?`)) return;
    try {
      await api(`/api/bookings/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });
      await load();
    } catch (e) {
      setError(e.message);
    }
  }

  if (!data) return <p className="wrap py-12 text-ink/75">Loading…</p>;

  return (
    <div className="wrap pt-8 sm:pt-12">
      <div className="border-b border-ink/15 pb-5 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-olive">{data.user.role} dashboard</p>
          <h1 className="font-head text-3xl sm:text-5xl font-extrabold uppercase mt-1">{data.user.name}’s Bookings</h1>
        </div>
        <Link href="/packages" className="btn btn-flame self-start sm:self-auto">
          Browse packages
        </Link>
      </div>

      {error && <p role="alert" className="text-chili mb-4 font-medium">{error}</p>}

      {!list ? (
        <p className="py-6 text-ink/75">Loading bookings…</p>
      ) : !list.length ? (
        <div className="bg-white border border-ink/15 p-8 text-center">
          <p className="text-lg font-medium">No bookings yet.</p>
          <Link href="/packages" className="btn btn-outline mt-4">Explore catering packages</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {list.map(b => (
            <article
              key={b._id}
              className="bg-white border border-ink/15 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-head text-xl font-bold uppercase">{b.package.name}</h2>
                  <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 bg-olive/10 text-olive">
                    {b.status}
                  </span>
                </div>
                <p className="text-sm text-ink/75">
                  {b.date} · {b.location} · {b.guests} guests · <b className="text-ink">{taka(b.total)}</b>
                </p>
                <p className="text-xs uppercase tracking-wider text-ink/60">Payment: {b.paymentStatus}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {ACTIONS[data.user.role]?.[b.status]?.map(s => (
                  <button
                    key={s}
                    className={`btn ${['Rejected', 'Cancelled'].includes(s) ? 'btn-outline' : 'btn-flame'}`}
                    onClick={() => change(b._id, s)}
                  >
                    {s === 'Cancelled' ? 'Cancel booking' : `Mark ${s}`}
                  </button>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

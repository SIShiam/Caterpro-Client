'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { api, taka } from '@/lib/client';

export default function CustomerOverview() {
  const [stats, setStats] = useState();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    api('/api/analytics/customer').then(setStats).catch(() => {});
    api('/api/bookings').then(list => setBookings(list.slice(0, 5))).catch(() => {});
  }, []);

  const cards = [
    ['Total Bookings', stats?.totalBookings ?? '—'],
    ['Pending Requests', stats?.pending ?? '—'],
    ['Confirmed Bookings', stats?.confirmed ?? '—'],
    ['Completed Events', stats?.completed ?? '—'],
    ['Total Amount Paid', stats ? taka(stats.totalPaid) : '—'],
  ];

  return (
    <DashboardShell role="customer" title="Customer Overview" subtitle="Your Catering Activity">
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-5">
        {cards.map(([label, val]) => (
          <div key={label} className="bg-white border border-ink/15 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-ink/60">{label}</p>
            <p className="font-head text-2xl font-extrabold mt-1">{val}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-ink/15 p-5">
        <div className="flex items-center justify-between pb-3 border-b border-ink/10 mb-4">
          <h2 className="font-head text-lg font-bold uppercase">Recent Bookings</h2>
          <Link href="/dashboard/customer/bookings" className="text-xs font-bold uppercase underline text-flame">View all →</Link>
        </div>
        {!bookings.length ? (
          <p className="text-sm text-ink/70">No bookings yet. <Link href="/dashboard/customer/packages" className="underline text-flame">Explore packages</Link>.</p>
        ) : (
          <div className="divide-y divide-ink/10">
            {bookings.map(b => (
              <div key={b._id} className="py-3 flex flex-wrap items-center justify-between gap-3 text-sm">
                <div>
                  <p className="font-bold">{b.package.name}</p>
                  <p className="text-xs text-ink/65">{b.date} · {b.guests} guests · {taka(b.total)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold uppercase px-2 py-0.5 bg-olive/10 text-olive">{b.status}</span>
                  <Link href={`/dashboard/customer/bookings/${b._id}`} className="text-xs font-bold underline">Details</Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardShell>
  );
}

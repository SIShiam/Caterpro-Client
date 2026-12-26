'use client';
import { taka } from '@/lib/client';

export function AnalyticsCharts({ statusDistribution = [], monthlyRevenue = [], popularPackages = [] }) {
  const maxStatus = Math.max(1, ...statusDistribution.map(s => s.count));
  const maxRev = Math.max(1, ...monthlyRevenue.map(m => m.revenue));

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="bg-white border border-ink/15 p-5">
        <h3 className="font-head text-base font-bold uppercase mb-4">Booking Status Distribution</h3>
        {!statusDistribution.length ? (
          <p className="text-sm text-ink/60">No booking data yet.</p>
        ) : (
          <div className="space-y-3">
            {statusDistribution.map(s => (
              <div key={s._id}>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>{s._id || 'Unknown'}</span>
                  <span>{s.count}</span>
                </div>
                <div className="h-2.5 bg-cream overflow-hidden">
                  <div className="h-full bg-olive" style={{ width: `${(s.count / maxStatus) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white border border-ink/15 p-5">
        <h3 className="font-head text-base font-bold uppercase mb-4">Monthly Revenue</h3>
        {!monthlyRevenue.length ? (
          <p className="text-sm text-ink/60">No completed payments yet.</p>
        ) : (
          <div className="space-y-3">
            {monthlyRevenue.map(m => (
              <div key={m._id}>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>{m._id}</span>
                  <span>{taka(m.revenue)}</span>
                </div>
                <div className="h-2.5 bg-cream overflow-hidden">
                  <div className="h-full bg-flame" style={{ width: `${(m.revenue / maxRev) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {popularPackages.length > 0 && (
        <div className="bg-white border border-ink/15 p-5 md:col-span-2">
          <h3 className="font-head text-base font-bold uppercase mb-4">Popular Catering Packages</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {popularPackages.map(p => (
              <div key={p._id} className="border border-ink/10 p-3 bg-cream/50">
                <p className="font-head font-bold text-sm uppercase">{p._id}</p>
                <p className="text-xs text-ink/70 mt-1">{p.bookings} bookings · {taka(p.revenue)}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

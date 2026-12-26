'use client';
import { useEffect, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { AnalyticsCharts } from '@/components/AnalyticsCharts';
import { api, taka } from '@/lib/client';

export default function ManagerOverview() {
  const [stats, setStats] = useState();

  useEffect(() => {
    api('/api/analytics/manager').then(setStats).catch(() => {});
  }, []);

  const cards = [
    ['Total Packages', stats?.totalPackages ?? '—'],
    ['Booking Requests', stats?.totalBookings ?? '—'],
    ['Confirmed Bookings', stats?.confirmed ?? '—'],
    ['Completed Events', stats?.completed ?? '—'],
    ['Awaiting Payment', stats?.awaitingPaymentCount ?? '—'],
    ['Revenue Received', stats ? taka(stats.totalRevenue) : '—'],
  ];

  return (
    <DashboardShell role="manager" title="Manager Overview" subtitle="Catering Business">
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-3">
        {cards.map(([label, val]) => (
          <div key={label} className="bg-white border border-ink/15 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-ink/60">{label}</p>
            <p className="font-head text-2xl font-extrabold mt-1">{val}</p>
          </div>
        ))}
      </div>

      {stats && (
        <AnalyticsCharts
          statusDistribution={stats.statusDistribution}
          monthlyRevenue={stats.monthlyRevenue}
          popularPackages={stats.popularPackages}
        />
      )}
    </DashboardShell>
  );
}

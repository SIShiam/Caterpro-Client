'use client';
import { useEffect, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { AnalyticsCharts } from '@/components/AnalyticsCharts';
import { api, taka } from '@/lib/client';

export default function AdminOverview() {
  const [stats, setStats] = useState();

  useEffect(() => {
    api('/api/analytics/admin').then(setStats).catch(() => {});
  }, []);

  const cards = [
    ['Customers', stats?.totalCustomers ?? '—'],
    ['Catering Managers', stats?.totalManagers ?? '—'],
    ['Packages', stats?.totalPackages ?? '—'],
    ['Total Bookings', stats?.totalBookings ?? '—'],
    ['Completed Events', stats?.completedEvents ?? '—'],
    ['Total Revenue', stats ? taka(stats.totalRevenue) : '—'],
  ];

  return (
    <DashboardShell role="admin" title="Admin Overview" subtitle="Platform Analytics">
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

'use client';
import Link from 'next/link';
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
  const actions = [
    ['Managers', 'Review partner accounts and access.', '/dashboard/admin/managers'],
    ['Customers & Roles', 'Search accounts and manage user roles.', '/dashboard/admin/customers'],
    ['Packages', 'Review listings and control visibility.', '/dashboard/admin/packages'],
    ['Categories', 'Add or remove catering categories.', '/dashboard/admin/categories'],
    ['Bookings', 'Monitor bookings across the platform.', '/dashboard/admin/bookings'],
    ['Transactions', 'Review payment records and status.', '/dashboard/admin/transactions'],
  ];

  return (
    <DashboardShell role="admin" title="Admin Control Center" subtitle="Platform Overview">
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-3">
        {cards.map(([label, val]) => (
          <div key={label} className="bg-white border border-ink/15 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-ink/60">{label}</p>
            <p className="font-head text-2xl font-extrabold mt-1">{val}</p>
          </div>
        ))}
      </div>

      <section className="space-y-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-flame">Administration</p>
          <h2 className="font-head text-xl sm:text-2xl font-extrabold uppercase mt-1">Manage the platform</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {actions.map(([title, description, href], index) => (
            <Link key={href} href={href} className="admin-action-card bg-white border border-ink/15 p-5 flex flex-col min-h-36">
              <span className="text-xs font-bold tracking-widest text-flame">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="font-head text-lg font-bold uppercase mt-2">{title}</h3>
              <p className="text-sm text-ink/70 mt-1">{description}</p>
              <span className="mt-auto pt-4 text-xs font-bold uppercase tracking-wider text-olive">Open section →</span>
            </Link>
          ))}
        </div>
      </section>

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

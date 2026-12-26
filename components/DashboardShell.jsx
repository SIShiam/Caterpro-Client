'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { authClient } from '@/lib/client';

const LINKS = {
  customer: [
    ['Overview', '/dashboard/customer'],
    ['Explore Packages', '/dashboard/customer/packages'],
    ['My Bookings', '/dashboard/customer/bookings'],
    ['Profile', '/dashboard/customer/profile'],
  ],
  manager: [
    ['Overview', '/dashboard/manager'],
    ['Manage Packages', '/dashboard/manager/packages'],
    ['Booking Requests', '/dashboard/manager/bookings'],
    ['Confirmed Events', '/dashboard/manager/events'],
    ['Payments & Revenue', '/dashboard/manager/payments'],
    ['Profile', '/dashboard/manager/profile'],
  ],
  admin: [
    ['Overview', '/dashboard/admin'],
    ['Manage Managers', '/dashboard/admin/managers'],
    ['Manage Customers', '/dashboard/admin/customers'],
    ['All Packages', '/dashboard/admin/packages'],
    ['Categories', '/dashboard/admin/categories'],
    ['All Bookings', '/dashboard/admin/bookings'],
    ['Transactions', '/dashboard/admin/transactions'],
  ],
};

export default function DashboardShell({ role, title, subtitle, children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data, isPending } = authClient.useSession();
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    if (isPending) return;
    if (!data) router.replace('/login');
    else if (role && data.user.role !== role) router.replace('/unauthorized');
  }, [isPending, data, role, router]);

  if (isPending || !data || (role && data.user.role !== role)) {
    return (
      <div className="wrap py-16">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-48 bg-ink/10" />
          <div className="h-32 bg-ink/5 border border-ink/10" />
        </div>
      </div>
    );
  }

  const navItems = LINKS[role || data.user.role] || LINKS.customer;

  return (
    <div className="wrap py-8 sm:py-10">
      <div className="grid gap-8 lg:grid-cols-[240px_1fr] items-start">
        <aside className="bg-white border border-ink/15 p-5 lg:sticky lg:top-24">
          <div className="flex items-center justify-between lg:block pb-4 border-b border-ink/10">
            <div className="flex items-center gap-3">
              {data.user.image ? (
                <img src={data.user.image} alt={data.user.name} className="w-10 h-10 rounded-full object-cover border border-ink/15" />
              ) : (
                <span className="w-10 h-10 rounded-full bg-olive text-white font-bold flex items-center justify-center">
                  {data.user.name?.[0]?.toUpperCase() || 'U'}
                </span>
              )}
              <div className="min-w-0">
                <p className="font-head font-bold text-sm truncate">{data.user.name}</p>
                <p className="text-[11px] font-bold uppercase tracking-wider text-flame">{data.user.role}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setNavOpen(v => !v)}
              className="lg:hidden btn btn-outline px-3 py-1.5 text-xs"
            >
              {navOpen ? 'Hide' : 'Menu'}
            </button>
          </div>

          <nav className={`${navOpen ? 'flex' : 'hidden'} lg:flex flex-col gap-1 pt-4`}>
            {navItems.map(([label, href]) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setNavOpen(false)}
                  className={`px-3 py-2 text-sm font-medium transition-colors ${
                    active ? 'bg-olive text-white font-semibold' : 'text-ink/80 hover:bg-cream'
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <section className="min-w-0 space-y-6">
          <div className="border-b border-ink/15 pb-4">
            {subtitle && <p className="text-xs font-bold uppercase tracking-widest text-olive">{subtitle}</p>}
            <h1 className="font-head text-2xl sm:text-4xl font-extrabold uppercase mt-1">{title}</h1>
          </div>
          {children}
        </section>
      </div>
    </div>
  );
}

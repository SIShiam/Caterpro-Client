'use client';
import { useEffect, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import MenuList from '@/app/menu';
import { api } from '@/lib/client';

export default function CustomerPackages() {
  const [items, setItems] = useState();

  useEffect(() => {
    api('/api/packages?limit=24').then(d => setItems(d.items)).catch(() => setItems([]));
  }, []);

  return (
    <DashboardShell role="customer" title="Explore Packages" subtitle="Browse & Book">
      <MenuList items={items} />
    </DashboardShell>
  );
}

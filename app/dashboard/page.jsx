'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { authClient } from '@/lib/client';

export default function DashboardRedirect() {
  const router = useRouter();
  const { data, isPending } = authClient.useSession();

  useEffect(() => {
    if (isPending) return;
    if (!data) router.replace('/login');
    else {
      const role = data.user.role || 'customer';
      router.replace(role === 'admin' ? '/dashboard/admin' : role === 'manager' ? '/dashboard/manager' : '/dashboard/customer');
    }
  }, [isPending, data, router]);

  return <div className="wrap py-16 text-ink/70">Redirecting to your dashboard…</div>;
}

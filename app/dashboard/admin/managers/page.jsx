'use client';
import { useEffect, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { useToast } from '@/components/ToastProvider';
import { api } from '@/lib/client';

export default function AdminManagers() {
  const { toast } = useToast();
  const [list, setList] = useState();

  const load = () => api('/api/admin/users?role=manager').then(setList).catch(e => toast(e.message, 'error'));
  useEffect(() => { load(); }, []);

  async function toggleActive(u) {
    const active = u.active === false;
    try {
      await api(`/api/admin/users/${u._id}`, { method: 'PATCH', body: JSON.stringify({ active }) });
      toast(active ? 'Manager activated.' : 'Manager deactivated.');
      load();
    } catch (e) {
      toast(e.message, 'error');
    }
  }

  return (
    <DashboardShell role="admin" title="Manage Catering Managers" subtitle="Partner Accounts">
      {!list ? <p className="text-ink/70">Loading managers…</p> : !list.length ? (
        <div className="bg-white border border-ink/15 p-8 text-center text-ink/75">No catering managers yet. Promote a customer from Manage Customers.</div>
      ) : (
        <div className="space-y-3">
          {list.map(u => (
            <article key={u._id} className="bg-white border border-ink/15 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-head text-lg font-bold uppercase">{u.businessName || u.name}</h2>
                <p className="text-sm text-ink/75">{u.email} · Status: <b>{u.active === false ? 'Deactivated' : 'Active'}</b></p>
              </div>
              <button type="button" onClick={() => toggleActive(u)} className={`btn ${u.active === false ? 'btn-flame' : 'btn-outline'}`}>
                {u.active === false ? 'Activate' : 'Deactivate'}
              </button>
            </article>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}

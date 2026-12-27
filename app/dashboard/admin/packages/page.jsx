'use client';
import { useEffect, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { useToast } from '@/components/ToastProvider';
import { api, taka } from '@/lib/client';

export default function AdminPackages() {
  const { toast } = useToast();
  const [list, setList] = useState();

  const load = () => api('/api/admin/packages').then(setList).catch(e => toast(e.message, 'error'));
  useEffect(() => { load(); }, []);

  async function toggleHidden(p) {
    try {
      await api(`/api/admin/packages/${p._id}`, { method: 'PATCH', body: JSON.stringify({ hidden: !p.hidden }) });
      toast(p.hidden ? 'Package is now visible.' : 'Package hidden.');
      load();
    } catch (e) {
      toast(e.message, 'error');
    }
  }

  async function remove(id) {
    if (!confirm('Remove this package from the platform?')) return;
    try {
      await api(`/api/admin/packages/${id}`, { method: 'DELETE' });
      toast('Package removed.');
      load();
    } catch (e) {
      toast(e.message, 'error');
    }
  }

  return (
    <DashboardShell role="admin" title="Manage All Packages" subtitle="Moderation & Visibility">
      {!list ? <p className="text-ink/70">Loading packages…</p> : (
        <div className="space-y-3">
          {list.map(p => (
            <article key={p._id} className="bg-white border border-ink/15 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase text-olive">{p.category} {p.hidden ? '· Hidden' : ''}</span>
                <h2 className="font-head text-lg font-bold uppercase">{p.name} — {taka(p.price)}/guest</h2>
                <p className="text-sm text-ink/75">Min {p.minGuests} guests · {p.menu?.length || 0} dishes</p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => toggleHidden(p)} className="btn btn-outline">{p.hidden ? 'Show' : 'Hide'}</button>
                <button type="button" onClick={() => remove(p._id)} className="btn btn-flame">Delete</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}

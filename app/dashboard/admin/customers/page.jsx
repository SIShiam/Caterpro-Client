'use client';
import { useEffect, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { useToast } from '@/components/ToastProvider';
import { api } from '@/lib/client';

export default function AdminCustomers() {
  const { toast } = useToast();
  const [q, setQ] = useState('');
  const [list, setList] = useState();

  const load = (search = q) => api(`/api/admin/users?${new URLSearchParams({ q: search })}`).then(setList).catch(e => toast(e.message, 'error'));
  useEffect(() => { load(''); }, []);

  async function setRole(id, role) {
    try {
      await api(`/api/admin/users/${id}`, { method: 'PATCH', body: JSON.stringify({ role }) });
      toast(`Role updated to ${role}.`);
      load();
    } catch (e) {
      toast(e.message, 'error');
    }
  }

  return (
    <DashboardShell role="admin" title="Manage Users & Roles" subtitle="Role Assignment">
      <form onSubmit={e => { e.preventDefault(); load(); }} className="flex gap-2 max-w-md">
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by name or email" />
        <button type="submit" className="btn btn-flame">Search</button>
      </form>

      <div className="bg-white border border-ink/15 overflow-x-auto">
        {!list ? <p className="p-5 text-ink/70">Loading users…</p> : (
          <table className="w-full text-sm text-left">
            <thead className="border-b border-ink/15 text-xs uppercase text-ink/60 bg-cream/60">
              <tr><th className="p-3">Name</th><th className="p-3">Email</th><th className="p-3">Role</th><th className="p-3">Change Role</th></tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {list.map(u => (
                <tr key={u._id}>
                  <td className="p-3 font-medium">{u.name}</td>
                  <td className="p-3 text-ink/75">{u.email}</td>
                  <td className="p-3 font-bold uppercase text-xs text-olive">{u.role || 'customer'}</td>
                  <td className="p-3">
                    <select value={u.role || 'customer'} onChange={e => setRole(u._id, e.target.value)} className="w-36 py-1 text-xs">
                      <option value="customer">customer</option>
                      <option value="manager">manager</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </DashboardShell>
  );
}

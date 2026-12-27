'use client';
import { useEffect, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { useToast } from '@/components/ToastProvider';
import { api } from '@/lib/client';

export default function AdminCategories() {
  const { toast } = useToast();
  const [list, setList] = useState();
  const [form, setForm] = useState({ name: '', description: '', image: '' });

  const load = () => api('/api/categories').then(setList).catch(e => toast(e.message, 'error'));
  useEffect(() => { load(); }, []);

  async function add(e) {
    e.preventDefault();
    try {
      await api('/api/admin/categories', { method: 'POST', body: JSON.stringify(form) });
      toast('Category created.');
      setForm({ name: '', description: '', image: '' });
      load();
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  async function remove(id) {
    if (!confirm('Delete this category?')) return;
    try {
      await api(`/api/admin/categories/${id}`, { method: 'DELETE' });
      toast('Category deleted.');
      load();
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  return (
    <DashboardShell role="admin" title="Manage Categories" subtitle="Catering Categories">
      <form onSubmit={add} className="bg-white border border-ink/15 p-5 grid gap-3 sm:grid-cols-4 items-end">
        <label className="block text-sm font-medium">Name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="mt-1" /></label>
        <label className="block text-sm font-medium sm:col-span-2">Description<input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="mt-1" /></label>
        <button type="submit" className="btn btn-flame">Add Category</button>
      </form>

      <div className="grid gap-4 sm:grid-cols-2">
        {!list ? <p className="text-ink/70">Loading categories…</p> : list.map(c => (
          <div key={c._id} className="bg-white border border-ink/15 p-5 flex items-start justify-between gap-4">
            <div>
              <h2 className="font-head text-lg font-bold uppercase">{c.name}</h2>
              <p className="text-sm text-ink/75 mt-1">{c.description}</p>
            </div>
            <button type="button" onClick={() => remove(c._id)} className="text-xs font-bold uppercase text-chili underline cursor-pointer">Delete</button>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}

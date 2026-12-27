'use client';
import { useEffect, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { useToast } from '@/components/ToastProvider';
import { api, taka } from '@/lib/client';
import { CATEGORY_OPTIONS } from '@/lib/categories';

const blankPkg = { name: '', category: 'Wedding', price: '', minGuests: '', image: '', description: '', additionalInfo: '', menu: [{ name: '', category: 'Main course', description: '', image: '' }] };

export default function ManagerPackages() {
  const { toast } = useToast();
  const [list, setList] = useState();
  const [form, setForm] = useState(blankPkg);
  const [editingId, setEditingId] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = () => api('/api/manager/packages').then(setList).catch(e => toast(e.message, 'error'));
  useEffect(() => { load(); }, []);

  function updateMenu(idx, key, val) {
    setForm(f => ({
      ...f,
      menu: f.menu.map((m, i) => (i === idx ? { ...m, [key]: val } : m)),
    }));
  }

  async function save(e) {
    e.preventDefault();
    setBusy(true);
    try {
      if (editingId) {
        await api(`/api/manager/packages/${editingId}`, { method: 'PATCH', body: JSON.stringify(form) });
        toast('Package updated.');
      } else {
        await api('/api/manager/packages', { method: 'POST', body: JSON.stringify(form) });
        toast('Package created.');
      }
      setForm(blankPkg);
      setEditingId(null);
      load();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setBusy(false);
    }
  }

  function startEdit(p) {
    setEditingId(p._id);
    setForm({
      name: p.name || '',
      category: p.category || 'Wedding',
      price: p.price || '',
      minGuests: p.minGuests || '',
      image: p.image || '',
      description: p.description || '',
      additionalInfo: p.additionalInfo || '',
      menu: p.menu?.length ? p.menu : [{ name: '', category: 'Main course', description: '', image: '' }],
    });
  }

  async function remove(id) {
    if (!confirm('Delete this package? Historical bookings will remain intact.')) return;
    try {
      await api(`/api/manager/packages/${id}`, { method: 'DELETE' });
      toast('Package deleted.');
      load();
    } catch (e) {
      toast(e.message, 'error');
    }
  }

  return (
    <DashboardShell role="manager" title="Manage Catering Packages" subtitle="Packages & Menus">
      <form onSubmit={save} className="bg-white border border-ink/15 border-t-4 border-t-flame p-6 space-y-4">
        <h2 className="font-head text-lg font-bold uppercase">{editingId ? 'Edit Package' : 'Create New Package'}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block text-sm font-medium">Package Name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="mt-1" /></label>
          <label className="block text-sm font-medium">Category
            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="mt-1">
              {CATEGORY_OPTIONS.map(c => <option key={c}>{c}</option>)}
            </select>
          </label>
          <label className="block text-sm font-medium">Price / Guest (BDT)<input type="number" min="1" required value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} className="mt-1" /></label>
          <label className="block text-sm font-medium">Min Guests<input type="number" min="1" required value={form.minGuests} onChange={e => setForm({ ...form, minGuests: e.target.value })} className="mt-1" /></label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium">Package Image URL<input type="url" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} className="mt-1" /></label>
          <label className="block text-sm font-medium">Additional Info<input value={form.additionalInfo} onChange={e => setForm({ ...form, additionalInfo: e.target.value })} className="mt-1" /></label>
        </div>

        <label className="block text-sm font-medium">Description<textarea rows={2} required value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="mt-1" /></label>

        <div className="border-t border-ink/10 pt-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-head text-sm font-bold uppercase">Included Menu Items</h3>
            <button type="button" onClick={() => setForm(f => ({ ...f, menu: [...f.menu, { name: '', category: 'Main course', description: '', image: '' }] }))} className="btn btn-outline px-3 py-1 text-xs">
              + Add Dish
            </button>
          </div>
          {form.menu.map((m, idx) => (
            <div key={idx} className="grid gap-2 sm:grid-cols-4 items-center bg-cream/60 p-3 border border-ink/10">
              <input placeholder="Dish name" value={m.name} onChange={e => updateMenu(idx, 'name', e.target.value)} />
              <select value={m.category} onChange={e => updateMenu(idx, 'category', e.target.value)}>
                {['Appetizer', 'Main course', 'Dessert', 'Beverage'].map(c => <option key={c}>{c}</option>)}
              </select>
              <input placeholder="Short description" value={m.description} onChange={e => updateMenu(idx, 'description', e.target.value)} />
              <div className="flex gap-2">
                <input placeholder="Image URL (optional)" value={m.image || ''} onChange={e => updateMenu(idx, 'image', e.target.value)} />
                {form.menu.length > 1 && (
                  <button type="button" onClick={() => setForm(f => ({ ...f, menu: f.menu.filter((_, i) => i !== idx) }))} className="px-2.5 text-chili font-bold cursor-pointer">×</button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <button type="submit" disabled={busy} className="btn btn-flame">{busy ? 'Saving…' : editingId ? 'Update Package' : 'Create Package'}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(blankPkg); }} className="btn btn-outline">Cancel Edit</button>}
        </div>
      </form>

      <div className="space-y-4">
        {!list ? <p className="text-ink/70">Loading packages…</p> : list.map(p => (
          <article key={p._id} className="bg-white border border-ink/15 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase text-olive">{p.category}</span>
              <h3 className="font-head text-lg font-bold uppercase">{p.name} — {taka(p.price)}/guest</h3>
              <p className="text-sm text-ink/75">Min {p.minGuests} guests · {p.menu?.length || 0} menu items</p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => startEdit(p)} className="btn btn-outline">Edit</button>
              <button type="button" onClick={() => remove(p._id)} className="btn btn-flame">Delete</button>
            </div>
          </article>
        ))}
      </div>
    </DashboardShell>
  );
}

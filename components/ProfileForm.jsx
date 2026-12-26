'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/client';
import { useToast } from './ToastProvider';

export default function ProfileForm({ isManager = false }) {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: '', image: '', phone: '', businessName: '', businessDescription: '', address: '', businessImage: '' });
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api('/api/profile')
      .then(u => setForm({
        name: u.name || '',
        image: u.image || '',
        phone: u.phone || '',
        businessName: u.businessName || '',
        businessDescription: u.businessDescription || '',
        address: u.address || '',
        businessImage: u.businessImage || '',
      }))
      .catch(e => toast(e.message, 'error'))
      .finally(() => setLoading(false));
  }, [toast]);

  async function save(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await api('/api/profile', { method: 'PATCH', body: JSON.stringify(form) });
      toast('Profile updated successfully.');
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <p className="text-ink/70">Loading profile…</p>;

  return (
    <form onSubmit={save} className="bg-white border border-ink/15 p-6 space-y-4 max-w-2xl">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Full name
          <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required className="mt-1" />
        </label>
        <label className="block text-sm font-medium">
          Phone number
          <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="mt-1" />
        </label>
      </div>
      <label className="block text-sm font-medium">
        Profile image URL
        <input type="url" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} className="mt-1" />
      </label>

      {isManager && (
        <>
          <div className="border-t border-ink/10 pt-4">
            <h2 className="font-head text-lg font-bold uppercase">Business Information</h2>
          </div>
          <label className="block text-sm font-medium">
            Business name
            <input value={form.businessName} onChange={e => setForm({ ...form, businessName: e.target.value })} className="mt-1" />
          </label>
          <label className="block text-sm font-medium">
            Business description
            <textarea rows={3} value={form.businessDescription} onChange={e => setForm({ ...form, businessDescription: e.target.value })} className="mt-1" />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium">
              Business address
              <input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} className="mt-1" />
            </label>
            <label className="block text-sm font-medium">
              Business image URL
              <input type="url" value={form.businessImage} onChange={e => setForm({ ...form, businessImage: e.target.value })} className="mt-1" />
            </label>
          </div>
        </>
      )}

      <button type="submit" disabled={busy} className="btn btn-flame">
        {busy ? 'Saving…' : 'Save Changes'}
      </button>
    </form>
  );
}

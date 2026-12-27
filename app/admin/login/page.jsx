'use client';
import Link from 'next/link';
import { useState } from 'react';
import { authClient } from '@/lib/client';

export default function AdminLogin() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    const form = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const result = await authClient.signIn.email({ email: form.email, password: form.password });
      if (result.error) throw new Error(result.error.message || 'Unable to sign in. Check your email and password.');

      let account = result.data?.user;
      if (!account?.role) {
        try {
          const current = await authClient.getSession();
          account = current.data?.user;
        } catch {
          account = null;
        }
      }

      if (account?.role !== 'admin') {
        await authClient.signOut().catch(() => {});
        throw new Error('This account does not have administrator access.');
      }

      location.assign('/dashboard/admin');
    } catch (err) {
      setError(err.message || 'Unable to sign in. Please try again.');
      setBusy(false);
    }
  }

  return (
    <div className="wrap py-12 sm:py-20">
      <form onSubmit={submit} className="fade-up motion-card mx-auto max-w-md bg-white border border-ink/15 border-t-4 border-t-flame p-6 sm:p-8 space-y-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-olive">CaterPro Administration</p>
          <h1 className="font-head text-3xl sm:text-4xl font-extrabold uppercase mt-1">Admin Sign In</h1>
          <p className="text-sm text-ink/70 mt-2">Use the email and password for an authorized administrator account.</p>
        </div>

        <label className="block text-sm font-medium">
          Admin email
          <input name="email" type="email" autoComplete="username" required className="mt-1" />
        </label>
        <label className="block text-sm font-medium">
          Password
          <input name="password" type="password" autoComplete="current-password" minLength={8} required className="mt-1" />
        </label>

        {error && <p role="alert" className="text-chili text-sm font-medium">{error}</p>}

        <button type="submit" className="btn btn-flame w-full py-3" disabled={busy}>
          {busy ? 'Signing in...' : 'Sign in to admin portal'}
        </button>
        <p className="text-center text-sm text-ink/70">
          <Link href="/login" className="underline underline-offset-4 hover:text-flame">Return to regular sign in</Link>
        </p>
      </form>
    </div>
  );
}

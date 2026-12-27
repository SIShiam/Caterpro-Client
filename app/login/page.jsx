'use client';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { authClient } from '@/lib/client';

function LoginForm() {
  const params = useSearchParams();
  const [isNew, setNew] = useState(params.get('mode') === 'register');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (params.get('mode') === 'register') setNew(true);
  }, [params]);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    const v = Object.fromEntries(new FormData(e.target));
    if (!v.image) delete v.image;
    try {
      const result = isNew ? await authClient.signUp.email(v) : await authClient.signIn.email(v);
      if (result.error) throw new Error(result.error.message || 'Unable to sign in. Please check your details.');
      location.assign('/dashboard');
    } catch (err) {
      setError(err.message || 'Unable to reach the sign-in service. Please try again.');
      setBusy(false);
    }
  }

  async function continueWithGoogle() {
    setBusy(true);
    setError('');
    try {
      const result = await authClient.signIn.social({ provider: 'google', callbackURL: '/dashboard' });
      if (result?.error) {
        const authError = result.error;
        const detail = authError.error?.message
          || authError.error?.code
          || authError.message
          || authError.statusText
          || (authError.status ? `HTTP ${authError.status}` : 'No response from the auth service');
        throw new Error(`Google sign-in failed: ${detail}`);
      }
    } catch (err) {
      const detail = err?.error?.message
        || err?.error?.code
        || err?.message
        || err?.statusText
        || 'No response from the auth service';
      setError(`Google sign-in failed: ${detail}`);
      setBusy(false);
    }
  }

  return (
    <div className="wrap py-10 sm:py-16">
      <form onSubmit={submit} className="fade-up motion-card mx-auto max-w-md bg-white border border-ink/15 border-t-4 border-t-flame p-6 sm:p-8 space-y-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-olive">CaterPro Account</p>
          <h1 className="font-head text-3xl font-extrabold uppercase mt-1">{isNew ? 'Create Account' : 'Log In'}</h1>
        </div>

        {isNew && (
          <>
            <label className="block text-sm font-medium">
              Full name
              <input name="name" required className="mt-1" />
            </label>
            <label className="block text-sm font-medium">
              Profile image URL <span className="text-ink/50 font-normal">(optional)</span>
              <input name="image" type="url" className="mt-1" />
            </label>
          </>
        )}

        <label className="block text-sm font-medium">
          Email
          <input name="email" type="email" required className="mt-1" />
        </label>
        <div className="text-sm font-medium">
          <label htmlFor="login-password" className="block">Password</label>
          <div className="mt-1 flex items-center border border-[#cbc6ba] bg-white focus-within:border-ink">
            <input
              id="login-password"
              name="password"
              type={showPass ? 'text' : 'password'}
              minLength={8}
              required
              className="flex-1 min-w-0 border-0! bg-transparent!"
            />
            <button
              type="button"
              onClick={() => setShowPass(v => !v)}
              aria-label={showPass ? 'Hide password' : 'Show password'}
              className="px-3 py-2 shrink-0 flex items-center justify-center text-ink/60 hover:text-ink cursor-pointer"
            >
              {showPass ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5" aria-hidden="true">
                  <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" strokeLinecap="round" />
                  <path d="M9.9 5.1A10.4 10.4 0 0 1 12 4.9c5.2 0 9.4 3.4 10.8 7.1a11.3 11.3 0 0 1-3.1 4.4M6.6 6.6A11.4 11.4 0 0 0 1.2 12c1.4 3.7 5.6 7.1 10.8 7.1 1.7 0 3.3-.4 4.7-1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5" aria-hidden="true">
                  <path d="M1.2 12C2.6 8.3 6.8 4.9 12 4.9s9.4 3.4 10.8 7.1c-1.4 3.7-5.6 7.1-10.8 7.1S2.6 15.7 1.2 12Z" strokeLinejoin="round" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {error && <p role="alert" className="text-chili text-sm font-medium">{error}</p>}

        <button className="btn btn-flame w-full py-3" disabled={busy}>
          {busy ? 'Please wait…' : isNew ? 'Create account' : 'Log in'}
        </button>

        <button
          type="button"
          className="btn btn-outline w-full py-3"
          onClick={continueWithGoogle}
          disabled={busy}
        >
          Continue with Google
        </button>

        <div className="pt-2 text-center">
          <button type="button" className="text-sm underline underline-offset-4 hover:text-flame cursor-pointer" onClick={() => setNew(!isNew)}>
            {isNew ? 'I already have an account' : 'Create a new account'}
          </button>
          {!isNew && <p className="text-xs text-ink/60 mt-3"><a href="/admin/login" className="underline underline-offset-4 hover:text-flame">Administrator sign in</a></p>}
        </div>
      </form>
    </div>
  );
}

export default function Login() {
  return (
    <Suspense fallback={<div className="wrap py-16 text-center text-ink/70">Loading…</div>}>
      <LoginForm />
    </Suspense>
  );
}

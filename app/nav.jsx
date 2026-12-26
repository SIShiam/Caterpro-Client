'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { authClient } from '@/lib/client';

function ClocheIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 4v2m-4 9a4 4 0 0 1 8 0H8Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M4 15a8 8 0 0 1 16 0H4Z" fill="#f2b749" />
      <path d="M3 17h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function BowlIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" aria-hidden="true">
      <path d="M3 10h14a7 7 0 0 1-14 0Z" fill="currentColor" />
      <path d="M7 6.5c0-1 .8-1.5.8-2.5M10 6.5c0-1 .8-1.5.8-2.5M13 6.5c0-1 .8-1.5.8-2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export default function Nav() {
  const { data } = authClient.useSession();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const linkClass = href =>
    `text-sm transition-colors ${pathname === href ? 'font-bold text-ink' : 'font-medium text-ink/75 hover:text-ink'}`;

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-ink/15">
      <nav className="wrap flex items-center justify-between h-16 sm:h-20">
        <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-1.5 font-head text-xl sm:text-2xl font-extrabold tracking-tight uppercase">
          <span>CATER</span>
          <ClocheIcon className="w-6 h-6 -mx-0.5 text-ink" />
          <span>PRO</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className={linkClass('/')}>Home</Link>
          <Link href="/about" className={linkClass('/about')}>About</Link>
          <Link href="/packages" className={linkClass('/packages')}>Catering Services</Link>
          {data && <Link href="/dashboard" className={linkClass('/dashboard')}>Dashboard</Link>}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {data ? (
            <button
              onClick={() => authClient.signOut({ fetchOptions: { onSuccess: () => location.assign('/') } })}
              className="btn-outline px-4 py-2 text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <BowlIcon />
              <span>Log out</span>
            </button>
          ) : (
            <Link href="/login" className="btn-outline px-5 py-2 text-sm font-semibold inline-flex items-center gap-2">
              <BowlIcon />
              <span>Login</span>
            </Link>
          )}
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(v => !v)}
          className="md:hidden p-2 border border-ink/25 text-ink"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-ink/15 bg-cream px-5 py-4 flex flex-col gap-3">
          <Link href="/" onClick={() => setOpen(false)} className={`${linkClass('/')} py-1`}>Home</Link>
          <Link href="/about" onClick={() => setOpen(false)} className={`${linkClass('/about')} py-1`}>About</Link>
          <Link href="/packages" onClick={() => setOpen(false)} className={`${linkClass('/packages')} py-1`}>Catering Services</Link>
          {data && <Link href="/dashboard" onClick={() => setOpen(false)} className={`${linkClass('/dashboard')} py-1`}>Dashboard</Link>}
          <div className="pt-2 border-t border-ink/10">
            {data ? (
              <button
                onClick={() => {
                  setOpen(false);
                  authClient.signOut({ fetchOptions: { onSuccess: () => location.assign('/') } });
                }}
                className="btn-outline w-full py-2.5 text-sm font-semibold inline-flex items-center justify-center gap-2"
              >
                <BowlIcon />
                <span>Log out</span>
              </button>
            ) : (
              <Link href="/login" onClick={() => setOpen(false)} className="btn-outline w-full py-2.5 text-sm font-semibold inline-flex items-center justify-center gap-2">
                <BowlIcon />
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

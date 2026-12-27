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
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  async function logOut() {
    setLoggingOut(true);
    try {
      const result = await authClient.signOut();
      if (result.error) throw new Error(result.error.message || 'Sign out failed.');
      location.assign('/');
    } catch {
      setLoggingOut(false);
      window.alert('Could not sign out right now. Please check your connection and try again.');
    }
  }

  const linkClass = href =>
    `nav-link text-sm transition-colors ${pathname === href ? 'is-current font-bold text-ink' : 'font-medium text-ink/75 hover:text-ink'}`;

  const role = data?.user?.role || 'customer';
  const dashHref = role === 'admin' ? '/dashboard/admin' : role === 'manager' ? '/dashboard/manager' : '/dashboard/customer';

  return (
    <header className="site-header sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-ink/15">
      <nav className="wrap flex items-center justify-between h-16 sm:h-20">
        <Link href="/#home" aria-label="CaterPro home" onClick={() => { setOpen(false); setMenuOpen(false); }} className="brand-link flex items-center gap-1.5 font-head text-xl sm:text-2xl font-extrabold tracking-tight uppercase">
          <span>CATER</span>
          <ClocheIcon className="brand-cloche w-6 h-6 -mx-0.5 text-ink" />
          <span>PRO</span>
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          <Link href="/" aria-current={pathname === '/' ? 'page' : undefined} className={linkClass('/')}>Home</Link>
          <Link href="/packages" aria-current={pathname.startsWith('/packages') ? 'page' : undefined} className={linkClass('/packages')}>Catering Services</Link>
          <Link href="/about" aria-current={pathname === '/about' ? 'page' : undefined} className={linkClass('/about')}>About Us</Link>
          <Link href="/contact" aria-current={pathname === '/contact' ? 'page' : undefined} className={linkClass('/contact')}>Contact</Link>
          {data && <Link href={dashHref} className={linkClass(dashHref)}>Dashboard</Link>}
        </div>

        <div className="hidden lg:flex items-center gap-2.5 relative">
          {data ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen(v => !v)}
                className="flex items-center gap-2.5 border border-ink/20 px-3 py-1.5 bg-white hover:border-ink cursor-pointer"
              >
                {data.user.image ? (
                  <img src={data.user.image} alt={data.user.name} className="w-7 h-7 rounded-full object-cover" />
                ) : (
                  <span className="w-7 h-7 rounded-full bg-olive text-white text-xs font-bold flex items-center justify-center">
                    {data.user.name?.[0]?.toUpperCase() || 'U'}
                  </span>
                )}
                <span className="text-sm font-semibold max-w-[120px] truncate">{data.user.name}</span>
              </button>
              {menuOpen && (
                <div className="absolute right-0 mt-1 w-48 bg-white border border-ink/20 shadow-lg py-1 z-50">
                  <Link href={dashHref} onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm hover:bg-cream">
                    Dashboard
                  </Link>
                  <Link href={`${dashHref}/profile`} onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm hover:bg-cream">
                    Profile
                  </Link>
                  <button
                    type="button"
                    onClick={() => { setMenuOpen(false); logOut(); }}
                    disabled={loggingOut}
                    className="w-full text-left px-4 py-2 text-sm text-chili hover:bg-cream cursor-pointer border-t border-ink/10"
                  >
                    {loggingOut ? 'Signing out…' : 'Log out'}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/login" className="btn-outline px-4 py-2 text-sm font-semibold inline-flex items-center gap-2">
                <BowlIcon />
                <span>Login</span>
              </Link>
              <Link href="/login?mode=register" className="btn btn-flame px-4 py-2 text-sm font-semibold">
                Register
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(v => !v)}
          className="lg:hidden p-2 border border-ink/25 text-ink"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="mobile-nav-panel lg:hidden border-t border-ink/15 bg-cream px-5 py-4 flex flex-col gap-3">
          <Link href="/" onClick={() => setOpen(false)} className={`${linkClass('/')} py-1`}>Home</Link>
          <Link href="/packages" onClick={() => setOpen(false)} className={`${linkClass('/packages')} py-1`}>Catering Services</Link>
          <Link href="/about" onClick={() => setOpen(false)} className={`${linkClass('/about')} py-1`}>About Us</Link>
          <Link href="/contact" onClick={() => setOpen(false)} className={`${linkClass('/contact')} py-1`}>Contact</Link>
          {data && <Link href={dashHref} onClick={() => setOpen(false)} className={`${linkClass(dashHref)} py-1`}>Dashboard</Link>}
          <div className="pt-2 border-t border-ink/10 flex flex-col gap-2">
            {data ? (
              <button
                onClick={() => { setOpen(false); logOut(); }}
                disabled={loggingOut}
                className="btn-outline w-full py-2.5 text-sm font-semibold inline-flex items-center justify-center gap-2"
              >
                <BowlIcon />
                <span>{loggingOut ? 'Signing out…' : 'Log out'}</span>
              </button>
            ) : (
              <>
                <Link href="/login" onClick={() => setOpen(false)} className="btn-outline w-full py-2.5 text-sm font-semibold inline-flex items-center justify-center gap-2">
                  <BowlIcon />
                  <span>Login</span>
                </Link>
                <Link href="/login?mode=register" onClick={() => setOpen(false)} className="btn btn-flame w-full py-2.5 text-sm font-semibold text-center">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useToast } from './ToastProvider';

export default function Footer() {
  const { toast } = useToast();
  const [email, setEmail] = useState('');

  function subscribe(e) {
    e.preventDefault();
    if (!email.trim()) return;
    toast('Subscribed to CaterPro seasonal menus & offers!');
    setEmail('');
  }

  return (
    <footer className="bg-olive text-white mt-20">
      <div className="wrap py-12 grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-head text-xl font-extrabold tracking-tight uppercase">CaterPro</p>
          <p className="text-sm text-white/80 mt-2 leading-relaxed">
            Curated catering for weddings, offices, birthdays, and family gatherings across Bangladesh.
          </p>
          <div className="flex items-center gap-4 mt-4">
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X (formerly Twitter)" className="text-white/80 hover:text-white">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="social-link text-white/80 hover:text-white">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                <path d="M13.6 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.6 1.6-1.6H17V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.5v3.2h2.8V21h3.3Z" />
                <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="social-link text-white/80 hover:text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.7" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-gold mb-3">Quick Links</p>
          <ul className="space-y-2 text-sm text-white/85">
            <li><Link href="/" className="hover:underline">Home</Link></li>
            <li><Link href="/packages" className="hover:underline">Catering Services</Link></li>
            <li><Link href="/about" className="hover:underline">About Us</Link></li>
            <li><Link href="/contact" className="hover:underline">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-gold mb-3">Contact</p>
          <ul className="space-y-2 text-sm text-white/85">
            <li>support@caterpro.bd</li>
            <li>+880 1700-000000</li>
            <li>Banani, Road 11, Dhaka 1213</li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-gold mb-3">Newsletter</p>
          <p className="text-xs text-white/80 mb-3">Get seasonal menu launches and event planning tips.</p>
          <form onSubmit={subscribe} className="flex">
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Your email"
              aria-label="Newsletter email"
              className="flex-1 text-ink text-sm border-0! py-2 px-3"
            />
            <button type="submit" className="btn btn-flame px-4 py-2 text-xs">Join</button>
          </form>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="wrap py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/75">
          <p>© 2026 CaterPro. All rights reserved.</p>
          <p>Pay-after-completion catering platform</p>
        </div>
      </div>
    </footer>
  );
}

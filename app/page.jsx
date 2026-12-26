'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from '@/lib/client';
import MenuList from './menu';

function QualityBadge() {
  return (
    <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 select-none" aria-hidden="true">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <circle cx="50" cy="50" r="46" fill="#f04e23" />
        <defs>
          <path id="badgeCircle" d="M 50, 50 m -32, 0 a 32,32 0 1,1 64,0 a 32,32 0 1,1 -64,0" />
        </defs>
        <text fill="#ffffff" fontSize="9.5" fontWeight="700" letterSpacing="2.4">
          <textPath href="#badgeCircle">HIGH QUALITY • CATERPRO • </textPath>
        </text>
        <path d="M36 53h28a14 14 0 0 1-28 0Z" fill="#ffffff" />
        <path d="M44 46c0-2 1.5-2.5 1.5-4.5M50 46c0-2 1.5-2.5 1.5-4.5M56 46c0-2 1.5-2.5 1.5-4.5" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

const STEPS = [
  ['01', 'Pick a package', 'Compare curated menus, guest minimums, and transparent per-person pricing.'],
  ['02', 'Send your event details', 'Choose your date, venue, and guest count in one quick booking request.'],
  ['03', 'Caterer confirms', 'Your dedicated catering manager reviews and confirms your event schedule.'],
  ['04', 'Enjoy & pay after', 'Host your wedding, corporate lunch, or gathering—then settle payment after.'],
];

export default function Home() {
  const [items, setItems] = useState();
  const [error, setError] = useState('');

  useEffect(() => {
    api('/api/packages')
      .then(d => setItems(d.items.slice(0, 4)))
      .catch(e => setError(e.message));
  }, []);

  return (
    <>
      <section className="relative pt-8 sm:pt-12 lg:pt-16">
        <div className="wrap">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 sm:pb-10">
            <h1 className="font-head text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[1.03] tracking-tight max-w-3xl">
              Discover Culinary Excellence{' '}
              <span className="font-editorial italic font-normal normal-case tracking-normal block sm:inline">
                with CaterPro
              </span>
            </h1>
            <div className="self-start sm:self-center">
              <QualityBadge />
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-x-0 bottom-0 h-[42%] sm:h-[46%] bg-olive" aria-hidden="true" />
          <div className="wrap relative pb-8 sm:pb-12">
            <div className="relative overflow-hidden bg-ink/5 border border-ink/10 aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]">
              <img
                src="/hero-catering-v2.jpg"
                alt="Curated gourmet catering platters and fresh salads on a light marble table"
                className="w-full h-full object-cover object-center"
              />
              <Link
                href="/packages"
                className="btn btn-flame absolute bottom-4 right-4 sm:bottom-6 sm:right-6 text-xs sm:text-sm px-5 py-3 sm:px-7 sm:py-3.5 shadow-lg"
              >
                Explore Our Offerings
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap pt-14 sm:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-ink/15 pb-4 mb-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-flame">Curated Menus</p>
            <h2 className="font-head text-3xl sm:text-4xl font-extrabold uppercase mt-1">Featured Packages</h2>
          </div>
          <Link href="/packages" className="text-sm font-semibold underline underline-offset-4 hover:text-flame">
            View all packages →
          </Link>
        </div>
        {error ? <p role="alert" className="text-chili py-6">{error}</p> : <MenuList items={items} />}
      </section>

      <section className="wrap pt-14 sm:pt-20">
        <div className="border-b border-ink/15 pb-4 mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-olive">Simple Process</p>
          <h2 className="font-head text-3xl sm:text-4xl font-extrabold uppercase mt-1">How Booking Works</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map(([num, title, desc]) => (
            <div key={num} className="bg-white border border-ink/15 p-6 flex flex-col justify-between">
              <div>
                <span className="font-head text-3xl font-extrabold text-flame">{num}</span>
                <h3 className="font-head text-lg font-bold uppercase mt-3">{title}</h3>
                <p className="text-sm text-ink/75 mt-2 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

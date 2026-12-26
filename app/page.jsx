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
  ['01', 'Explore packages', 'Compare curated menus, guest minimums, and transparent per-person pricing.'],
  ['02', 'Submit event details', 'Choose your date, venue, and guest count in one quick booking request.'],
  ['03', 'Confirm your quotation', 'Your dedicated catering manager reviews and confirms your event schedule.'],
  ['04', 'Enjoy & pay after', 'Host your wedding, corporate lunch, or gathering—then settle payment after.'],
];

const CATEGORIES = [
  ['Wedding', 'Grand holud buffets, walima feasts, and full banquet service.'],
  ['Corporate', 'Punctual office lunch boxes, executive meetings, and seminars.'],
  ['Birthday', 'Crowd-pleasing appetizers, live snacks, and celebration spreads.'],
  ['Outdoor', 'Garden parties, picnics, and open-air event catering setups.'],
  ['Family', 'Warm home-style platters for anniversaries and family dinners.'],
];

const BENEFITS = [
  ['Verified Catering Partners', 'Every catering business is reviewed for kitchen hygiene and reliability.'],
  ['Flexible Packages', 'Menus tailored for 25 to 500+ guests across five event categories.'],
  ['Transparent Pricing', 'Fixed per-person rates with automatic total calculation and zero surprises.'],
  ['Easy Booking Management', 'Track every stage from Pending to Completed in your live dashboard.'],
  ['Secure Online Payments', 'Pay the full amount via Stripe only after your event is completed.'],
];

export default function Home() {
  const [items, setItems] = useState();
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/api/packages')
      .then(d => setItems(d.items.slice(0, 4)))
      .catch(e => setError(e.message));
    api('/api/reviews').then(setReviews).catch(() => {});
  }, []);

  return (
    <>
      <section className="relative pt-8 sm:pt-12 lg:pt-16">
        <div className="wrap">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 sm:pb-10">
            <div>
              <h1 className="font-head text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[1.03] tracking-tight max-w-3xl">
                Discover Culinary Excellence{' '}
                <span className="font-editorial italic font-normal normal-case tracking-normal block sm:inline">
                  with CaterPro
                </span>
              </h1>
              <p className="mt-4 text-base sm:text-lg text-ink/75 max-w-2xl">
                Compare curated catering packages, lock in transparent per-person pricing, and pay only after your event is delivered.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/packages" className="btn btn-flame">Explore Catering Services</Link>
                <Link href="/contact" className="btn btn-outline">Become a Catering Partner</Link>
              </div>
            </div>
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
          <p className="text-xs font-bold uppercase tracking-widest text-olive">Browse By Occasion</p>
          <h2 className="font-head text-3xl sm:text-4xl font-extrabold uppercase mt-1">Popular Catering Categories</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {CATEGORIES.map(([cat, desc]) => (
            <Link
              key={cat}
              href={`/packages?category=${encodeURIComponent(cat)}`}
              className="bg-white border border-ink/15 p-5 hover:border-flame transition-colors flex flex-col justify-between gap-3"
            >
              <div>
                <h3 className="font-head text-lg font-bold uppercase">{cat}</h3>
                <p className="text-xs text-ink/75 mt-2 leading-relaxed">{desc}</p>
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-flame">Explore →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap pt-14 sm:pt-20">
        <div className="border-b border-ink/15 pb-4 mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-olive">Simple Process</p>
          <h2 className="font-head text-3xl sm:text-4xl font-extrabold uppercase mt-1">How CaterPro Works</h2>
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

      <section className="wrap pt-14 sm:pt-20">
        <div className="border-b border-ink/15 pb-4 mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-flame">Platform Advantages</p>
          <h2 className="font-head text-3xl sm:text-4xl font-extrabold uppercase mt-1">Why Choose CaterPro?</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {BENEFITS.map(([title, desc]) => (
            <div key={title} className="bg-white border border-ink/15 p-5">
              <h3 className="font-head text-base font-bold uppercase">{title}</h3>
              <p className="text-xs text-ink/75 mt-2 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {reviews.length > 0 && (
        <section className="wrap pt-14 sm:pt-20">
          <div className="border-b border-ink/15 pb-4 mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-olive">Verified Hosts</p>
            <h2 className="font-head text-3xl sm:text-4xl font-extrabold uppercase mt-1">Customer Testimonials</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {reviews.slice(0, 3).map(r => (
              <article key={r._id} className="bg-white border border-ink/15 p-6 flex flex-col justify-between gap-4">
                <div>
                  <span className="text-flame text-sm tracking-widest">{'★'.repeat(r.rating || 5)}</span>
                  <p className="mt-3 text-sm text-ink/80 leading-relaxed">“{r.comment}”</p>
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-ink/70">{r.customerName} · {r.packageName}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="wrap pt-14 sm:pt-20">
        <div className="bg-olive text-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-gold">For Catering Businesses</p>
            <h2 className="font-head text-2xl sm:text-4xl font-extrabold uppercase mt-1">Grow Your Catering Business on CaterPro</h2>
            <p className="text-sm sm:text-base text-white/80 mt-2">
              Publish your packages, manage event schedules, and receive verified online payments—all from one manager dashboard.
            </p>
          </div>
          <Link href="/contact" className="btn btn-flame shrink-0">Become a Catering Partner</Link>
        </div>
      </section>
    </>
  );
}

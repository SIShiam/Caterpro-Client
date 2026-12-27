'use client';
import Link from 'next/link';
import { taka } from '@/lib/client';

export default function MenuList({ items }) {
  if (!items) return <p className="py-10 text-ink/70">Loading packages…</p>;
  if (!items.length) return <p className="py-10 text-ink/70">No packages found. Try clearing the filters.</p>;

  return (
    <div className="grid gap-6 sm:grid-cols-2 pt-6">
      {items.map(p => (
        <article
          key={p._id}
          className="bg-white border border-ink/15 p-5 sm:p-6 flex flex-col sm:flex-row gap-5 justify-between hover:border-ink/40 transition-colors"
        >
          {p.image && (
            <img
              src={p.image}
              alt={p.name}
              className="w-full sm:w-36 h-48 sm:h-36 object-cover shrink-0 border border-ink/10"
            />
          )}
          <div className="flex-1 flex flex-col justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 bg-olive/10 text-olive">
                  {p.category}
                </span>
                <b className="font-head text-lg font-extrabold text-flame whitespace-nowrap">
                  {taka(p.price)} <span className="text-xs font-normal text-ink/60">/ guest</span>
                </b>
              </div>
              <h3 className="font-head text-xl font-bold uppercase mt-2.5">{p.name}</h3>
              <p className="text-sm text-ink/75 mt-1.5 leading-relaxed">{p.description}</p>
              {p.menu?.length > 0 && (
                <p className="text-xs text-ink/65 mt-2">
                  Includes: {p.menu.slice(0, 4).map(item => item.name).join(' · ')}{p.menu.length > 4 ? ` + ${p.menu.length - 4} more` : ''}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 pt-3 border-t border-ink/10 text-sm">
              <span className="text-ink/70">Min. {p.minGuests} guests</span>
              <Link
                href={`/packages/${p._id}`}
                className="font-bold uppercase text-xs tracking-wider underline underline-offset-4 hover:text-flame"
              >
                View details →
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

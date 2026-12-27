'use client';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { api } from '@/lib/client';
import { CATEGORY_OPTIONS } from '@/lib/categories';
import MenuList from '../menu';

const empty = { q: '', category: '', min: '', max: '', minGuests: '', maxGuests: '', sort: '', page: 1 };

function PackagesContent() {
  const params = useSearchParams();
  const [f, setF] = useState(() => ({ ...empty, category: params.get('category') || '' }));
  const [data, setData] = useState();
  const [error, setError] = useState('');

  useEffect(() => {
    let live = true;
    api('/api/packages?' + new URLSearchParams(f))
      .then(d => {
        if (live) {
          setData(d);
          setError('');
        }
      })
      .catch(e => live && setError(e.message));
    return () => {
      live = false;
    };
  }, [f]);

  const field = k => ({ value: f[k], 'aria-label': k, onChange: e => setF({ ...f, [k]: e.target.value, page: 1 }) });

  return (
    <div className="fade-up wrap pt-8 sm:pt-12">
      <div className="border-b border-ink/15 pb-5 mb-6">
        <p className="text-xs font-bold uppercase tracking-widest text-flame">Explore Offerings</p>
        <h1 className="font-head text-3xl sm:text-5xl font-extrabold uppercase mt-1">Catering Packages</h1>
      </div>

      <div className="motion-card bg-white border border-ink/15 p-4 sm:p-5 grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <input placeholder="Search by name" {...field('q')} />
        <select {...field('category')}>
          <option value="">All categories</option>
          {CATEGORY_OPTIONS.map(c => <option key={c}>{c}</option>)}
        </select>
        <input type="number" placeholder="Min price" {...field('min')} />
        <input type="number" placeholder="Max price" {...field('max')} />
        <input type="number" min="1" placeholder="Minimum guests" {...field('minGuests')} />
        <input type="number" min="1" placeholder="Maximum guests" {...field('maxGuests')} />
        <select {...field('sort')}>
          <option value="">Newest</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm">
        <p className="font-medium text-ink/75">{data?.total ?? 0} packages available</p>
        <button type="button" className="underline underline-offset-4 font-semibold hover:text-flame cursor-pointer" onClick={() => setF(empty)}>
          Clear filters
        </button>
      </div>

      {error ? <p role="alert" className="text-chili py-6">{error}</p> : <MenuList items={data?.items} />}

      <div className="mt-10 flex flex-wrap items-center justify-between sm:justify-start gap-3">
        <button className="btn btn-outline" disabled={f.page <= 1} onClick={() => setF({ ...f, page: f.page - 1 })}>
          Previous
        </button>
        <span className="text-sm font-medium px-2">Page {f.page} of {data?.pages || 1}</span>
        <button className="btn btn-outline" disabled={f.page >= (data?.pages || 1)} onClick={() => setF({ ...f, page: f.page + 1 })}>
          Next
        </button>
      </div>
    </div>
  );
}

export default function Packages() {
  return (
    <Suspense fallback={<div className="wrap py-12 text-ink/70">Loading packages…</div>}>
      <PackagesContent />
    </Suspense>
  );
}

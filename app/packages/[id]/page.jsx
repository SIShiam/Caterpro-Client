'use client';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { api, authClient, taka } from '@/lib/client';

export default function Details() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [p, setP] = useState();
  const [guests, setGuests] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api(`/api/packages/${id}`).then(setP).catch(e => setMsg(e.message));
  }, [id]);

  async function book(e) {
    e.preventDefault();
    if (!session) return router.push('/login');
    setBusy(true);
    setMsg('');
    try {
      await api('/api/bookings', {
        method: 'POST',
        body: JSON.stringify({ ...Object.fromEntries(new FormData(e.target)), packageId: id }),
      });
      router.push('/dashboard');
    } catch (err) {
      setMsg(err.message);
      setBusy(false);
    }
  }

  if (!p) return <p className="wrap py-12 text-ink/75">{msg || 'Loading package…'}</p>;

  return (
    <div className="wrap pt-8 sm:pt-12 grid gap-10 grid-cols-1 lg:grid-cols-[3fr_2fr]">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-olive/10 text-olive">
          {p.category}
        </span>
        <h1 className="font-head text-3xl sm:text-5xl font-extrabold uppercase mt-3">{p.name}</h1>
        <p className="mt-3 text-base sm:text-lg text-ink/80 leading-relaxed">{p.description}</p>

        <h2 className="font-head text-2xl font-extrabold uppercase mt-10 pb-3 border-b border-ink/15">
          What is on the menu
        </h2>
        <div className="divide-y divide-ink/10">
          {p.menu?.map(m => (
            <div key={m.name} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                {m.image && <img src={m.image} alt={m.name} className="w-14 h-14 object-cover border border-ink/10 shrink-0" />}
                <div>
                  <b className="font-head text-base uppercase">{m.name}</b>
                  <p className="text-sm text-ink/75 mt-1">{m.description}</p>
                </div>
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-olive shrink-0">{m.category}</span>
            </div>
          ))}
        </div>

        {(p.additionalInfo || p.manager) && (
          <div className="mt-8 bg-white border border-ink/15 p-5 space-y-3">
            {p.additionalInfo && (
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-olive">Additional Information</p>
                <p className="text-sm text-ink/80 mt-1">{p.additionalInfo}</p>
              </div>
            )}
            {p.manager && (
              <div className="pt-2 border-t border-ink/10">
                <p className="text-xs font-bold uppercase tracking-wider text-olive">Catering Partner</p>
                <p className="font-head font-bold text-base mt-1">{p.manager.businessName || p.manager.name}</p>
                {p.manager.businessDescription && <p className="text-sm text-ink/75 mt-1">{p.manager.businessDescription}</p>}
                {p.manager.address && <p className="text-xs text-ink/60 mt-1">{p.manager.address}</p>}
              </div>
            )}
          </div>
        )}
      </div>

      <form onSubmit={book} className="space-y-4 border border-ink/15 border-t-4 border-t-flame bg-white p-6 sm:p-7 self-start lg:sticky lg:top-24">
        <div className="pb-3 border-b border-ink/10">
          <p className="text-xs font-bold uppercase tracking-widest text-olive">Request This Package</p>
          <h2 className="font-head text-2xl sm:text-3xl font-extrabold mt-1">
            {taka(p.price)} <span className="text-sm font-normal text-ink/60">per person</span>
          </h2>
        </div>

        <label className="block text-sm font-medium">
          Event type
          <input name="eventType" placeholder="e.g., Wedding reception, Office lunch" required className="mt-1" />
        </label>
        <label className="block text-sm font-medium">
          Event date
          <input name="date" type="date" required className="mt-1" />
        </label>
        <label className="block text-sm font-medium">
          Venue / Location
          <input name="location" placeholder="City, area, or venue name" required className="mt-1" />
        </label>
        <label className="block text-sm font-medium">
          Guests (minimum {p.minGuests})
          <input name="guests" type="number" min={p.minGuests} required value={guests} onChange={e => setGuests(e.target.value)} className="mt-1" />
        </label>
        <label className="block text-sm font-medium">
          Special requests
          <textarea name="notes" rows={3} placeholder="Dietary preferences or serving notes" className="mt-1" />
        </label>

        <div className="pt-2 border-t border-ink/10 flex items-center justify-between text-base">
          <span className="text-ink/75">Estimated total</span>
          <b className="font-head text-xl text-flame">{taka(p.price * (+guests || 0))}</b>
        </div>

        {msg && <p role="alert" className="text-chili text-sm font-medium">{msg}</p>}

        <button className="btn btn-flame w-full py-3.5" disabled={busy}>
          {busy ? 'Sending request…' : 'Book this package'}
        </button>
      </form>
    </div>
  );
}

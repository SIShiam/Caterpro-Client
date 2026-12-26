'use client';
import { useParams, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { useToast } from '@/components/ToastProvider';
import { api, taka } from '@/lib/client';

const STAGES = ['Pending', 'Confirmed', 'Preparation', 'In Progress', 'Completed'];

function BookingDetailInner() {
  const { id } = useParams();
  const params = useSearchParams();
  const { toast } = useToast();
  const [b, setB] = useState();
  const [paying, setPaying] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewed, setReviewed] = useState(false);

  const load = () => api(`/api/bookings/${id}`).then(setB).catch(e => toast(e.message, 'error'));

  useEffect(() => {
    load();
    const sessionId = params.get('session_id');
    if (sessionId) {
      api('/api/payments/verify', { method: 'POST', body: JSON.stringify({ sessionId, bookingId: id }) })
        .then(() => {
          toast('Payment verified! Thank you.');
          load();
        })
        .catch(e => toast(e.message, 'error'));
    }
  }, [id, params]);

  async function payNow() {
    setPaying(true);
    try {
      const { url } = await api('/api/payments/create-checkout-session', {
        method: 'POST',
        body: JSON.stringify({ bookingId: id }),
      });
      if (url) location.assign(url);
    } catch (e) {
      toast(e.message, 'error');
      setPaying(false);
    }
  }

  async function cancelBooking() {
    if (!confirm('Cancel this pending booking?')) return;
    try {
      await api(`/api/bookings/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status: 'Cancelled' }) });
      toast('Booking cancelled.');
      load();
    } catch (e) {
      toast(e.message, 'error');
    }
  }

  async function submitReview(e) {
    e.preventDefault();
    try {
      await api('/api/reviews', { method: 'POST', body: JSON.stringify({ bookingId: id, rating, comment }) });
      toast('Review submitted! Thank you for your feedback.');
      setReviewed(true);
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  return (
    <DashboardShell role="customer" title={b?.package?.name || 'Booking Details'} subtitle="Booking & Payment">
      {!b ? (
        <p className="text-ink/70">Loading booking details…</p>
      ) : (
        <div className="space-y-6">
          <div className="bg-white border border-ink/15 p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-olive mb-4">Event Progress</p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {STAGES.map(stage => {
                const idx = STAGES.indexOf(b.status);
                const done = idx >= STAGES.indexOf(stage);
                return (
                  <div key={stage} className={`p-3 border text-xs font-bold uppercase text-center ${done ? 'bg-olive text-white border-olive' : 'bg-cream text-ink/50 border-ink/15'}`}>
                    {stage}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="bg-white border border-ink/15 p-6 space-y-2 text-sm">
              <h2 className="font-head text-lg font-bold uppercase pb-2 border-b border-ink/10">Event Information</h2>
              <p><b>Event Type:</b> {b.eventType}</p>
              <p><b>Date:</b> {b.date}</p>
              <p><b>Location:</b> {b.location}</p>
              <p><b>Guests:</b> {b.guests}</p>
              <p><b>Price per person:</b> {taka(b.package.price)}</p>
              <p className="text-base pt-2"><b>Total Amount:</b> <span className="text-flame font-extrabold">{taka(b.total)}</span></p>
              <p><b>Status:</b> {b.status}</p>
              <p><b>Payment Status:</b> {b.status === 'Completed' && b.paymentStatus !== 'Paid' ? 'Awaiting Payment' : b.paymentStatus}</p>
              {b.transactionId && <p><b>Transaction ID:</b> <span className="font-mono text-xs">{b.transactionId}</span></p>}
              {b.notes && <p><b>Special Requests:</b> {b.notes}</p>}

              <div className="pt-4 flex flex-wrap gap-3">
                {b.status === 'Pending' && (
                  <button type="button" onClick={cancelBooking} className="btn btn-outline">Cancel Request</button>
                )}
                {b.status === 'Completed' && b.paymentStatus !== 'Paid' && (
                  <button type="button" disabled={paying} onClick={payNow} className="btn btn-flame">
                    {paying ? 'Redirecting to Stripe…' : `Pay ${taka(b.total)} with Stripe`}
                  </button>
                )}
              </div>
            </div>

            <div className="bg-white border border-ink/15 p-6">
              <h2 className="font-head text-lg font-bold uppercase pb-2 border-b border-ink/10 mb-3">Included Menu</h2>
              <ul className="divide-y divide-ink/10 text-sm">
                {(b.package.menu || []).map(m => (
                  <li key={m.name} className="py-2.5 flex justify-between gap-2">
                    <div>
                      <p className="font-bold">{m.name}</p>
                      <p className="text-xs text-ink/70">{m.description}</p>
                    </div>
                    <span className="text-xs uppercase text-olive shrink-0">{m.category}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {b.status === 'Completed' && !reviewed && (
            <form onSubmit={submitReview} className="bg-white border border-ink/15 p-6 space-y-4 max-w-xl">
              <h2 className="font-head text-lg font-bold uppercase">Leave a Review</h2>
              <label className="block text-sm font-medium">
                Rating (1 to 5)
                <select value={rating} onChange={e => setRating(Number(e.target.value))} className="mt-1">
                  {[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} Stars</option>)}
                </select>
              </label>
              <label className="block text-sm font-medium">
                Your Review
                <textarea rows={3} required value={comment} onChange={e => setComment(e.target.value)} placeholder="Share how the food and service were..." className="mt-1" />
              </label>
              <button type="submit" className="btn btn-flame">Submit Review</button>
            </form>
          )}
        </div>
      )}
    </DashboardShell>
  );
}

export default function CustomerBookingDetail() {
  return (
    <Suspense fallback={<div className="wrap py-12 text-ink/70">Loading…</div>}>
      <BookingDetailInner />
    </Suspense>
  );
}

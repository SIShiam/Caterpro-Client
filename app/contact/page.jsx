'use client';
import { useState } from 'react';
import { useToast } from '@/components/ToastProvider';

export default function ContactPage() {
  const { toast } = useToast();
  const [sent, setSent] = useState(false);

  function submit(e) {
    e.preventDefault();
    setSent(true);
    toast('Thank you! Our catering team will reach out shortly.');
    e.target.reset();
  }

  return (
    <div className="fade-up wrap pt-8 sm:pt-12 pb-10">
      <div className="border-b border-ink/15 pb-5 mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-flame">Get In Touch</p>
        <h1 className="font-head text-3xl sm:text-5xl font-extrabold uppercase mt-1">Contact Us</h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-[2fr_3fr]">
        <div className="motion-card bg-olive text-white p-6 sm:p-8 space-y-6 self-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gold">CaterPro Support</p>
            <h2 className="font-head text-2xl font-bold uppercase mt-1">We Are Here to Help</h2>
            <p className="text-sm text-white/80 mt-2 leading-relaxed">
              Questions about large wedding bookings, corporate partnerships, or custom event menus? Reach out to our team.
            </p>
          </div>
          <div className="space-y-3 text-sm border-t border-white/20 pt-5">
            <p><b>Email:</b> support@caterpro.bd</p>
            <p><b>Phone:</b> +880 1700-000000</p>
            <p><b>Office:</b> Banani, Road 11, Dhaka 1213, Bangladesh</p>
            <p><b>Hours:</b> Daily, 9:00 AM – 10:00 PM</p>
          </div>
        </div>

        <form onSubmit={submit} className="motion-card bg-white border border-ink/15 border-t-4 border-t-flame p-6 sm:p-8 space-y-4">
          <h2 className="font-head text-2xl font-bold uppercase">Send a Message</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium">
              Your name
              <input name="name" required className="mt-1" />
            </label>
            <label className="block text-sm font-medium">
              Email address
              <input name="email" type="email" required className="mt-1" />
            </label>
          </div>
          <label className="block text-sm font-medium">
            Subject
            <input name="subject" required placeholder="Event inquiry, partnership, or support" className="mt-1" />
          </label>
          <label className="block text-sm font-medium">
            Message
            <textarea name="message" rows={4} required placeholder="Tell us about your event date, guest count, or question" className="mt-1" />
          </label>
          {sent && <p className="text-sm text-olive font-semibold">Message received. We will reply within 24 hours.</p>}
          <button type="submit" className="btn btn-flame">Send Message</button>
        </form>
      </div>
    </div>
  );
}

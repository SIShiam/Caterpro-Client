import Link from 'next/link';

export const metadata = {
  title: 'About — CaterPro',
  description: 'Learn about CaterPro, our culinary standards, catering services, client reviews, and booking process.',
};

const STATS = [
  ['500+', 'Events Catered'],
  ['4.9 / 5', 'Average Client Rating'],
  ['100%', 'Transparent Per-Guest Pricing'],
  ['5 Stages', 'Live Booking Tracking'],
];

const SERVICES = [
  ['Wedding & Holud', 'Traditional feasts, live counters, and full-service banquet staff tailored for large celebrations.'],
  ['Corporate Dining', 'Punctual office lunch boxes, executive platters, and conference buffets built for teams.'],
  ['Birthday & Milestones', 'Crowd-pleasing appetizers, signature mains, and desserts for memorable family parties.'],
  ['Outdoor & Family', 'Flexible menus and hygienic packaging designed for garden gatherings and home events.'],
];

const REVIEWS = [
  {
    name: 'Nusrat Jahan',
    event: 'Holud Evening Buffet · 120 Guests',
    rating: 5,
    quote: 'Every dish arrived hot and on schedule. The chicken roast and clay-cup firni were the highlight of the evening, and tracking our booking status online saved us so many phone calls.',
  },
  {
    name: 'Tanvir Ahmed',
    event: 'Corporate Office Lunch · 45 Guests',
    rating: 5,
    quote: 'Transparent per-person pricing made budgeting effortless. Our team loved the chicken tehari and borhani, and the service crew handled setup and cleanup without any hassle.',
  },
  {
    name: 'Farhana & Rafi',
    event: 'Birthday Spread · 60 Guests',
    rating: 5,
    quote: 'We compared three menus in minutes, sent our date and venue, and got confirmation the same day. Being able to pay after the event gave us total peace of mind.',
  },
  {
    name: 'Mahmudul Hasan',
    event: 'Family Gathering · 40 Guests',
    rating: 5,
    quote: 'Clean packaging, generous portions, and courteous staff. Knowing every stage from Preparation to In Progress right from the dashboard felt genuinely reassuring.',
  },
];

const FAQS = [
  ['How does pricing work?', 'Every package lists a clear per-person rate and a minimum guest count. Your estimated total updates automatically as you enter your guest count.'],
  ['When do I pay for my booking?', 'You request your date and menu first, host your event with confidence, and complete payment after the event is delivered.'],
  ['Can I track or cancel a booking?', 'Yes. Your dashboard shows live booking stages (Pending, Confirmed, Preparation, In Progress, Completed). Pending bookings can be cancelled anytime from your dashboard.'],
  ['What types of events do you cover?', 'CaterPro supports Weddings, Corporate events, Birthdays, Outdoor gatherings, and Family dinners across Bangladesh.'],
];

export default function AboutPage() {
  return (
    <>
      <section className="fade-up pt-8 sm:pt-14 pb-12 border-b border-ink/15">
        <div className="wrap grid gap-8 lg:grid-cols-[3fr_2fr] items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-flame">Our Story & Standards</p>
            <h1 className="font-head text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[1.04] mt-2">
              Culinary Craft{' '}
              <span className="font-editorial italic font-normal normal-case tracking-normal block sm:inline">
                Built on Trust
              </span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-ink/80 leading-relaxed max-w-2xl">
              CaterPro was created to replace endless phone calls and unclear quotes with a single, transparent catering platform. Compare curated menus, book with clear per-person pricing, and follow your event from kitchen preparation to final service.
            </p>
          </div>
          <div className="motion-card bg-olive text-white p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-gold">Our Promise</p>
            <p className="font-editorial italic text-2xl sm:text-3xl mt-2 leading-snug">
              “Freshly prepared food, punctual service staff, and zero hidden fees.”
            </p>
            <Link href="/packages" className="btn btn-flame mt-6">
              Explore Our Offerings
            </Link>
          </div>
        </div>
      </section>

      <section className="fade-up bg-white border-b border-ink/15">
        <div className="wrap py-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map(([value, label]) => (
            <div key={label} className="border-l-2 border-flame pl-4">
              <p className="font-head text-3xl sm:text-4xl font-extrabold text-ink">{value}</p>
              <p className="text-xs sm:text-sm font-medium uppercase tracking-wider text-ink/65 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="fade-up wrap pt-14 sm:pt-20">
        <div className="border-b border-ink/15 pb-4 mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-olive">What We Cater</p>
          <h2 className="font-head text-3xl sm:text-4xl font-extrabold uppercase mt-1">Events & Offerings</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {SERVICES.map(([title, desc]) => (
            <article key={title} className="bg-white border border-ink/15 p-6 flex flex-col justify-between gap-4">
              <div>
                <h3 className="font-head text-xl font-bold uppercase">{title}</h3>
                <p className="text-sm text-ink/75 mt-2 leading-relaxed">{desc}</p>
              </div>
              <Link href="/packages" className="text-xs font-bold uppercase tracking-wider underline underline-offset-4 hover:text-flame self-start">
                Browse menus →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="fade-up wrap pt-14 sm:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-ink/15 pb-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-flame">Verified Feedback</p>
            <h2 className="font-head text-3xl sm:text-4xl font-extrabold uppercase mt-1">Client Reviews</h2>
          </div>
          <p className="text-sm font-semibold text-olive">4.9 / 5 average across 500+ events</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REVIEWS.map(r => (
            <article key={r.name} className="bg-white border border-ink/15 p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-flame text-sm tracking-widest" aria-label={`${r.rating} out of 5 stars`}>
                    {'★'.repeat(r.rating)}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-ink/55">{r.event}</span>
                </div>
                <p className="mt-4 text-sm sm:text-base text-ink/85 leading-relaxed">“{r.quote}”</p>
              </div>
              <p className="font-head text-sm font-bold uppercase pt-3 border-t border-ink/10">{r.name}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="fade-up wrap pt-14 sm:pt-20">
        <div className="border-b border-ink/15 pb-4 mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-olive">Everything You Need to Know</p>
          <h2 className="font-head text-3xl sm:text-4xl font-extrabold uppercase mt-1">Frequently Asked Questions</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FAQS.map(([q, a]) => (
            <div key={q} className="motion-card bg-white border border-ink/15 p-6">
              <h3 className="font-head text-lg font-bold uppercase">{q}</h3>
              <p className="text-sm text-ink/75 mt-2 leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

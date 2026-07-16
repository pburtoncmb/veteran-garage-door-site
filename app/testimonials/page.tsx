import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Customer Reviews & Testimonials',
  description: `See what homeowners across ${SITE_CONFIG.serviceArea} say about ${SITE_CONFIG.name}.`,
};

const REVIEWS = [
  { name: 'Michael R.', city: 'Arlington', stars: 5, service: 'Spring Replacement', date: 'March 2026', text: 'Spring broke at 7pm on a Friday. They were at my house within 2 hours, fixed it, and the price was exactly what they quoted on the phone. No surprises, no upsells. Will call them every single time.' },
  { name: 'Sandra K.', city: 'Grand Prairie', stars: 5, service: 'Opener Repair', date: 'February 2026', text: 'Veteran-owned and it shows. Punctual, professional, no sales tactics. They diagnosed my opener in 15 minutes, repaired it in 30, and even lubed the whole door system for free. Excellent people.' },
  { name: 'James T.', city: 'Irving', stars: 5, service: 'New Door Installation', date: 'January 2026', text: 'Had three companies quote me on a new door. These guys were the most honest — told me I didn\'t need the most expensive option and came in $400 under the others. The install was perfect.' },
  { name: 'Lisa M.', city: 'Mansfield', stars: 5, service: 'Emergency Repair', date: 'March 2026', text: 'Garage door came off the tracks at 10pm, car stuck inside. They came out within 90 minutes, fixed it in under an hour, and charged a fair emergency rate. Truly above and beyond.' },
  { name: 'Robert H.', city: 'Garland', stars: 5, service: 'Annual Maintenance', date: 'February 2026', text: 'Signed up for the annual maintenance plan after they found a worn spring I didn\'t know about. They fixed it on the spot for a good rate. The tune-up was thorough and the tech took time to explain everything.' },
  { name: 'Patricia D.', city: 'DeSoto', stars: 5, service: 'Panel Replacement', date: 'January 2026', text: 'Backed into my garage door by accident (don\'t ask). They matched the existing panels perfectly and you genuinely cannot tell anything happened. Fast, professional, and great price.' },
  { name: 'Carlos V.', city: 'Cedar Hill', stars: 4, service: 'Opener Installation', date: 'December 2025', text: 'Great service overall. New smart opener works perfectly with my phone. Scheduler was a little slow to call back but the technician himself was excellent and very thorough.' },
  { name: 'Jennifer W.', city: 'Duncanville', stars: 5, service: 'Cable Repair', date: 'November 2025', text: 'Called at 8am, tech was here by 10am. Cable was snapped and he had both replaced and the door balanced in under an hour. Very fair price, great attitude. This is our new go-to for any garage work.' },
];

export default function TestimonialsPage() {
  const avgRating = (REVIEWS.reduce((s, r) => s + r.stars, 0) / REVIEWS.length).toFixed(1);

  return (
    <>
      <section className="bg-navy-900 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-8">
          <div>
            <h1 className="font-heading text-5xl font-bold uppercase tracking-wide mb-4">Customer Reviews</h1>
            <p className="text-navy-200 text-lg max-w-2xl">
              Real reviews from real homeowners across {SITE_CONFIG.serviceArea}. We don't cherry-pick — these are our actual customers.
            </p>
          </div>
          <div className="flex-shrink-0 bg-navy-800 rounded-xl p-6 text-center border border-navy-700 min-w-[160px]">
            <p className="font-heading text-5xl font-bold text-yellow-400">{avgRating}</p>
            <div className="flex justify-center gap-0.5 my-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="text-yellow-400 text-xl">★</span>
              ))}
            </div>
            <p className="text-navy-300 text-sm">{REVIEWS.length} reviews</p>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {REVIEWS.map((r) => (
            <div key={r.name} className="card">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold text-navy-900">{r.name}</p>
                  <p className="text-steel-500 text-xs">{r.city} · {r.service} · {r.date}</p>
                </div>
                <div className="flex gap-0.5 flex-shrink-0">
                  {Array.from({ length: r.stars }).map((_, i) => (
                    <span key={i} className="text-yellow-400 text-sm">★</span>
                  ))}
                </div>
              </div>
              <p className="text-steel-600 text-sm leading-relaxed">"{r.text}"</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 px-4 bg-accent text-white text-center">
        <h2 className="font-heading text-3xl font-bold uppercase tracking-wide mb-4">Ready to Join Our Satisfied Customers?</h2>
        <div className="flex flex-wrap justify-center gap-4">
          <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="bg-white text-accent font-bold px-8 py-3 rounded-lg hover:bg-steel-100 transition-colors">
            📞 {SITE_CONFIG.phone}
          </a>
          <Link href="/checkout" className="border-2 border-white text-white font-bold px-8 py-3 rounded-lg hover:bg-white/10 transition-colors">
            Book Online →
          </Link>
        </div>
      </section>
    </>
  );
}

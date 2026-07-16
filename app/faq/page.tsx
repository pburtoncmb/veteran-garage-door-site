import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: 'FAQ — Garage Door Questions Answered',
  description: `Common questions about garage door repair, costs, and service in ${SITE_CONFIG.serviceArea}.`,
};

const FAQS = [
  {
    category: 'Service & Scheduling',
    items: [
      { q: 'How quickly can you respond?', a: 'We offer same-day service for most repairs in our service area. Emergency calls are typically responded to within 1–2 hours.' },
      { q: 'Do you offer free estimates?', a: 'Yes — we provide free over-the-phone estimates for common repairs and free on-site estimates for new door installations.' },
      { q: 'Do you charge for the service call?', a: 'We charge a $75–$150 diagnostic fee for in-person service calls, which is waived if you proceed with the repair.' },
      { q: 'Can I get same-day service on weekends?', a: 'Yes, we offer Saturday service 8am–5pm. Sunday service is available for emergencies only.' },
    ],
  },
  {
    category: 'Repairs & Safety',
    items: [
      { q: 'Why won\'t my garage door close all the way?', a: 'This is usually a safety sensor issue. The sensors near the floor on each side must be aligned and unobstructed. We can fix this quickly — usually in under an hour.' },
      { q: 'My door makes a grinding noise. Is that serious?', a: 'Grinding usually points to worn rollers, dry hinges, or a failing opener drive system. It won\'t fix itself and usually gets worse. We recommend scheduling service soon.' },
      { q: 'Can I use my garage door with a broken spring?', a: 'No. It\'s unsafe and can damage your opener. The door becomes extremely heavy without spring tension. Stop using it and call us.' },
      { q: 'How do I know if my spring is broken?', a: 'Common signs: loud bang from the garage, door won\'t open, door is extremely heavy to lift manually, or you see a visible gap in the spring coil.' },
      { q: 'Is it safe to DIY garage door spring replacement?', a: 'We strongly advise against it. Springs are under thousands of pounds of tension and can cause severe injury if mishandled. This is one job where professional service is worth every penny.' },
    ],
  },
  {
    category: 'Costs & Warranties',
    items: [
      { q: 'How much does spring replacement cost?', a: 'Typically $200–$450 depending on the type and number of springs. We recommend replacing both springs at the same time for safety and value.' },
      { q: 'How much does a new garage door cost?', a: 'Single doors range $800–$1,800 installed. Double doors range $1,200–$2,500+. Custom or high-end doors can run $3,000+. We provide exact quotes before starting.' },
      { q: 'Do you offer financing?', a: 'Yes — we work with select financing options for larger repairs and new door installations. Ask us about current options when you call.' },
      { q: 'What warranty do you provide?', a: 'All parts and labor are covered by our 1-year warranty. Manufacturer warranties on new doors and openers are separate (typically 1–5 years on parts).' },
    ],
  },
  {
    category: 'Maintenance',
    items: [
      { q: 'How often should I service my garage door?', a: 'Once a year is recommended for average use (1–2 cycles daily). Heavier use may warrant biannual service.' },
      { q: 'What does a garage door tune-up include?', a: 'Our 25-point inspection covers springs, cables, rollers, hinges, track alignment, lubrication, safety sensor test, balance test, and opener force settings.' },
      { q: 'Can I lubricate my own garage door?', a: 'Yes — we recommend applying white lithium grease or silicone spray to rollers, hinges, and springs every 6 months. Never use WD-40 on springs or tracks.' },
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      <section className="bg-navy-900 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-heading text-5xl font-bold uppercase tracking-wide mb-4">Frequently Asked Questions</h1>
          <p className="text-navy-200 text-lg max-w-2xl">
            Straight answers about garage door repair, cost, and service. Can't find your answer? Call us — we love talking shop.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          {FAQS.map((cat) => (
            <div key={cat.category}>
              <h2 className="font-heading text-2xl font-bold text-navy-900 uppercase tracking-wide border-b-2 border-accent pb-2 mb-6">
                {cat.category}
              </h2>
              <div className="space-y-4">
                {cat.items.map(({ q, a }) => (
                  <details key={q} className="border border-steel-200 rounded-xl overflow-hidden group">
                    <summary className="flex items-center justify-between px-6 py-4 cursor-pointer font-semibold text-navy-900 bg-steel-50 hover:bg-steel-100 transition-colors list-none">
                      {q}
                      <span className="text-accent font-bold text-xl ml-4 flex-shrink-0 group-open:rotate-45 transition-transform">+</span>
                    </summary>
                    <div className="px-6 py-4 text-steel-600 text-sm leading-relaxed">{a}</div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 px-4 bg-accent text-white text-center">
        <h2 className="font-heading text-3xl font-bold uppercase tracking-wide mb-4">Still Have Questions?</h2>
        <p className="text-white/90 mb-6">Call us and we'll answer anything — no obligation.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="bg-white text-accent font-bold px-8 py-3 rounded-lg hover:bg-steel-100 transition-colors">
            📞 {SITE_CONFIG.phone}
          </a>
          <Link href="/contact" className="border-2 border-white text-white font-bold px-8 py-3 rounded-lg hover:bg-white/10 transition-colors">
            Send a Message
          </Link>
        </div>
      </section>
    </>
  );
}

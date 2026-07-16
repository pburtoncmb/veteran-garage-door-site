import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Service Areas',
  description: `${SITE_CONFIG.name} serves homeowners across ${SITE_CONFIG.serviceArea}. Check if we cover your city.`,
};

const AREA_DETAILS = [
  { city: 'Grand Prairie', note: 'Primary base — fastest response', highlight: true },
  { city: 'Arlington', note: 'Full coverage', highlight: false },
  { city: 'Irving', note: 'Full coverage', highlight: false },
  { city: 'Dallas', note: 'DFW metro areas', highlight: false },
  { city: 'Fort Worth', note: 'Eastern Fort Worth', highlight: false },
  { city: 'Mesquite', note: 'Full coverage', highlight: false },
  { city: 'Garland', note: 'Full coverage', highlight: false },
  { city: 'Duncanville', note: 'Full coverage', highlight: false },
  { city: 'DeSoto', note: 'Full coverage', highlight: false },
  { city: 'Cedar Hill', note: 'Full coverage', highlight: false },
  { city: 'Mansfield', note: 'Full coverage', highlight: false },
  { city: 'Midlothian', note: 'Full coverage', highlight: false },
  { city: 'Waxahachie', note: 'Full coverage', highlight: false },
  { city: 'Euless', note: 'Full coverage', highlight: false },
  { city: 'Bedford', note: 'Full coverage', highlight: false },
];

export default function ServiceAreasPage() {
  return (
    <>
      <section className="bg-navy-900 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-heading text-5xl font-bold uppercase tracking-wide mb-4">Service Areas</h1>
          <p className="text-navy-200 text-lg max-w-2xl">
            We serve homeowners and businesses across {SITE_CONFIG.serviceArea}.
            Same-day and emergency service available throughout our coverage zone.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="section-title mb-8">Cities We Serve</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {AREA_DETAILS.map(({ city, note, highlight }) => (
                <div
                  key={city}
                  className={`card flex items-start gap-3 ${highlight ? 'border-accent bg-accent/5' : ''}`}
                >
                  <span className={`text-2xl flex-shrink-0 ${highlight ? '' : ''}`}>📍</span>
                  <div>
                    <p className={`font-heading font-bold uppercase tracking-wide text-sm ${highlight ? 'text-accent' : 'text-navy-900'}`}>
                      {city}{highlight && ' ★'}
                    </p>
                    <p className="text-steel-500 text-xs">{note}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-steel-500 text-sm">
              Don't see your city? Call us — we may still cover your area or can refer you to a trusted local partner.
            </p>
          </div>

          <aside className="space-y-6">
            <div className="bg-navy-900 text-white rounded-xl p-6">
              <h3 className="font-heading font-bold text-xl uppercase mb-3">Is Your Area Covered?</h3>
              <p className="text-navy-200 text-sm mb-4">Call us to confirm and get a same-day appointment.</p>
              <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="btn-primary w-full justify-center">
                📞 {SITE_CONFIG.phone}
              </a>
            </div>
            <div className="card">
              <h3 className="font-heading font-bold text-navy-900 uppercase tracking-wide mb-3">Response Times</h3>
              <div className="space-y-2 text-sm text-steel-600">
                <div className="flex justify-between">
                  <span>Grand Prairie / Irving</span>
                  <span className="font-semibold text-navy-900">~30 min</span>
                </div>
                <div className="flex justify-between">
                  <span>Arlington / Mansfield</span>
                  <span className="font-semibold text-navy-900">~45 min</span>
                </div>
                <div className="flex justify-between">
                  <span>Dallas / Fort Worth</span>
                  <span className="font-semibold text-navy-900">~60 min</span>
                </div>
                <div className="flex justify-between">
                  <span>Outer areas</span>
                  <span className="font-semibold text-navy-900">~90 min</span>
                </div>
              </div>
              <p className="text-xs text-steel-400 mt-2">Emergency response estimates. Traffic conditions vary.</p>
            </div>
            <div className="card">
              <h3 className="font-heading font-bold text-navy-900 uppercase tracking-wide mb-3">🚨 Emergency?</h3>
              <p className="text-steel-600 text-sm mb-3">We dispatch immediately for door-stuck emergencies.</p>
              <Link href="/services/emergency-repair" className="btn-secondary text-sm w-full justify-center">
                Emergency Service →
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

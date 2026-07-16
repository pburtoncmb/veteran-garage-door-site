import Link from 'next/link';
import Image from 'next/image';
import type { ServiceDetail } from '@/lib/services';
import { SITE_CONFIG } from '@/lib/config';

interface Props {
  service: ServiceDetail;
}

export function ServicePage({ service }: Props) {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image src={service.image} alt={service.title} fill className="object-cover opacity-25" priority />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-20">
          <div className="flex items-center gap-2 text-sm text-navy-300 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white">Services</Link>
            <span>/</span>
            <span className="text-white">{service.title}</span>
          </div>
          <h1 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-wide mb-4">{service.title}</h1>
          <p className="text-navy-200 text-lg max-w-2xl mb-6">{service.heroDesc}</p>
          <div className="flex flex-wrap gap-4">
            <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="btn-primary">
              📞 Call {SITE_CONFIG.phone}
            </a>
            <Link href="/checkout" className="btn-outline">
              Book Online →
            </Link>
          </div>
        </div>
      </section>

      {/* Quick stats */}
      <div className="bg-accent text-white py-4 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-3 gap-4 text-center text-sm">
          <div>
            <p className="font-bold text-lg">{service.priceRange}</p>
            <p className="text-white/80 text-xs uppercase tracking-wide">Price Range</p>
          </div>
          <div>
            <p className="font-bold text-lg">{service.duration}</p>
            <p className="text-white/80 text-xs uppercase tracking-wide">Est. Duration</p>
          </div>
          <div>
            <p className="font-bold text-lg">{service.warranty}</p>
            <p className="text-white/80 text-xs uppercase tracking-wide">Warranty</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Common issues */}
            <div>
              <h2 className="font-heading text-2xl font-bold text-navy-900 uppercase tracking-wide mb-4">Common Issues We Fix</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.commonIssues.map((issue) => (
                  <li key={issue} className="flex items-start gap-2 text-steel-700">
                    <span className="text-accent font-bold mt-0.5 flex-shrink-0">✓</span>
                    {issue}
                  </li>
                ))}
              </ul>
            </div>

            {/* What we check */}
            <div>
              <h2 className="font-heading text-2xl font-bold text-navy-900 uppercase tracking-wide mb-4">Our {service.title} Process</h2>
              <div className="space-y-3">
                {service.whatWeCheck.map((item, idx) => (
                  <div key={item} className="flex items-start gap-3 p-3 bg-steel-50 rounded-lg">
                    <span className="flex-shrink-0 w-7 h-7 bg-navy-900 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {idx + 1}
                    </span>
                    <span className="text-steel-700 pt-0.5">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs */}
            <div>
              <h2 className="font-heading text-2xl font-bold text-navy-900 uppercase tracking-wide mb-4">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {service.faqs.map(({ q, a }) => (
                  <div key={q} className="border border-steel-200 rounded-lg overflow-hidden">
                    <div className="bg-navy-900 text-white px-5 py-3 font-semibold text-sm">{q}</div>
                    <div className="px-5 py-4 text-steel-600 text-sm leading-relaxed">{a}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* CTA card */}
            <div className="bg-navy-900 text-white rounded-xl p-6">
              <h3 className="font-heading font-bold text-xl uppercase mb-3">Ready to Book?</h3>
              <p className="text-navy-200 text-sm mb-4">Same-day service available. Call now or book online.</p>
              <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="btn-primary w-full justify-center mb-3">
                📞 {SITE_CONFIG.phone}
              </a>
              <Link href="/checkout" className="btn-outline w-full justify-center text-sm">
                Book Online
              </Link>
            </div>

            {/* Hours */}
            <div className="card">
              <h3 className="font-heading font-bold text-navy-900 uppercase tracking-wide mb-3">Hours</h3>
              <div className="space-y-2 text-sm text-steel-600">
                <p>{SITE_CONFIG.hours.weekday}</p>
                <p>{SITE_CONFIG.hours.saturday}</p>
                <p className="text-accent font-semibold">{SITE_CONFIG.hours.emergency}</p>
              </div>
            </div>

            {/* Trust badges */}
            <div className="card">
              <h3 className="font-heading font-bold text-navy-900 uppercase tracking-wide mb-3">Our Promise</h3>
              <ul className="space-y-2">
                {[
                  '🎖️ Veteran-Owned',
                  '✅ Licensed & Insured',
                  '💰 Upfront Pricing',
                  '⚡ Same-Day Service',
                  '🛡️ 1-Year Warranty',
                ].map((item) => (
                  <li key={item} className="text-sm text-steel-600">{item}</li>
                ))}
              </ul>
            </div>

            {/* Other services */}
            <div className="card">
              <h3 className="font-heading font-bold text-navy-900 uppercase tracking-wide mb-3">Other Services</h3>
              <ul className="space-y-2">
                {[
                  { href: '/services/spring-repair', label: 'Spring Repair' },
                  { href: '/services/opener-repair', label: 'Opener Service' },
                  { href: '/services/emergency-repair', label: '24/7 Emergency' },
                  { href: '/services/new-installation', label: 'New Installation' },
                  { href: '/services/maintenance', label: 'Maintenance Plans' },
                ]
                  .filter((s) => s.href !== `/services/${service.slug}`)
                  .map(({ href, label }) => (
                    <li key={href}>
                      <Link href={href} className="text-sm text-navy-700 hover:text-accent transition-colors">
                        → {label}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

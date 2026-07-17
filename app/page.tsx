import Link from 'next/link';
import Image from 'next/image';
import { SITE_CONFIG } from '@/lib/config';
import WavingFlag from '@/components/WavingFlag';

const SERVICES = [
  {
    href: '/services/garage-door-repair',
    icon: '🔧',
    title: 'Garage Door Repair',
    desc: 'Fast diagnosis and lasting repairs for all door brands and models.',
    price: 'From $125',
    image: '/images/services/garage-door-repair.jpg',
  },
  {
    href: '/services/spring-repair',
    icon: '🌀',
    title: 'Spring Repair & Replacement',
    desc: 'Torsion and extension springs replaced safely by certified technicians.',
    price: 'From $200',
    image: '/images/services/spring-repair.jpg',
  },
  {
    href: '/services/opener-repair',
    icon: '⚙️',
    title: 'Opener Repair & Installation',
    desc: 'All brands — LiftMaster, Chamberlain, Genie, and more.',
    price: 'From $150',
    image: '/images/services/opener-repair.jpg',
  },
  {
    href: '/services/panel-replacement',
    icon: '🔲',
    title: 'Panel Replacement',
    desc: 'Restore curb appeal with precision-matched panel replacements.',
    price: 'From $250',
    image: '/images/services/panel-replacement.jpg',
  },
  {
    href: '/services/cable-repair',
    icon: '🪢',
    title: 'Cable Repair',
    desc: 'Broken cables cause dangerous imbalance — we fix them fast.',
    price: 'From $150',
    image: '/images/services/cable-repair.jpg',
  },
  {
    href: '/services/emergency-repair',
    icon: '🚨',
    title: '24/7 Emergency Repair',
    desc: 'Stuck door? Car trapped? We respond day, night, weekends, holidays.',
    price: 'Call for pricing',
    image: '/images/services/emergency-repair.jpg',
  },
  {
    href: '/services/new-installation',
    icon: '🏗️',
    title: 'New Door Installation',
    desc: 'Single, double, custom, and insulated garage doors installed right.',
    price: 'From $800',
    image: '/images/services/new-installation.jpg',
  },
  {
    href: '/services/maintenance',
    icon: '🛡️',
    title: 'Maintenance Plans',
    desc: 'Annual tune-ups to catch problems before they become emergencies.',
    price: 'From $99/year',
    image: '/images/services/maintenance.jpg',
  },
];

const TESTIMONIALS = [
  {
    name: 'Michael R.',
    city: 'Arlington, TX',
    stars: 5,
    text: 'Spring broke at 7pm on a Friday. They were at my house within 2 hours, fixed it, and the price was exactly what they quoted. Will call them every time.',
  },
  {
    name: 'Sandra K.',
    city: 'Grand Prairie, TX',
    stars: 5,
    text: 'Veteran-owned and it shows. Punctual, professional, no upsells. They fixed my opener in 45 minutes and even lubed the whole door for free.',
  },
  {
    name: 'James T.',
    city: 'Irving, TX',
    stars: 5,
    text: 'Had three companies quote me on a new door installation. These guys were honest about what I needed and came in $400 under the other quotes. Excellent work.',
  },
];

const WHY_US = [
  { icon: '🎖️', title: 'Veteran-Owned', desc: 'Military discipline means we show up on time, do the job right, and treat your home with respect.' },
  { icon: '⚡', title: 'Same-Day Service', desc: 'We know a broken garage door disrupts your day. Most calls are handled the same day you call.' },
  { icon: '💰', title: 'Upfront Pricing', desc: 'No surprises. We quote the full price before any work begins — and we stick to it.' },
  { icon: '✅', title: 'Licensed & Insured', desc: 'Fully licensed, bonded, and insured for residential and commercial work in Texas.' },
  { icon: '🔑', title: 'All Brands', desc: 'We work on every major garage door and opener brand — nothing is out of scope.' },
  { icon: '🛡️', title: '1-Year Warranty', desc: 'All parts and labor are backed by our 1-year satisfaction guarantee.' },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        {/* Waving US flag — very subtle patriotic texture behind the hero photo */}
        <div className="absolute inset-0">
          <WavingFlag className="w-full h-full opacity-5" />
        </div>
        <div className="absolute inset-0">
          <Image
            src="/images/generated/homepage-hero.jpg"
            alt="Professional garage door"
            fill
            className="object-cover opacity-50"
            priority
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/40 text-accent-light px-4 py-2 rounded-full text-sm font-semibold mb-6">
              🎖️ Veteran-Owned &amp; Operated
            </div>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-wide leading-tight mb-6">
              Garage Door<br />
              <span className="text-accent">Experts</span> You<br />
              Can Trust
            </h1>
            <p className="text-xl text-navy-200 mb-8 max-w-2xl">
              Fast, honest, and done right the first time. Serving {SITE_CONFIG.serviceArea} with same-day service, 24/7 emergency response, and upfront pricing.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="btn-primary text-lg px-8 py-4">
                <PhoneIcon />
                {SITE_CONFIG.phone}
              </a>
              <Link href="/checkout" className="btn-outline text-lg px-8 py-4">
                Book Online →
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-navy-300">
              <span className="flex items-center gap-1">✅ Licensed &amp; Insured</span>
              <span className="flex items-center gap-1">✅ Same-Day Available</span>
              <span className="flex items-center gap-1">✅ 1-Year Warranty</span>
              <span className="flex items-center gap-1">✅ Free Estimates</span>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency banner */}
      <div className="emergency-banner">
        🚨 Garage door emergency? We respond 24/7 —{' '}
        <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="underline font-bold ml-1">
          Call {SITE_CONFIG.phone} now
        </a>
      </div>

      {/* Services grid */}
      <section className="py-20 px-4 bg-steel-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title mb-4">Our Services</h2>
            <p className="section-subtitle mx-auto">
              From emergency repairs to complete new installations, we handle everything your garage door needs.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="card group hover:-translate-y-1 transition-transform duration-200 relative overflow-hidden"
                style={{ backgroundImage: `url('${service.image}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
              >
                <div className="absolute inset-0 bg-navy-900/75" />
                <div className="relative">
                  <div className="text-4xl mb-3">{service.icon}</div>
                  <h3 className="font-heading font-bold text-white text-lg uppercase tracking-wide mb-2 group-hover:text-accent transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-steel-200 text-sm mb-3">{service.desc}</p>
                  <p className="text-accent font-semibold text-sm">{service.price}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/services" className="btn-secondary">
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title mb-6">Why {SITE_CONFIG.serviceArea} Trusts Us</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {WHY_US.map(({ icon, title, desc }) => (
                  <div key={title} className="flex gap-3">
                    <div className="text-3xl flex-shrink-0">{icon}</div>
                    <div>
                      <h3 className="font-heading font-bold text-navy-900 uppercase tracking-wide text-sm mb-1">{title}</h3>
                      <p className="text-steel-600 text-sm">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/about" className="btn-primary">
                  Our Story →
                </Link>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/images/generated/homepage-secondary.jpg"
                alt="Veteran-owned garage door repair team"
                width={600}
                height={450}
                className="rounded-xl shadow-xl w-full object-cover"
              />
              <div className="absolute -bottom-4 -left-4 bg-accent text-white p-4 rounded-xl shadow-lg">
                <p className="font-heading font-bold text-2xl">2,500+</p>
                <p className="text-sm text-white/80">Happy Customers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase tracking-wide mb-4">
              What Our Customers Say
            </h2>
            <p className="text-navy-300 max-w-2xl mx-auto">
              Real reviews from homeowners across {SITE_CONFIG.serviceArea}.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-navy-800 rounded-xl p-6 border border-navy-700">
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>
                <p className="text-navy-200 text-sm mb-4 leading-relaxed">"{t.text}"</p>
                <div>
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="text-navy-400 text-xs">{t.city}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/testimonials" className="btn-outline">
              Read All Reviews →
            </Link>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 px-4 bg-steel-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="section-title mb-4">Service Areas</h2>
          <p className="section-subtitle mx-auto mb-8">
            Proudly serving homeowners and businesses across {SITE_CONFIG.serviceArea}.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {SITE_CONFIG.serviceAreaCities.map((city) => (
              <span
                key={city}
                className="bg-white border border-steel-200 text-steel-700 px-4 py-2 rounded-full text-sm font-medium shadow-sm"
              >
                📍 {city}
              </span>
            ))}
          </div>
          <Link href="/service-areas" className="btn-secondary">
            Check Your Area →
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-accent text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-wide mb-4">
            Ready to Fix Your Garage Door?
          </h2>
          <p className="text-white/90 text-lg mb-8">
            Call us for a free estimate or book online. Same-day service available in most areas.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="bg-white text-accent font-bold px-8 py-4 rounded-lg hover:bg-steel-100 transition-colors text-lg flex items-center gap-2">
              <PhoneIcon />
              {SITE_CONFIG.phone}
            </a>
            <Link href="/checkout" className="border-2 border-white text-white font-bold px-8 py-4 rounded-lg hover:bg-white/10 transition-colors text-lg">
              Book Online →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function PhoneIcon() {
  return (
    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}

import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { getAllServices } from '@/lib/services';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Garage Door Services',
  description: `Complete garage door services in ${SITE_CONFIG.serviceArea}. Repair, installation, spring replacement, opener service, and 24/7 emergency repair.`,
};

export default function ServicesPage() {
  const services = getAllServices();
  return (
    <>
      <section className="bg-navy-900 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-3">What We Do</p>
          <h1 className="font-heading text-5xl font-bold uppercase tracking-wide mb-4">Our Services</h1>
          <p className="text-navy-200 text-lg max-w-2xl">
            From emergency repairs to complete new door installations, we have the expertise, parts, and tools to handle any garage door job in {SITE_CONFIG.serviceArea}.
          </p>
        </div>
      </section>

      <section className="py-20 px-4 bg-steel-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`} className="card group overflow-hidden p-0 hover:-translate-y-1 transition-transform duration-200">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h2 className="font-heading font-bold text-navy-900 text-xl uppercase tracking-wide mb-2 group-hover:text-accent transition-colors">
                  {service.title}
                </h2>
                <p className="text-steel-600 text-sm mb-4">{service.shortDesc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-accent font-semibold text-sm">{service.priceRange}</span>
                  <span className="text-navy-700 font-semibold text-sm">Learn More →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="py-16 px-4 bg-accent text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-heading text-3xl font-bold uppercase tracking-wide mb-4">Not Sure What You Need?</h2>
          <p className="text-white/90 mb-6">Call us — we\'ll diagnose the issue over the phone or schedule a free estimate visit.</p>
          <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="bg-white text-accent font-bold px-8 py-4 rounded-lg hover:bg-steel-100 transition-colors inline-flex items-center gap-2 text-lg">
            📞 {SITE_CONFIG.phone}
          </a>
        </div>
      </section>
    </>
  );
}

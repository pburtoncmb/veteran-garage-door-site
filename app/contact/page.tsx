import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: `Contact ${SITE_CONFIG.name} for garage door repair in ${SITE_CONFIG.serviceArea}. Call ${SITE_CONFIG.phone} or use our contact form.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy-900 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-heading text-5xl font-bold uppercase tracking-wide mb-4">Contact Us</h1>
          <p className="text-navy-200 text-lg max-w-2xl">
            Ready to schedule service or have a question? We respond fast — usually within the hour during business hours.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <h2 className="font-heading text-2xl font-bold text-navy-900 uppercase tracking-wide mb-6">Send Us a Message</h2>
            <form action="/api/contact" method="POST" className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-steel-700 mb-1">Full Name *</label>
                  <input
                    type="text" id="name" name="name" required
                    className="w-full border border-steel-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy-700"
                    placeholder="John Smith"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-steel-700 mb-1">Phone Number *</label>
                  <input
                    type="tel" id="phone" name="phone" required
                    className="w-full border border-steel-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy-700"
                    placeholder="(555) 000-0000"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-steel-700 mb-1">Email Address</label>
                <input
                  type="email" id="email" name="email"
                  className="w-full border border-steel-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy-700"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-steel-700 mb-1">Service Needed *</label>
                <select
                  id="service" name="service" required
                  className="w-full border border-steel-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy-700"
                >
                  <option value="">Select a service...</option>
                  <option>Garage Door Repair</option>
                  <option>Spring Repair / Replacement</option>
                  <option>Opener Repair / Installation</option>
                  <option>Panel Replacement</option>
                  <option>Cable Repair</option>
                  <option>Emergency Repair</option>
                  <option>New Door Installation</option>
                  <option>Maintenance / Tune-Up</option>
                  <option>Not Sure — Need Diagnosis</option>
                </select>
              </div>
              <div>
                <label htmlFor="city" className="block text-sm font-semibold text-steel-700 mb-1">Your City *</label>
                <select
                  id="city" name="city" required
                  className="w-full border border-steel-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy-700"
                >
                  <option value="">Select your city...</option>
                  {SITE_CONFIG.serviceAreaCities.map((city) => (
                    <option key={city}>{city}</option>
                  ))}
                  <option>Other (please mention in message)</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-steel-700 mb-1">Tell Us More</label>
                <textarea
                  id="message" name="message" rows={4}
                  className="w-full border border-steel-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy-700 resize-none"
                  placeholder="Describe the issue — when it started, any sounds or symptoms..."
                />
              </div>
              <button type="submit" className="btn-primary w-full justify-center text-base py-3">
                Send Message →
              </button>
              <p className="text-xs text-steel-500 text-center">
                We respond within 1 hour during business hours. For emergencies, call us directly.
              </p>
            </form>
          </div>

          {/* Contact info */}
          <div className="space-y-8">
            <div>
              <h2 className="font-heading text-2xl font-bold text-navy-900 uppercase tracking-wide mb-6">Contact Information</h2>
              <div className="space-y-4">
                {[
                  {
                    icon: '📞',
                    label: 'Phone',
                    value: SITE_CONFIG.phone,
                    href: `tel:${SITE_CONFIG.phoneRaw}`,
                    sublabel: SITE_CONFIG.hours.emergency,
                  },
                  {
                    icon: '✉️',
                    label: 'Email',
                    value: SITE_CONFIG.email,
                    href: `mailto:${SITE_CONFIG.email}`,
                    sublabel: 'We reply within 1 business hour',
                  },
                  {
                    icon: '📍',
                    label: 'Location',
                    value: `${SITE_CONFIG.address}, ${SITE_CONFIG.city}, ${SITE_CONFIG.state} ${SITE_CONFIG.zip}`,
                    href: undefined,
                    sublabel: `Serving ${SITE_CONFIG.serviceArea}`,
                  },
                ].map(({ icon, label, value, href, sublabel }) => (
                  <div key={label} className="card flex gap-4">
                    <div className="text-3xl flex-shrink-0">{icon}</div>
                    <div>
                      <p className="text-xs text-steel-500 uppercase tracking-wide mb-0.5">{label}</p>
                      {href ? (
                        <a href={href} className="font-semibold text-navy-900 hover:text-accent transition-colors">
                          {value}
                        </a>
                      ) : (
                        <p className="font-semibold text-navy-900">{value}</p>
                      )}
                      <p className="text-steel-500 text-xs mt-0.5">{sublabel}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-heading text-xl font-bold text-navy-900 uppercase tracking-wide mb-4">Business Hours</h3>
              <div className="card space-y-3">
                {Object.values(SITE_CONFIG.hours).map((h) => (
                  <p key={h} className={`text-sm ${h.includes('Emergency') ? 'text-accent font-semibold' : 'text-steel-700'}`}>{h}</p>
                ))}
              </div>
            </div>

            <div className="card bg-accent/5 border-accent/20">
              <p className="font-heading font-bold text-navy-900 uppercase tracking-wide mb-2">🚨 Have an Emergency?</p>
              <p className="text-steel-600 text-sm mb-3">Don't wait for a form response. Call us directly for immediate assistance.</p>
              <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="btn-primary w-full justify-center">
                Call {SITE_CONFIG.phone} Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

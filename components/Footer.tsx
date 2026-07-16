import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/config';

const SERVICE_LINKS = [
  { href: '/services/garage-door-repair', label: 'Garage Door Repair' },
  { href: '/services/spring-repair', label: 'Spring Repair' },
  { href: '/services/opener-repair', label: 'Opener Repair & Install' },
  { href: '/services/panel-replacement', label: 'Panel Replacement' },
  { href: '/services/cable-repair', label: 'Cable Repair' },
  { href: '/services/emergency-repair', label: '24/7 Emergency Repair' },
  { href: '/services/new-installation', label: 'New Door Installation' },
  { href: '/services/maintenance', label: 'Maintenance Plans' },
];

const COMPANY_LINKS = [
  { href: '/about', label: 'About Us' },
  { href: '/gallery', label: 'Photo Gallery' },
  { href: '/testimonials', label: 'Customer Reviews' },
  { href: '/blog', label: 'Blog & Tips' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact Us' },
  { href: '/checkout', label: 'Book a Service' },
];

export function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      {/* Emergency CTA */}
      <div className="bg-accent py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-heading text-2xl font-bold uppercase tracking-wide">
              Garage Door Emergency?
            </p>
            <p className="text-white/90 text-sm">We respond fast — 24/7, including weekends and holidays.</p>
          </div>
          <a
            href={`tel:${SITE_CONFIG.phoneRaw}`}
            className="flex items-center gap-2 bg-white text-accent font-bold px-6 py-3 rounded-lg hover:bg-steel-100 transition-colors text-lg"
          >
            <PhoneIcon />
            {SITE_CONFIG.phone}
          </a>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="lg:col-span-1">
          <p className="font-heading font-bold text-xl uppercase tracking-wide mb-2">
            {SITE_CONFIG.name}
          </p>
          <p className="text-navy-200 text-sm mb-4">{SITE_CONFIG.tagline}</p>
          <div className="space-y-2 text-sm text-navy-300">
            <p>{SITE_CONFIG.address}</p>
            <p>{SITE_CONFIG.city}, {SITE_CONFIG.state} {SITE_CONFIG.zip}</p>
            <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="hover:text-white block transition-colors">
              {SITE_CONFIG.phone}
            </a>
            <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white block transition-colors">
              {SITE_CONFIG.email}
            </a>
          </div>
          <div className="mt-4 space-y-1 text-sm text-navy-300">
            <p>{SITE_CONFIG.hours.weekday}</p>
            <p>{SITE_CONFIG.hours.saturday}</p>
            <p className="text-accent font-semibold">{SITE_CONFIG.hours.emergency}</p>
          </div>
        </div>

        {/* Services */}
        <div>
          <p className="font-heading font-semibold uppercase tracking-wide mb-4 text-white">Services</p>
          <ul className="space-y-2">
            {SERVICE_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="text-navy-300 hover:text-white text-sm transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <p className="font-heading font-semibold uppercase tracking-wide mb-4 text-white">Company</p>
          <ul className="space-y-2">
            {COMPANY_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="text-navy-300 hover:text-white text-sm transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Trust */}
        <div>
          <p className="font-heading font-semibold uppercase tracking-wide mb-4 text-white">Why Choose Us</p>
          <ul className="space-y-3">
            {[
              { icon: '🎖️', text: 'Veteran-Owned & Operated' },
              { icon: '✅', text: 'Licensed & Fully Insured' },
              { icon: '⚡', text: 'Same-Day Service Available' },
              { icon: '💯', text: '100% Satisfaction Guarantee' },
              { icon: '🛡️', text: 'Bonded for Your Protection' },
              { icon: '📍', text: `Serving ${SITE_CONFIG.serviceArea}` },
            ].map(({ icon, text }) => (
              <li key={text} className="flex items-start gap-2 text-sm text-navy-300">
                <span className="flex-shrink-0 mt-0.5">{icon}</span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 p-3 bg-navy-800 rounded-lg border border-navy-700">
            <p className="text-xs text-navy-400 uppercase tracking-wide mb-1">License</p>
            <p className="text-sm text-navy-200 font-mono">{SITE_CONFIG.licenseNumber}</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-navy-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-navy-400">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function PhoneIcon() {
  return (
    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}

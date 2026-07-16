import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: 'About Us — Veteran-Owned Garage Door Repair',
  description: `Learn about ${SITE_CONFIG.name} — a veteran-owned garage door company serving ${SITE_CONFIG.serviceArea} with honest, professional service.`,
};

const TEAM = [
  {
    name: 'Owner (Placeholder)',
    role: 'Owner & Lead Technician',
    bio: 'Army veteran with 12 years of service. Founded this company on the values learned in uniform: discipline, integrity, and getting the job done right the first time.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
  },
  {
    name: 'Tech Name (Placeholder)',
    role: 'Senior Technician',
    bio: '8 years in residential and commercial garage door service. Certified in all major opener brands and specializes in complex spring system repairs.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
  },
  {
    name: 'Tech Name (Placeholder)',
    role: 'Installation Specialist',
    bio: '5 years installing and servicing garage doors across the DFW area. Known for clean installs and attention to detail that customers notice.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80',
  },
];

const VALUES = [
  { icon: '🎖️', title: 'Military Discipline', desc: 'We show up on time, every time. No-shows and excuses don\'t exist in our vocabulary.' },
  { icon: '🤝', title: 'Radical Honesty', desc: 'We tell you exactly what\'s wrong and what it will cost — before we start. No surprise bills.' },
  { icon: '⚡', title: 'Urgency', desc: 'A broken garage door disrupts your life. We treat it with the urgency it deserves.' },
  { icon: '🛡️', title: 'Stand Behind Our Work', desc: 'Every job is backed by our 1-year parts and labor warranty. If something goes wrong, we fix it.' },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy-900 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-3">Our Story</p>
            <h1 className="font-heading text-5xl font-bold uppercase tracking-wide mb-6">Built on Service. Driven by Honor.</h1>
            <p className="text-navy-200 text-lg mb-4">
              After serving our country, we came home and started {SITE_CONFIG.name} with one goal: bring the same integrity, discipline, and reliability we learned in uniform to every job.
            </p>
            <p className="text-navy-300 mb-6">
              We got tired of seeing homeowners ripped off by companies that overcharge, show up late, or do shoddy work. Every veteran knows: if a job is worth doing, it\'s worth doing right.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="btn-primary">
                📞 {SITE_CONFIG.phone}
              </a>
              <Link href="/contact" className="btn-outline">
                Get in Touch
              </Link>
            </div>
          </div>
          <div className="relative">
            <Image
              src="https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800&q=80"
              alt="Veteran garage door team"
              width={600}
              height={450}
              className="rounded-xl shadow-xl w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-accent text-white py-10 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: '2,500+', label: 'Jobs Completed' },
            { value: '4.9★', label: 'Average Rating' },
            { value: '24/7', label: 'Emergency Response' },
            { value: '1 Year', label: 'Parts & Labor Warranty' },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="font-heading text-3xl font-bold">{value}</p>
              <p className="text-white/80 text-sm uppercase tracking-wide">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title mb-4">Our Values</h2>
            <p className="section-subtitle mx-auto">These aren\'t marketing words. They\'re how we run every call, every day.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ icon, title, desc }) => (
              <div key={title} className="text-center card">
                <div className="text-5xl mb-4">{icon}</div>
                <h3 className="font-heading font-bold text-navy-900 uppercase tracking-wide mb-2">{title}</h3>
                <p className="text-steel-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4 bg-steel-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title mb-4">Meet the Team</h2>
            <p className="section-subtitle mx-auto">Every technician is background-checked, certified, and passionate about doing quality work.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM.map((member) => (
              <div key={member.name} className="card text-center">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={120}
                  height={120}
                  className="w-28 h-28 rounded-full object-cover mx-auto mb-4"
                />
                <h3 className="font-heading font-bold text-navy-900 uppercase tracking-wide">{member.name}</h3>
                <p className="text-accent text-sm font-semibold mb-3">{member.role}</p>
                <p className="text-steel-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16 px-4 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-heading text-3xl font-bold uppercase tracking-wide mb-4">Credentials & Licensing</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="text-center p-6 bg-navy-800 rounded-xl border border-navy-700">
              <p className="text-3xl mb-2">🏛️</p>
              <p className="font-bold text-white">State Licensed</p>
              <p className="text-navy-400 text-sm font-mono mt-1">{SITE_CONFIG.licenseNumber}</p>
            </div>
            <div className="text-center p-6 bg-navy-800 rounded-xl border border-navy-700">
              <p className="text-3xl mb-2">🛡️</p>
              <p className="font-bold text-white">Fully Insured</p>
              <p className="text-navy-400 text-sm mt-1">$1M General Liability</p>
            </div>
            <div className="text-center p-6 bg-navy-800 rounded-xl border border-navy-700">
              <p className="text-3xl mb-2">🎖️</p>
              <p className="font-bold text-white">Veteran-Owned</p>
              <p className="text-navy-400 text-sm mt-1">SDVOSB Certified</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

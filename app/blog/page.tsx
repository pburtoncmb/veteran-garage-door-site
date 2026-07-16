import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Blog — Garage Door Tips & Advice',
  description: `Garage door maintenance tips, repair guides, and homeowner advice from the experts at ${SITE_CONFIG.name}.`,
};

const POSTS = [
  {
    slug: 'how-to-know-if-garage-door-spring-is-broken',
    title: '5 Clear Signs Your Garage Door Spring Is Broken',
    excerpt: 'A broken spring is one of the most common garage door failures — and one of the most dangerous to ignore. Here\'s how to spot the warning signs before you end up with a door that won\'t move.',
    image: 'https://images.unsplash.com/photo-1504222490345-c075b4c94588?w=600&q=80',
    category: 'Repairs',
    date: 'July 2026',
    readTime: '4 min read',
  },
  {
    slug: 'best-garage-door-opener-2026',
    title: 'Best Garage Door Openers in 2026 (Expert Picks)',
    excerpt: 'Belt drive, chain drive, or smart opener? We install them all. Here\'s our honest breakdown of which opener works best for different garage types and budgets.',
    image: 'https://images.unsplash.com/photo-1566836610593-62b4c3f7f99e?w=600&q=80',
    category: 'Openers',
    date: 'June 2026',
    readTime: '6 min read',
  },
  {
    slug: 'garage-door-maintenance-checklist',
    title: 'The Homeowner\'s Annual Garage Door Maintenance Checklist',
    excerpt: 'Most garage door failures are preventable. This 10-step checklist covers everything you should inspect and do once a year to keep your door running safely for decades.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80',
    category: 'Maintenance',
    date: 'May 2026',
    readTime: '5 min read',
  },
  {
    slug: 'garage-door-insulation-texas-heat',
    title: 'Does Garage Door Insulation Matter in Texas? Yes. Here\'s Why.',
    excerpt: 'The Texas heat can turn your garage into an oven and drive up your energy bills. We break down how insulated garage doors work, what R-values mean, and whether the upgrade is worth it in DFW.',
    image: 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=600&q=80',
    category: 'Installation',
    date: 'April 2026',
    readTime: '5 min read',
  },
  {
    slug: 'why-garage-door-wont-close',
    title: 'Why Won\'t My Garage Door Close? 7 Causes & Fixes',
    excerpt: 'If your garage door opens but won\'t close — or reverses before it closes — there are 7 likely culprits. Most are simple fixes. Here\'s how to diagnose the issue step by step.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    category: 'Troubleshooting',
    date: 'March 2026',
    readTime: '4 min read',
  },
  {
    slug: 'how-long-do-garage-doors-last',
    title: 'How Long Does a Garage Door Last? (And When to Replace vs. Repair)',
    excerpt: 'The average garage door lasts 15–30 years — but that depends heavily on material, maintenance, and use. Here\'s how to know whether you should repair your door or invest in a replacement.',
    image: 'https://images.unsplash.com/photo-1570129477492-45c003dc37c2?w=600&q=80',
    category: 'Homeowner Tips',
    date: 'February 2026',
    readTime: '5 min read',
  },
];

export default function BlogPage() {
  return (
    <>
      <section className="bg-navy-900 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-heading text-5xl font-bold uppercase tracking-wide mb-4">Garage Door Tips & Advice</h1>
          <p className="text-navy-200 text-lg max-w-2xl">
            Practical advice from certified garage door technicians. Learn how to extend the life of your door, spot problems early, and know when to call a pro.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {POSTS.map((post) => (
            <article key={post.slug} className="card p-0 overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 bg-navy-900/80 text-white text-xs px-2 py-1 rounded font-semibold">
                  {post.category}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-steel-400 mb-3">
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="font-heading font-bold text-navy-900 uppercase tracking-wide text-base leading-tight mb-3 group-hover:text-accent transition-colors">
                  {post.title}
                </h2>
                <p className="text-steel-600 text-sm leading-relaxed mb-4">{post.excerpt}</p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-accent font-semibold text-sm hover:underline"
                >
                  Read More →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-12 px-4 bg-steel-50 text-center border-t border-steel-200">
        <p className="font-heading text-xl font-bold text-navy-900 uppercase mb-2">Have a Garage Door Question?</p>
        <p className="text-steel-600 mb-4">Call us — we love helping homeowners understand their doors.</p>
        <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="btn-primary">📞 {SITE_CONFIG.phone}</a>
      </section>
    </>
  );
}

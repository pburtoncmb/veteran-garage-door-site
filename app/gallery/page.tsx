import Image from 'next/image';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Photo Gallery — Before & After Garage Door Work',
  description: `See before and after photos from garage door repairs and installations across ${SITE_CONFIG.serviceArea}.`,
};

const GALLERY_ITEMS = [
  { src: 'https://images.unsplash.com/photo-1572204292164-b35ba943fca7?w=600&q=80', label: 'Spring Replacement — Grand Prairie', tag: 'Spring Repair' },
  { src: 'https://images.unsplash.com/photo-1534237710431-e2fc698436d0?w=600&q=80', label: 'New Door Installation — Arlington', tag: 'New Install' },
  { src: 'https://images.unsplash.com/photo-1592595896616-c37162298647?w=600&q=80', label: 'Panel Replacement — Irving', tag: 'Panel' },
  { src: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=600&q=80', label: 'New Double Door — Dallas', tag: 'New Install' },
  { src: 'https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?w=600&q=80', label: 'Opener Upgrade — Mansfield', tag: 'Opener' },
  { src: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80', label: 'Cable & Spring — Duncanville', tag: 'Repair' },
  { src: 'https://images.unsplash.com/photo-1556909172-8c2f041fca1e?w=600&q=80', label: 'Emergency Repair — Cedar Hill', tag: 'Emergency' },
  { src: 'https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=600&q=80', label: 'Annual Tune-Up — Mesquite', tag: 'Maintenance' },
  { src: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&q=80', label: 'Commercial Repair — Garland', tag: 'Commercial' },
];

export default function GalleryPage() {
  return (
    <>
      <section className="bg-navy-900 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-heading text-5xl font-bold uppercase tracking-wide mb-4">Our Work</h1>
          <p className="text-navy-200 text-lg max-w-2xl">
            Real jobs, real results. Browse recent garage door repairs and installations across {SITE_CONFIG.serviceArea}.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_ITEMS.map((item) => (
              <div key={item.label} className="group relative overflow-hidden rounded-xl shadow-md">
                <Image
                  src={item.src}
                  alt={item.label}
                  width={600}
                  height={400}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div>
                    <span className="bg-accent text-white text-xs px-2 py-0.5 rounded-full font-semibold mb-1 block w-fit">{item.tag}</span>
                    <p className="text-white font-semibold text-sm">{item.label}</p>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-navy-900/70 text-white text-xs px-3 py-2 font-medium">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4 bg-steel-50 text-center">
        <h2 className="section-title mb-4">Ready for Your Project?</h2>
        <p className="section-subtitle mx-auto mb-6">Get the same quality work delivered to your home.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="btn-primary">📞 {SITE_CONFIG.phone}</a>
          <Link href="/checkout" className="btn-secondary">Book Online →</Link>
        </div>
      </section>
    </>
  );
}

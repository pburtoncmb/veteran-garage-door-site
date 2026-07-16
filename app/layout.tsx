import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} | ${SITE_CONFIG.serviceArea}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}. Licensed, insured, veteran-owned garage door repair and installation in ${SITE_CONFIG.serviceArea}. 24/7 emergency service. Call ${SITE_CONFIG.phone}.`,
  keywords: ['garage door repair', 'garage door installation', 'spring repair', 'opener repair', SITE_CONFIG.city, SITE_CONFIG.state, 'veteran-owned', '24/7 emergency'],
  openGraph: {
    siteName: SITE_CONFIG.name,
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

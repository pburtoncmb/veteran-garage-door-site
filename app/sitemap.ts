import { MetadataRoute } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://your-domain.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/services',
    '/services/garage-door-repair',
    '/services/spring-repair',
    '/services/opener-repair',
    '/services/panel-replacement',
    '/services/cable-repair',
    '/services/emergency-repair',
    '/services/new-installation',
    '/services/maintenance',
    '/about',
    '/pricing',
    '/gallery',
    '/testimonials',
    '/faq',
    '/contact',
    '/service-areas',
    '/blog',
    '/checkout',
  ];

  return staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1.0 : route.startsWith('/services') ? 0.9 : 0.7,
  }));
}

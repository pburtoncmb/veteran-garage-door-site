import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getService } from '@/lib/services';
import { ServicePage } from '@/components/ServicePage';

const SLUG = 'garage-door-repair';

export async function generateMetadata(): Promise<Metadata> {
  const service = getService(SLUG);
  if (!service) return {};
  return {
    title: service.title,
    description: `${service.heroDesc} Call for same-day service.`,
  };
}

export default function Page() {
  const service = getService(SLUG);
  if (!service) notFound();
  return <ServicePage service={service} />;
}

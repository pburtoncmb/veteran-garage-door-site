import { NextResponse } from 'next/server';
import { createPublicClient } from '@/lib/supabase-server';
import { SITE_CONFIG } from '@/lib/config';

// Fallback shape from static config
const STATIC_FALLBACK = SITE_CONFIG.serviceTiers.map((t) => ({
  id: t.id,
  name: t.name,
  description: t.description,
  price_display: t.price,
  frequency: t.frequency === 'Annual' ? 'recurring' : 'one_time',
  features: [...t.features],
  popular: t.popular,
  flowglad_price_slug: t.flowgladPriceSlug,
  enabled: true,
  sort_order: 0,
}));

export async function GET() {
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from('site_services')
      .select('id, name, description, price_display, frequency, features, popular, flowglad_price_slug, sort_order')
      .eq('site_id', 'veteran-garage-door')
      .eq('enabled', true)
      .order('sort_order', { ascending: true });

    if (error || !data?.length) {
      return NextResponse.json({ services: STATIC_FALLBACK, source: 'fallback' });
    }

    return NextResponse.json({ services: data, source: 'db' });
  } catch {
    return NextResponse.json({ services: STATIC_FALLBACK, source: 'fallback' });
  }
}

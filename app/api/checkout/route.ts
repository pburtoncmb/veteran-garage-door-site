import { NextRequest, NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/config';

const FLOWGLAD_API = 'https://app.flowglad.com/api/v1';

// Static catalog from config — still used as fallback when `tier` is passed
const tierToPriceSlug = Object.fromEntries(
  SITE_CONFIG.serviceTiers.map((t) => [t.id, t.flowgladPriceSlug] as const)
);

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body = await req.json() as {
      priceSlug?: string;
      tier?: string;
      email?: string;
      businessName?: string;
      successUrl?: string;
      cancelUrl?: string;
    };

    const apiKey = process.env.FLOWGLAD_SECRET_KEY ?? '';
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';

    // DB-driven path: priceSlug passed directly from the admin-managed checkout page
    // Static-config path: tier ID passed (backward compat)
    let slug = body.priceSlug ?? '';
    if (!slug && body.tier) {
      slug = tierToPriceSlug[body.tier] ?? '';
    }

    if (!slug) {
      return NextResponse.json(
        { error: 'No valid service selected. Please choose a service and try again.' },
        { status: 400 }
      );
    }

    const res = await fetch(`${FLOWGLAD_API}/checkout-sessions`, {
      method: 'POST',
      headers: { Authorization: apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        checkoutSession: {
          type: 'product',
          priceSlug: slug,
          successUrl: body.successUrl ?? `${baseUrl}/checkout?status=success`,
          cancelUrl: body.cancelUrl ?? `${baseUrl}/checkout`,
          anonymous: true,
          ...(body.email ? { customerEmail: body.email } : {}),
          ...(body.businessName ? { outputMetadata: { businessName: body.businessName } } : {}),
        },
      }),
    });

    const rawText = await res.text();
    let data: Record<string, unknown>;
    try {
      data = JSON.parse(rawText) as Record<string, unknown>;
    } catch {
      return NextResponse.json({ error: `Payment service error (${res.status})` }, { status: 502 });
    }

    if (!res.ok) {
      const e = data.error;
      const msg = Array.isArray(e)
        ? (e as { message?: string }[]).map((x) => x.message ?? '').join('; ')
        : String(data.error ?? 'Failed');
      return NextResponse.json({ error: msg }, { status: res.status });
    }

    return NextResponse.json({
      checkoutUrl: (data as { url?: string }).url,
      sessionId: (data.checkoutSession as Record<string, unknown> | undefined)?.id,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

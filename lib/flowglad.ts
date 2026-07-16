// Inline Flowglad integration (copied from @ifos/flowglad-integration)
// This avoids the monorepo workspace dependency for standalone deployment.
// If deploying within the IDEAfactoryOS monorepo, replace these imports
// with: import { createCheckoutHandler, createWebhookHandler } from '@ifos/flowglad-integration';

import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { createHmac, timingSafeEqual } from 'node:crypto';

export interface CheckoutEventData {
  checkoutId: string;
  customerEmail: string;
  priceSlug: string;
  amount: number;
  metadata: Record<string, unknown>;
  raw: unknown;
}

export interface SubscriptionEventData {
  customerEmail: string;
  status: string;
  priceSlug?: string;
  raw: unknown;
}

export interface PaymentEventData {
  customerEmail: string;
  amount?: number;
  succeeded: boolean;
  raw: unknown;
}

export interface FlowgladCatalog {
  tierToPriceSlug: Record<string, string>;
  tierToType: Record<string, 'product' | 'subscription'>;
}

export interface FlowgladConfig {
  apiKey: string;
  webhookSecret: string;
  catalog: FlowgladCatalog;
  baseUrl: string;
  businessEmail: string;
  hooks: {
    onCheckoutCompleted: (data: CheckoutEventData) => Promise<void>;
    onSubscriptionEvent: (event: string, data: SubscriptionEventData) => Promise<void>;
    onPaymentSucceeded?: (data: PaymentEventData) => Promise<void>;
  };
}

const FLOWGLAD_API = 'https://app.flowglad.com/api/v1';
const SVIX_TOLERANCE_S = 300;

function verifySvix(rawBody: string, id: string, ts: string, sig: string, secret: string) {
  const tsNum = Number.parseInt(ts, 10);
  if (Number.isNaN(tsNum)) return false;
  const now = Math.floor(Date.now() / 1000);
  if (Math.abs(now - tsNum) > SVIX_TOLERANCE_S) return false;
  const toSign = `${id}.${ts}.${rawBody}`;
  const key = secret.startsWith('whsec_')
    ? Buffer.from(secret.slice(6), 'base64')
    : Buffer.from(secret);
  const expected = Buffer.from(createHmac('sha256', key).update(toSign).digest('base64'), 'base64');
  return sig.trim().split(/\s+/).flatMap((p) => {
    const [v, s] = p.split(',');
    return v === 'v1' && s ? [s] : [];
  }).some((s) => {
    try {
      const b = Buffer.from(s, 'base64');
      return b.length === expected.length && timingSafeEqual(b, expected);
    } catch { return false; }
  });
}

export function createCheckoutHandler(config: FlowgladConfig) {
  return async function handler(req: NextRequest): Promise<NextResponse> {
    try {
      const body = await req.json() as {
        tier?: string; billingPeriod?: string; email?: string;
        businessName?: string; sessionId?: string; successUrl?: string; cancelUrl?: string;
      };
      const { tier, billingPeriod, email, businessName, sessionId, successUrl, cancelUrl } = body;
      if (!tier || !config.catalog.tierToPriceSlug[tier]) {
        return NextResponse.json({ error: `Invalid tier. Valid: ${Object.keys(config.catalog.tierToPriceSlug).join(', ')}` }, { status: 400 });
      }
      const tierType = config.catalog.tierToType[tier] ?? 'product';
      const isAnnual = billingPeriod === 'annual' && tierType === 'subscription';
      const slug = isAnnual ? `${config.catalog.tierToPriceSlug[tier]}-annual` : config.catalog.tierToPriceSlug[tier];
      const res = await fetch(`${FLOWGLAD_API}/checkout-sessions`, {
        method: 'POST',
        headers: { Authorization: config.apiKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          checkoutSession: {
            type: tierType, priceSlug: slug,
            successUrl: successUrl ?? `${config.baseUrl}/checkout?status=success&tier=${tier}`,
            cancelUrl: cancelUrl ?? `${config.baseUrl}/checkout?tier=${tier}&session=${sessionId ?? ''}`,
            anonymous: true,
            ...(email ? { customerEmail: email } : {}),
            ...(businessName ? { outputMetadata: { businessName, sessionId } } : {}),
          },
        }),
      });
      const rawText = await res.text();
      let data: Record<string, unknown>;
      try { data = JSON.parse(rawText) as Record<string, unknown>; }
      catch { return NextResponse.json({ error: `Payment service error (${res.status})` }, { status: 502 }); }
      if (!res.ok) {
        const e = data.error;
        return NextResponse.json({ error: Array.isArray(e) ? (e as {message?:string}[]).map(x=>x.message??'').join('; ') : String(data.error ?? 'Failed') }, { status: res.status });
      }
      return NextResponse.json({ checkoutUrl: (data as {url?:string}).url, sessionId: (data.checkoutSession as Record<string,unknown>|undefined)?.id });
    } catch (err) {
      return NextResponse.json({ error: err instanceof Error ? err.message : 'Unknown error' }, { status: 500 });
    }
  };
}

export function createWebhookHandler(config: FlowgladConfig) {
  return async function handler(req: NextRequest): Promise<NextResponse> {
    try {
      const rawBody = await req.text();
      if (config.webhookSecret) {
        const id = req.headers.get('svix-id') ?? '';
        const ts = req.headers.get('svix-timestamp') ?? '';
        const sig = req.headers.get('svix-signature') ?? '';
        if (!id || !ts || !sig) return NextResponse.json({ error: 'Missing signature headers' }, { status: 401 });
        if (!verifySvix(rawBody, id, ts, sig, config.webhookSecret)) return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
      }
      const payload = JSON.parse(rawBody) as Record<string, unknown>;
      const eventType = String(payload.event ?? payload.type ?? '');
      const rawData = (payload.data ?? payload) as Record<string, unknown>;
      switch (eventType) {
        case 'purchase.completed':
        case 'checkout.session.completed':
        case 'checkout_session.completed': {
          const s = ((rawData.checkoutSession ?? rawData) as Record<string,unknown>);
          const meta = (s.outputMetadata ?? s.metadata ?? {}) as Record<string,unknown>;
          await config.hooks.onCheckoutCompleted({ checkoutId: String(s.id??''), customerEmail: String(s.customerEmail??(s.customer as Record<string,unknown>)?.email??''), priceSlug: String(s.priceSlug??''), amount: Number(s.amount??s.total??0), metadata: meta, raw: rawData });
          break;
        }
        case 'subscription.created':
        case 'subscription.updated':
        case 'subscription.canceled': {
          const s = ((rawData.subscription ?? rawData) as Record<string,unknown>);
          await config.hooks.onSubscriptionEvent(eventType, { customerEmail: String(s.customerEmail??(s.customer as Record<string,unknown>)?.email??''), status: String(s.status??'active'), priceSlug: s.priceSlug as string|undefined, raw: rawData });
          break;
        }
        case 'payment.succeeded':
        case 'payment.failed':
          if (config.hooks.onPaymentSucceeded) await config.hooks.onPaymentSucceeded({ customerEmail: String(rawData.customerEmail??(rawData.customer as Record<string,unknown>)?.email??''), amount: rawData.amount as number|undefined, succeeded: eventType==='payment.succeeded', raw: rawData });
          break;
      }
      return NextResponse.json({ received: true });
    } catch (err) {
      console.error('[flowglad webhook]', err);
      return NextResponse.json({ error: 'Webhook failed' }, { status: 500 });
    }
  };
}

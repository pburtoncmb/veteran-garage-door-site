import { createWebhookHandler } from '@/lib/flowglad';
import { SITE_CONFIG } from '@/lib/config';

const handler = createWebhookHandler({
  apiKey: process.env.FLOWGLAD_SECRET_KEY ?? '',
  webhookSecret: process.env.FLOWGLAD_WEBHOOK_SECRET ?? '',
  catalog: {
    tierToPriceSlug: SITE_CONFIG.flowglad.catalog.tierToPriceSlug,
    tierToType: SITE_CONFIG.flowglad.catalog.tierToType,
  },
  baseUrl: process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000',
  businessEmail: process.env.BUSINESS_NOTIFICATION_EMAIL ?? SITE_CONFIG.email,
  hooks: {
    async onCheckoutCompleted(data) {
      // PLACEHOLDER: Send booking confirmation email, notify tech team, etc.
      console.log('[webhook] checkout completed:', data);
    },
    async onSubscriptionEvent(event, data) {
      console.log('[webhook] subscription event:', event, data);
    },
    async onPaymentSucceeded(data) {
      console.log('[webhook] payment succeeded:', data);
    },
  },
});

export { handler as POST };

import { createCheckoutHandler } from '@/lib/flowglad';
import { SITE_CONFIG } from '@/lib/config';

const handler = createCheckoutHandler({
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
      // PLACEHOLDER: Wire in your booking confirmation logic here.
      // e.g. send a confirmation email, create a booking record, notify the team.
      console.log('[checkout] completed:', data.checkoutId, data.customerEmail, data.priceSlug);
    },
    async onSubscriptionEvent(event, data) {
      console.log('[subscription]', event, data.customerEmail, data.status);
    },
    async onPaymentSucceeded(data) {
      console.log('[payment] succeeded:', data.customerEmail, data.amount);
    },
  },
});

export { handler as POST };

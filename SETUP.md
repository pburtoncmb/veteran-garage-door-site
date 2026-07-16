# Veteran Garage Door — Setup & Deployment Guide

## 1. Customize Your Business Info

Open `lib/config.ts` and replace every `PLACEHOLDER` value with your real business info:

```typescript
// Replace these with your actual values:
name: 'Your Business Name Here',
phone: '(555) YOUR-PHONE',
phoneRaw: '5551234567',
email: 'contact@yourdomain.com',
address: '123 Your Street',
city: 'Your City',
state: 'TX',
zip: '12345',
```

**Do NOT put your real contact info in git if this is a public repo.** Consider using env vars for contact info by adding them to `.env.local`.

## 2. Set Up Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Then fill in your values:

- `FLOWGLAD_SECRET_KEY` — from [app.flowglad.com/settings/developers](https://app.flowglad.com/settings/developers)
- `FLOWGLAD_WEBHOOK_SECRET` — from your Flowglad webhook settings
- `NEXT_PUBLIC_BASE_URL` — your production domain (e.g. `https://yourdomain.com`)
- `BUSINESS_NOTIFICATION_EMAIL` — your email for payment notifications

## 3. Set Up Flowglad Products

In your Flowglad dashboard, create these products/prices with matching slugs:

| Slug | Name | Price | Type |
|------|------|-------|------|
| `service-call-standard` | Service Call | $99 | one-time |
| `spring-repair-standard` | Spring Repair | $249 | one-time |
| `opener-install-standard` | Opener Installation | $399 | one-time |
| `full-service-standard` | Full Service Package | $299 | one-time |

Update `lib/config.ts` → `flowglad.catalog` if you want different slugs or prices.

## 4. Run Locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to see the site.

## 5. Deploy to Vercel

1. Push this folder to a GitHub repo
2. Import the repo in [vercel.com](https://vercel.com)
3. Add all environment variables from `.env.example` in Vercel's Settings → Environment Variables
4. Set `NEXT_PUBLIC_BASE_URL` to your production URL
5. Deploy

## 6. Set Up Flowglad Webhook

After deployment, register your webhook URL in Flowglad:

```
https://your-domain.com/api/webhooks/flowglad
```

Select these events: `checkout.session.completed`, `subscription.created`, `payment.succeeded`

## 7. Wire Booking Confirmations (Optional)

In `app/api/checkout/route.ts`, the `onCheckoutCompleted` hook fires on every successful payment.
Add your notification logic there (email via Resend, SMS via Twilio, etc.):

```typescript
async onCheckoutCompleted(data) {
  // Send confirmation email to customer
  // Notify your team (SMS, email, Slack)
  // Create booking record in your system
}
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage |
| `/services` | All services overview |
| `/services/[slug]` | 8 individual service pages |
| `/about` | Company story & team |
| `/pricing` | Transparent pricing table |
| `/gallery` | Before/after photo gallery |
| `/testimonials` | Customer reviews |
| `/faq` | Frequently asked questions |
| `/contact` | Contact form + info |
| `/service-areas` | Cities served |
| `/blog` | Blog posts |
| `/checkout` | Flowglad service booking |
| `/api/checkout` | Flowglad checkout handler |
| `/api/webhooks/flowglad` | Flowglad webhook receiver |
| `/api/contact` | Contact form handler |

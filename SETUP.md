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

## 3. Configure Your Services & Pricing

Open `lib/config.ts` and find the `serviceTiers` array. For each service you offer, set:

- **`name`** — short service name shown on the booking card
- **`description`** — one sentence of what's included
- **`price`** — what to charge (e.g. `"$99"` or `"From $249"`)
- **`frequency`** — how often customers need it (e.g. `"One-time"`, `"Annual"`)
- **`flowgladPriceSlug`** — must match the price slug you create in Flowglad (see below)

You can add, remove, or reorder tiers — the booking page updates automatically.

**Then, in your Flowglad dashboard**, create a product/price for each tier with a matching slug:

| `flowgladPriceSlug` in config | Name | Price | Type |
|-------------------------------|------|-------|------|
| `service-call-standard` | Service Call | $99 | one-time |
| `spring-repair-standard` | Spring Repair | $249 | one-time |
| `opener-install-standard` | Opener Installation | $399 | one-time |
| `full-service-standard` | Full Service Package | $299 | one-time |

If you change a slug in `lib/config.ts`, update it in your Flowglad dashboard to match.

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

## 8. Set Up Professional Email (Zoho Mail — Free)

Every buyer should have a professional email (`contact@yourdomain.com`) instead of a personal Gmail. Zoho Mail free tier supports up to 5 users on a custom domain at no cost.

**Step-by-step:**

1. **Sign up at [zoho.com/mail](https://www.zoho.com/mail/)** — choose "Free Plan" (5 users, 5GB/user)
2. **Add your domain** — enter the domain your site runs on (e.g. `veterangaragedoorvets.com`)
3. **Verify domain ownership** — Zoho will give you a TXT record to add at your registrar (GoDaddy, Namecheap, Cloudflare, etc.). Takes 5–10 min to propagate.
4. **Add MX records** — Zoho provides 2 MX records to add at your registrar. This routes incoming email to Zoho.
5. **Create your mailbox** — e.g. `contact@yourdomain.com`, `info@yourdomain.com`, or `[yourname]@yourdomain.com`
6. **Update `lib/config.ts`** — replace the placeholder email with your new Zoho address
7. **Set `BUSINESS_NOTIFICATION_EMAIL`** in Vercel env vars to your Zoho address so payment notifications land in your professional inbox

**Total cost:** $0. No credit card required on Zoho's free plan.

**DNS changes required:** Yes — MX records + 1 TXT verification record at your domain registrar. Takes 15–30 minutes total, including propagation.

**Optional — SMTP for outbound forms:** If you want contact form submissions to send from your Zoho address (instead of a transactional provider like Resend), Zoho SMTP is available free:
- Host: `smtp.zoho.com`, Port: `587`, TLS enabled
- Credentials: your Zoho email + app-specific password (generate in Zoho settings)
- Wire into `app/api/contact/route.ts` using Nodemailer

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

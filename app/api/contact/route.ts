import { NextRequest, NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/config';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const name = String(formData.get('name') ?? '').trim();
    const phone = String(formData.get('phone') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const service = String(formData.get('service') ?? '').trim();
    const city = String(formData.get('city') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    if (!name || !phone || !service) {
      return NextResponse.json({ error: 'Name, phone, and service are required.' }, { status: 400 });
    }

    // PLACEHOLDER: Wire your email/CRM notification here.
    // e.g. Resend, SendGrid, or Twilio SMS to the owner's phone.
    console.log('[contact]', { name, phone, email, service, city, message, businessEmail: SITE_CONFIG.email });

    // Redirect to success
    return NextResponse.redirect(new URL('/contact?sent=true', req.url));
  } catch (err) {
    console.error('[contact route]', err);
    return NextResponse.json({ error: 'Failed to submit form.' }, { status: 500 });
  }
}

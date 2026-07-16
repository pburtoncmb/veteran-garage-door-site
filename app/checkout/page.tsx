'use client';

import { useState } from 'react';
import { SITE_CONFIG } from '@/lib/config';

const SERVICE_TIERS = [
  {
    id: 'service-call',
    name: 'Service Call',
    price: '$99',
    description: 'Diagnostic visit. Tech comes out, identifies the issue, provides a full repair quote. Waived if you book the repair with us.',
    features: ['25-point inspection', 'Written diagnosis report', 'Repair quote provided', 'Applied to repair cost'],
    popular: false,
  },
  {
    id: 'spring-repair',
    name: 'Spring Repair',
    price: 'From $249',
    description: 'Spring replacement service including parts, labor, balance test, and follow-up safety check.',
    features: ['Torsion or extension springs', 'Cable inspection included', 'Balance test', '1-year parts & labor warranty'],
    popular: true,
  },
  {
    id: 'opener-install',
    name: 'Opener Install',
    price: 'From $399',
    description: 'New garage door opener installation. Includes haul-away of old unit and full programming.',
    features: ['Belt or chain drive', 'Full programming', 'Safety sensor setup', '1-year labor warranty'],
    popular: false,
  },
  {
    id: 'full-service',
    name: 'Full Service Package',
    price: '$299',
    description: 'Our complete annual maintenance + any needed adjustments. Best value for keeping your door in peak condition year-round.',
    features: ['25-point inspection', 'Full lubrication service', 'Minor adjustments included', 'Priority scheduling for 1 year'],
    popular: false,
  },
];

export default function CheckoutPage() {
  const [selectedTier, setSelectedTier] = useState<string>('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Handle Flowglad redirect
  async function handleCheckout() {
    if (!selectedTier || !email || !name) {
      setError('Please fill in your name, email, and select a service.');
      return;
    }
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tier: selectedTier,
          email,
          businessName: name,
          successUrl: `${window.location.origin}/checkout?status=success&tier=${selectedTier}`,
          cancelUrl: `${window.location.origin}/checkout?tier=${selectedTier}`,
        }),
      });

      const data = await res.json() as { checkoutUrl?: string; error?: string };

      if (!res.ok || data.error) {
        throw new Error(data.error ?? 'Failed to create checkout session.');
      }

      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again or call us.');
      setStatus('error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section className="bg-navy-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-heading text-5xl font-bold uppercase tracking-wide mb-4">Book a Service</h1>
          <p className="text-navy-200 text-lg">
            Select your service below. You'll be redirected to our secure payment page to confirm and pay the deposit.
            Our team will contact you within 1 hour to schedule your appointment.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Service selection */}
          <h2 className="font-heading text-2xl font-bold text-navy-900 uppercase tracking-wide mb-6">
            1. Choose Your Service
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {SERVICE_TIERS.map((tier) => (
              <button
                key={tier.id}
                onClick={() => setSelectedTier(tier.id)}
                className={`text-left border-2 rounded-xl p-5 transition-all ${
                  selectedTier === tier.id
                    ? 'border-accent bg-accent/5'
                    : 'border-steel-200 hover:border-navy-400'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-heading font-bold text-navy-900 uppercase tracking-wide">{tier.name}</p>
                      {tier.popular && (
                        <span className="bg-accent text-white text-xs px-2 py-0.5 rounded-full font-semibold">Most Popular</span>
                      )}
                    </div>
                    <p className="text-accent font-bold text-lg">{tier.price}</p>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-1 ${
                    selectedTier === tier.id ? 'border-accent bg-accent' : 'border-steel-300'
                  }`} />
                </div>
                <p className="text-steel-600 text-sm mb-3">{tier.description}</p>
                <ul className="space-y-1">
                  {tier.features.map((f) => (
                    <li key={f} className="text-xs text-steel-500 flex items-start gap-1">
                      <span className="text-accent font-bold flex-shrink-0">✓</span> {f}
                    </li>
                  ))}
                </ul>
              </button>
            ))}
          </div>

          {/* Contact info */}
          <h2 className="font-heading text-2xl font-bold text-navy-900 uppercase tracking-wide mb-6">
            2. Your Information
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 max-w-lg">
            <div>
              <label htmlFor="checkout-name" className="block text-sm font-semibold text-steel-700 mb-1">Full Name *</label>
              <input
                id="checkout-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-steel-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy-700"
                placeholder="John Smith"
              />
            </div>
            <div>
              <label htmlFor="checkout-email" className="block text-sm font-semibold text-steel-700 mb-1">Email Address *</label>
              <input
                id="checkout-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-steel-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy-700"
                placeholder="john@example.com"
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-6">
              {error}
            </div>
          )}

          {/* CTA */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={handleCheckout}
              disabled={loading}
              className="btn-primary text-base px-8 py-3 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Preparing checkout...' : 'Continue to Secure Checkout →'}
            </button>
            <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="text-steel-600 hover:text-navy-900 text-sm">
              Prefer to call? {SITE_CONFIG.phone}
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-4 text-sm text-steel-500">
            <span>🔒 Secure checkout powered by Flowglad</span>
            <span>✅ Cancel or reschedule anytime</span>
            <span>💯 100% satisfaction guarantee</span>
          </div>
        </div>
      </section>
    </>
  );
}

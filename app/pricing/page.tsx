import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Pricing — Transparent Garage Door Repair Costs',
  description: `Upfront, transparent pricing for all garage door repair and installation services in ${SITE_CONFIG.serviceArea}. No hidden fees.`,
};

const PRICING_CATEGORIES = [
  {
    title: 'Repairs',
    items: [
      { service: 'Service Call / Diagnostic', price: '$75–$150', note: 'Waived with repair' },
      { service: 'Safety Sensor Realignment', price: '$100–$200', note: '' },
      { service: 'Track Realignment', price: '$125–$300', note: '' },
      { service: 'Roller Replacement (set)', price: '$100–$250', note: 'Nylon recommended' },
      { service: 'Hinge Replacement (set)', price: '$75–$150', note: '' },
      { service: 'Weather Seal Replacement', price: '$100–$200', note: 'Bottom & sides' },
    ],
  },
  {
    title: 'Springs',
    items: [
      { service: 'Torsion Spring (1)', price: '$200–$350', note: 'Most common' },
      { service: 'Torsion Springs (2, recommended)', price: '$300–$450', note: 'Replace both' },
      { service: 'Extension Springs (pair)', price: '$150–$300', note: '' },
      { service: 'High-Cycle Spring Upgrade', price: '$350–$600', note: '25,000 cycle life' },
      { service: 'Cable Replacement (pair)', price: '$150–$350', note: 'Often with springs' },
    ],
  },
  {
    title: 'Openers',
    items: [
      { service: 'Opener Repair', price: '$150–$400', note: 'Varies by issue' },
      { service: 'Opener Installation (chain drive)', price: '$300–$500', note: 'Includes haul-away' },
      { service: 'Opener Installation (belt drive)', price: '$400–$600', note: 'Quieter; recommended' },
      { service: 'Smart Opener w/ Battery Backup', price: '$500–$800', note: 'LiftMaster 87504' },
      { service: 'Keypad / Remote Programming', price: '$50–$75', note: '' },
    ],
  },
  {
    title: 'Panels & Installation',
    items: [
      { service: 'Panel Replacement (single)', price: '$250–$800', note: 'Material-dependent' },
      { service: 'New Single Door (9×7)', price: '$800–$1,500', note: 'Includes removal' },
      { service: 'New Double Door (16×7)', price: '$1,200–$2,500', note: 'Includes removal' },
      { service: 'Insulated Door Upgrade', price: '+$300–$600', note: 'R-12 recommended for TX' },
      { service: 'Custom / Wood Door', price: '$2,500–$6,000+', note: 'Quote required' },
    ],
  },
  {
    title: 'Maintenance',
    items: [
      { service: 'Annual Tune-Up', price: '$99', note: '25-point inspection' },
      { service: '2-Year Maintenance Plan', price: '$175', note: 'Save $23' },
      { service: 'Commercial Maintenance (annual)', price: '$199–$399', note: 'Per door' },
    ],
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="bg-navy-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-3">No Surprises</p>
          <h1 className="font-heading text-5xl font-bold uppercase tracking-wide mb-4">Transparent Pricing</h1>
          <p className="text-navy-200 text-lg">
            We quote before we start — always. The price you hear is the price you pay.
            Final quotes depend on door size, brand, and parts needed.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-accent/10 border-b border-accent/20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-heading text-xl font-bold text-navy-900 uppercase mb-2">Get an Exact Quote</p>
          <p className="text-steel-600 mb-4">Prices below are ranges. Call or book online for your specific situation.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="btn-primary">📞 {SITE_CONFIG.phone}</a>
            <Link href="/checkout" className="btn-secondary">Book Online →</Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto space-y-10">
          {PRICING_CATEGORIES.map((cat) => (
            <div key={cat.title}>
              <h2 className="font-heading text-2xl font-bold text-navy-900 uppercase tracking-wide mb-4 border-b-2 border-accent pb-2">
                {cat.title}
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-navy-900 text-white">
                      <th className="text-left px-4 py-3 rounded-tl-lg">Service</th>
                      <th className="text-right px-4 py-3">Price Range</th>
                      <th className="text-left px-4 py-3 rounded-tr-lg text-navy-300">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cat.items.map((item, idx) => (
                      <tr key={item.service} className={idx % 2 === 0 ? 'bg-steel-50' : 'bg-white'}>
                        <td className="px-4 py-3 text-steel-800 font-medium">{item.service}</td>
                        <td className="px-4 py-3 text-right text-accent font-semibold whitespace-nowrap">{item.price}</td>
                        <td className="px-4 py-3 text-steel-500 text-xs">{item.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8 px-4 bg-steel-50 border-t border-steel-200">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-steel-500 text-sm">
            All prices are estimates for the {SITE_CONFIG.serviceArea} area. Emergency / after-hours service adds $50–$100.
            Final pricing is confirmed before work begins. Parts and labor covered by 1-year warranty.
          </p>
        </div>
      </section>
    </>
  );
}

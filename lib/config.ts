// ─────────────────────────────────────────────────────────────────────
// SITE CONFIG — All contact info is PLACEHOLDER.
// The owner should replace every value marked PLACEHOLDER before going live.
// ─────────────────────────────────────────────────────────────────────

export const SITE_CONFIG = {
  // PLACEHOLDER — replace with real business name
  name: 'Veteran Garage Door Repair',
  tagline: 'Veteran-Owned. Trusted Service. Done Right.',

  // PLACEHOLDER — replace with real phone number
  phone: '(555) 867-5309',
  phoneRaw: '5558675309',

  // PLACEHOLDER — replace with real email
  email: 'contact@yourcompany.com',

  // PLACEHOLDER — replace with real address
  address: '123 Service Drive',
  city: 'Grand Prairie',
  state: 'TX',
  zip: '75050',

  // PLACEHOLDER — replace with real service area description
  serviceArea: 'Greater Dallas-Fort Worth Area',
  serviceAreaCities: [
    'Grand Prairie', 'Arlington', 'Irving', 'Dallas', 'Fort Worth',
    'Mesquite', 'Garland', 'Duncanville', 'DeSoto', 'Cedar Hill',
    'Mansfield', 'Midlothian', 'Waxahachie', 'Euless', 'Bedford',
  ],

  // PLACEHOLDER — replace with real business hours
  hours: {
    weekday: 'Mon–Fri: 7:00 AM – 7:00 PM',
    saturday: 'Sat: 8:00 AM – 5:00 PM',
    sunday: 'Sun: Emergencies Only',
    emergency: '24/7 Emergency Service Available',
  },

  // PLACEHOLDER — set to true once real license number is known
  licenseNumber: 'TX-PLACEHOLDER-12345',
  insured: true,
  bonded: true,

  // Social (PLACEHOLDER — replace with real profiles)
  social: {
    facebook: 'https://facebook.com/yourcompanypage',
    google: 'https://g.page/yourcompanypage',
    yelp: 'https://yelp.com/biz/your-company',
  },

  // ─────────────────────────────────────────────────────────────────
  // SERVICE TIERS — configure your booking page here.
  // For each service, set these three things:
  //   name        — short service name (heading on the booking card)
  //   description — one sentence of what's included
  //   price       — what to show (e.g. "$99" or "From $249")
  //   frequency   — how often customers need it (e.g. "One-time", "Annual")
  // Also set flowgladPriceSlug to match the slug in your Flowglad dashboard.
  // Add, remove, or reorder tiers freely — the booking page updates automatically.
  // ─────────────────────────────────────────────────────────────────
  serviceTiers: [
    {
      id: 'service-call',
      name: 'Service Call',
      description: 'Tech comes out, diagnoses the issue, and gives you a written repair quote. Fee waived when you book the repair.',
      price: '$99',
      frequency: 'One-time',
      flowgladPriceSlug: 'service-call-standard',
      features: ['25-point inspection', 'Written diagnosis report', 'Repair quote provided', 'Applied to repair cost'],
      popular: false,
    },
    {
      id: 'spring-repair',
      name: 'Spring Repair',
      description: 'Spring replacement including parts, labor, balance test, and a follow-up safety check.',
      price: 'From $249',
      frequency: 'One-time',
      flowgladPriceSlug: 'spring-repair-standard',
      features: ['Torsion or extension springs', 'Cable inspection included', 'Balance test', '1-year parts & labor warranty'],
      popular: true,
    },
    {
      id: 'opener-install',
      name: 'Opener Install',
      description: 'New garage door opener installed. Includes haul-away of the old unit and full programming.',
      price: 'From $399',
      frequency: 'One-time',
      flowgladPriceSlug: 'opener-install-standard',
      features: ['Belt or chain drive', 'Full programming', 'Safety sensor setup', '1-year labor warranty'],
      popular: false,
    },
    {
      id: 'full-service',
      name: 'Full Service Package',
      description: 'Complete annual maintenance plus any needed adjustments. Best value for year-round peak performance.',
      price: '$299',
      frequency: 'Annual',
      flowgladPriceSlug: 'full-service-standard',
      features: ['25-point inspection', 'Full lubrication service', 'Minor adjustments included', 'Priority scheduling for 1 year'],
      popular: false,
    },
  ],
} as const;

export type SiteConfig = typeof SITE_CONFIG;
export type ServiceTier = SiteConfig['serviceTiers'][number];

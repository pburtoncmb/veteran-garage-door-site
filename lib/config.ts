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

  // Flowglad price slugs — must match what you create in Flowglad dashboard
  flowglad: {
    catalog: {
      tierToPriceSlug: {
        'service-call': 'service-call-standard',
        'spring-repair': 'spring-repair-standard',
        'opener-install': 'opener-install-standard',
        'full-service': 'full-service-standard',
      },
      tierToType: {
        'service-call': 'product',
        'spring-repair': 'product',
        'opener-install': 'product',
        'full-service': 'product',
      },
    },
  },
} as const;

export type SiteConfig = typeof SITE_CONFIG;

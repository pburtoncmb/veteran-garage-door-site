export interface ServiceDetail {
  slug: string;
  title: string;
  shortDesc: string;
  heroDesc: string;
  image: string;
  priceRange: string;
  duration: string;
  warranty: string;
  commonIssues: string[];
  whatWeCheck: string[];
  faqs: { q: string; a: string }[];
}

export const SERVICES: Record<string, ServiceDetail> = {
  'garage-door-repair': {
    slug: 'garage-door-repair',
    title: 'Garage Door Repair',
    shortDesc: 'Fast, expert repairs for all garage door brands and issues.',
    heroDesc: 'A malfunctioning garage door is more than inconvenient — it\'s a security risk. Our certified technicians diagnose fast and fix right the first time.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80',
    priceRange: '$125 – $600',
    duration: '1–3 hours',
    warranty: '1 year parts & labor',
    commonIssues: [
      'Door won\'t open or close',
      'Door reverses before closing',
      'Loud grinding or squealing sounds',
      'Door off its tracks',
      'Slow or jerky movement',
      'Remote or keypad not responding',
    ],
    whatWeCheck: [
      'Springs for tension and wear',
      'Cables for fraying or slack',
      'Rollers and hinges',
      'Track alignment',
      'Opener drive system',
      'Safety sensor alignment',
      'Weather seals',
    ],
    faqs: [
      { q: 'How long does a typical repair take?', a: 'Most common repairs take 1–2 hours. We carry the most common parts on our trucks so same-day completion is typical.' },
      { q: 'Do you fix all brands?', a: 'Yes — we service all major residential garage door brands including Clopay, Wayne Dalton, Amarr, Masonite, and more.' },
      { q: 'Is it better to repair or replace?', a: 'We give you an honest assessment. If the door is newer, repair almost always makes more financial sense. We\'ll tell you the truth.' },
    ],
  },

  'spring-repair': {
    slug: 'spring-repair',
    title: 'Spring Repair & Replacement',
    shortDesc: 'Safe replacement of torsion and extension springs by certified techs.',
    heroDesc: 'Garage door springs are under extreme tension and are one of the most dangerous DIY repairs. Let our trained technicians handle it safely.',
    image: 'https://images.unsplash.com/photo-1504222490345-c075b4c94588?w=1200&q=80',
    priceRange: '$200 – $600',
    duration: '1–2 hours',
    warranty: '1 year parts & labor',
    commonIssues: [
      'Loud bang from garage (spring snapped)',
      'Door won\'t lift or is very heavy',
      'One side of door drops unevenly',
      'Spring visibly broken or separated',
      'Cable hanging loose',
    ],
    whatWeCheck: [
      'Spring type (torsion vs extension)',
      'Correct spring sizing for door weight',
      'Cable condition and drums',
      'End plates and center bearing',
      'Full door balance test',
    ],
    faqs: [
      { q: 'How long do garage door springs last?', a: 'Standard springs last 10,000–15,000 cycles (7–10 years with typical daily use). High-cycle springs last 25,000+ cycles.' },
      { q: 'Can I use the door with a broken spring?', a: 'No — it\'s dangerous. The door becomes extremely heavy and the opener can burn out trying to lift it. Call us first.' },
      { q: 'Should I replace both springs?', a: 'We recommend it. If one broke, the other is likely near the end of its life. Replacing both saves you a second service call soon.' },
    ],
  },

  'opener-repair': {
    slug: 'opener-repair',
    title: 'Opener Repair & Installation',
    shortDesc: 'Repair or upgrade your garage door opener — all brands, same day.',
    heroDesc: 'From diagnostic repairs to brand-new smart opener installations, we handle all makes and models, including LiftMaster, Chamberlain, Genie, Craftsman, and more.',
    image: 'https://images.unsplash.com/photo-1566836610593-62b4c3f7f99e?w=1200&q=80',
    priceRange: '$150 – $800',
    duration: '1–3 hours',
    warranty: '1 year parts & labor',
    commonIssues: [
      'Opener hums but door won\'t move',
      'Remote works but wall button doesn\'t (or vice versa)',
      'Opener lights flashing error codes',
      'Door reverses immediately after closing',
      'Opener running but no motor sound',
      'Smart home integration not working',
    ],
    whatWeCheck: [
      'Drive system (belt, chain, or screw drive)',
      'Gear and sprocket assembly',
      'Logic board',
      'Safety sensor alignment and wiring',
      'Remote and keypad programming',
      'Force and travel settings',
    ],
    faqs: [
      { q: 'What\'s the best type of opener?', a: 'Belt-drive openers are quietest and work great for attached garages. Chain-drive are the most affordable. DC motor openers offer the smoothest operation.' },
      { q: 'Can you upgrade my old opener?', a: 'Absolutely. We install modern smart openers with battery backup, smartphone control, and Amazon Key compatibility.' },
      { q: 'How long does installation take?', a: 'New opener installation typically takes 2–3 hours including removal of the old unit and full programming.' },
    ],
  },

  'panel-replacement': {
    slug: 'panel-replacement',
    title: 'Panel Replacement',
    shortDesc: 'Restore your door\'s appearance and function with matched panel replacement.',
    heroDesc: 'A dented or damaged panel hurts curb appeal and can compromise your door\'s structural integrity. We source exact-match replacement panels to restore your door.',
    image: 'https://images.unsplash.com/photo-1570129477492-45c003dc37c2?w=1200&q=80',
    priceRange: '$250 – $800 per panel',
    duration: '2–4 hours',
    warranty: '1 year labor',
    commonIssues: [
      'Dents from vehicle impact',
      'Storm or hail damage',
      'Rusted or rotting sections',
      'Cracked panels',
      'Faded or peeling finish',
    ],
    whatWeCheck: [
      'Panel match (style, color, texture)',
      'Track and hinge condition',
      'Door balance after replacement',
      'Weather seal integrity',
      'Panel attachment and hardware',
    ],
    faqs: [
      { q: 'Can you match my existing panel?', a: 'In most cases, yes. We work with major manufacturers to source matching panels. Older doors may require refinishing to match.' },
      { q: 'At what point is full replacement better?', a: 'When more than 2–3 panels are damaged, or the door is more than 15 years old, full replacement often makes more sense financially.' },
      { q: 'Does insurance cover panel damage?', a: 'Often yes, especially for vehicle impact or storm damage. We provide documentation to support your claim.' },
    ],
  },

  'cable-repair': {
    slug: 'cable-repair',
    title: 'Cable Repair',
    shortDesc: 'Frayed or broken cables fixed safely before they cause more damage.',
    heroDesc: 'Garage door cables work with the springs to balance your door. A broken cable is a safety hazard that can cause the door to crash or become severely unbalanced.',
    image: 'https://images.unsplash.com/photo-1504222490345-c075b4c94588?w=1200&q=80',
    priceRange: '$150 – $350',
    duration: '1–2 hours',
    warranty: '1 year parts & labor',
    commonIssues: [
      'Cable visibly snapped or hanging loose',
      'Door sits crooked or uneven',
      'One side of door won\'t lift',
      'Grinding sound when operating',
      'Cable off the drum',
    ],
    whatWeCheck: [
      'Cable thickness and condition',
      'Drum and cable spool alignment',
      'Spring balance after cable repair',
      'Roller and track condition',
      'Anchor plates',
    ],
    faqs: [
      { q: 'Is a broken cable dangerous?', a: 'Yes. Operating a door with a broken cable can damage the opener, warp the tracks, or cause the door to fall. Stop using the door and call us.' },
      { q: 'Do cables wear out on their own?', a: 'Yes — they fray and weaken over time, especially at attachment points. Annual maintenance includes cable inspection.' },
      { q: 'Should I replace both cables?', a: 'If one cable broke, the other is likely worn too. We recommend replacing both for safety and longevity.' },
    ],
  },

  'emergency-repair': {
    slug: 'emergency-repair',
    title: '24/7 Emergency Repair',
    shortDesc: 'We respond day, night, weekends, and holidays — when you need us most.',
    heroDesc: 'A garage door that won\'t open or close at the wrong time can mean a car trapped, a home unsecured, or a business shut down. We\'re available around the clock.',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&q=80',
    priceRange: '$150 – $400 (after-hours rate applies)',
    duration: '1–3 hours',
    warranty: '1 year parts & labor',
    commonIssues: [
      'Door stuck open (security risk)',
      'Door stuck closed (car or person trapped)',
      'Spring snapped suddenly',
      'Opener failed during severe weather',
      'Door came off tracks',
      'Break-in damage',
    ],
    whatWeCheck: [
      'Immediate security assessment',
      'Root cause diagnosis',
      'Temporary securing if needed',
      'Full repair or safe replacement',
    ],
    faqs: [
      { q: 'How fast can you respond?', a: 'We aim to be on-site within 2 hours for emergencies in our service area. After-hours response times may vary.' },
      { q: 'Is there an extra charge for after-hours?', a: 'Yes — emergency and after-hours service carries an additional fee of $50–$100 on top of standard service charges. We tell you the total before starting.' },
      { q: 'What if you can\'t fully repair it tonight?', a: 'We\'ll make your door safe and secure for the night and return the next morning to complete the repair.' },
    ],
  },

  'new-installation': {
    slug: 'new-installation',
    title: 'New Garage Door Installation',
    shortDesc: 'Expert installation of single, double, insulated, and custom garage doors.',
    heroDesc: 'Ready to upgrade? We carry and install garage doors from the leading manufacturers, with options for every budget, style, and insulation need.',
    image: 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=1200&q=80',
    priceRange: '$800 – $3,500+',
    duration: '4–8 hours',
    warranty: '1 year labor + manufacturer warranty',
    commonIssues: [
      'Upgrading old or outdated door',
      'Storm or accident damage beyond repair',
      'Adding garage to existing home',
      'New construction installation',
      'Converting single to double door',
    ],
    whatWeCheck: [
      'Opening dimensions and framing',
      'Headroom and sideroom clearances',
      'Insulation requirements',
      'Opener compatibility',
      'Existing track and hardware condition',
    ],
    faqs: [
      { q: 'What styles do you carry?', a: 'We install traditional raised-panel, carriage-house, contemporary flush, and custom designs in steel, aluminum, wood composite, and wood.' },
      { q: 'Do I need a new opener too?', a: 'Not always — we\'ll assess whether your existing opener is compatible with the new door\'s weight and size.' },
      { q: 'How much does insulation matter?', a: 'For attached garages, insulation reduces energy bills and noise significantly. An R-value of 12+ is recommended for Texas climates.' },
    ],
  },

  'maintenance': {
    slug: 'maintenance',
    title: 'Maintenance Plans',
    shortDesc: 'Annual tune-ups to keep your garage door running safely for years.',
    heroDesc: 'Preventive maintenance is the cheapest repair. Our annual tune-up catches problems early, extends the life of your door, and keeps your family safe.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=80',
    priceRange: '$99 – $199/year',
    duration: '45–90 minutes',
    warranty: 'Parts covered, labor at standard rate',
    commonIssues: [
      'Extend door lifespan',
      'Catch worn springs before they break',
      'Keep warranty valid',
      'Seasonal readiness',
      'Peace of mind',
    ],
    whatWeCheck: [
      'Spring tension and lifespan estimate',
      'Cable condition',
      'Roller, hinge, and hardware lubrication',
      'Track alignment and level',
      'Safety sensor test',
      'Balance test',
      'Auto-reverse sensitivity',
      'Opener force settings',
      'Weather seal condition',
    ],
    faqs: [
      { q: 'What\'s included in the annual tune-up?', a: 'Full 25-point inspection, lubrication of all moving parts, balance test, safety checks, and a written report of any issues found.' },
      { q: 'How often should I service my garage door?', a: 'Once a year is the recommended minimum. Doors used more than twice daily benefit from biannual service.' },
      { q: 'Do plan members get priority scheduling?', a: 'Yes — plan members get priority scheduling for any emergency or repair service throughout the year.' },
    ],
  },
};

export function getService(slug: string): ServiceDetail | undefined {
  return SERVICES[slug];
}

export function getAllServices(): ServiceDetail[] {
  return Object.values(SERVICES);
}

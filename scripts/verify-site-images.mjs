#!/usr/bin/env node
/**
 * Pre-ship image verification gate for local service sites.
 *
 * Checks:
 *   1. All photo URLs respond 200 with real image bytes (no 404s)
 *   2. No photo ID is used in more than one service page hero
 *   3. Gallery entries do not reuse photos from service heroes, homepage, or about page
 *
 * Exit 0 = gate passes. Exit 1 = gate fails (print specific failures).
 *
 * Usage: node scripts/verify-site-images.mjs
 */

// ─── Photo inventory ─────────────────────────────────────────────────────────
// Keep this in sync with lib/services.ts, app/page.tsx, app/about/page.tsx,
// and app/gallery/page.tsx. The gate catches the collision; this list names the sites.

const SERVICE_HEROES = {
  'garage-door-repair': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80',
  'spring-repair':      'https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=1200&q=80',
  'opener-repair':      'https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=1200&q=80',
  'panel-replacement':  'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1200&q=80',
  'cable-repair':       'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80',
  'emergency-repair':   'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&q=80',
  'new-installation':   'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=1200&q=80',
  'maintenance':        'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=80',
};

const HOMEPAGE_PHOTOS = [
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
];

const ABOUT_PHOTOS = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80',
  'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800&q=80',
];

const GALLERY_ITEMS = [
  { url: 'https://images.unsplash.com/photo-1572204292164-b35ba943fca7?w=600&q=80', label: 'Spring Replacement — Grand Prairie' },
  { url: 'https://images.unsplash.com/photo-1534237710431-e2fc698436d0?w=600&q=80', label: 'New Door Installation — Arlington' },
  { url: 'https://images.unsplash.com/photo-1592595896616-c37162298647?w=600&q=80', label: 'Panel Replacement — Irving' },
  { url: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=600&q=80', label: 'New Double Door — Dallas' },
  { url: 'https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?w=600&q=80', label: 'Opener Upgrade — Mansfield' },
  { url: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80', label: 'Cable & Spring — Duncanville' },
  { url: 'https://images.unsplash.com/photo-1556909172-8c2f041fca1e?w=600&q=80', label: 'Emergency Repair — Cedar Hill' },
  { url: 'https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=600&q=80', label: 'Annual Tune-Up — Mesquite' },
  { url: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&q=80', label: 'Commercial Repair — Garland' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function photoId(url) {
  // Extract the Unsplash photo ID (e.g. photo-1558618666-fcd25c85cd64)
  // IDs contain hyphens, so [a-z0-9-]+ is needed
  const m = url.match(/\/(photo-[a-z0-9-]+)\?/);
  return m ? m[1] : url;
}

async function checkUrl(url) {
  try {
    const r = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(8000) });
    const ct = r.headers.get('content-type') || '';
    if (r.ok && ct.startsWith('image/')) return { ok: true, status: r.status };
    if (r.ok) return { ok: false, status: r.status, reason: `non-image content-type: ${ct}` };
    return { ok: false, status: r.status, reason: `HTTP ${r.status}` };
  } catch (e) {
    return { ok: false, status: 0, reason: e.message };
  }
}

// ─── Gate 1: URL health ───────────────────────────────────────────────────────

async function checkUrlHealth(allUrls) {
  const failures = [];
  const results = await Promise.all(
    allUrls.map(async (url) => {
      const res = await checkUrl(url);
      return { url, ...res };
    })
  );
  for (const r of results) {
    if (!r.ok) failures.push(`  ✗ ${photoId(r.url)} → ${r.reason} (${r.url})`);
  }
  return failures;
}

// ─── Gate 2: Service hero collision ───────────────────────────────────────────

function checkServiceHeroCollisions() {
  const failures = [];
  const seen = new Map(); // photoId → [slug, ...]
  for (const [slug, url] of Object.entries(SERVICE_HEROES)) {
    const id = photoId(url);
    if (!seen.has(id)) seen.set(id, []);
    seen.get(id).push(slug);
  }
  for (const [id, slugs] of seen) {
    if (slugs.length > 1) {
      failures.push(`  ✗ ${id} is the hero on MULTIPLE service pages: ${slugs.join(', ')}`);
    }
  }
  return failures;
}

// ─── Gate 3: Gallery/hero collision ───────────────────────────────────────────

function checkGalleryCollisions() {
  const failures = [];

  // Build the set of non-gallery photo IDs
  const heroIds = new Map(); // id → source label
  for (const [slug, url] of Object.entries(SERVICE_HEROES)) {
    heroIds.set(photoId(url), `service hero (${slug})`);
  }
  for (const url of HOMEPAGE_PHOTOS) {
    heroIds.set(photoId(url), 'homepage');
  }
  for (const url of ABOUT_PHOTOS) {
    heroIds.set(photoId(url), 'about page');
  }

  for (const item of GALLERY_ITEMS) {
    const id = photoId(item.url);
    if (heroIds.has(id)) {
      failures.push(
        `  ✗ Gallery "${item.label}" reuses photo from ${heroIds.get(id)}: ${id}`
      );
    }
  }
  return failures;
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log('\n╔══════════════════════════════════════════════════════════╗');
  console.log('║       SITE IMAGE VERIFICATION GATE                      ║');
  console.log('╚══════════════════════════════════════════════════════════╝\n');

  let passed = true;

  // Collect all unique URLs to health-check
  const allUrls = [
    ...Object.values(SERVICE_HEROES),
    ...HOMEPAGE_PHOTOS,
    ...ABOUT_PHOTOS,
    ...GALLERY_ITEMS.map(i => i.url),
  ];
  const uniqueUrls = [...new Set(allUrls)];

  // Gate 1: URL health
  process.stdout.write('Gate 1 — URL health check... ');
  const healthFails = await checkUrlHealth(uniqueUrls);
  if (healthFails.length) {
    console.log(`FAIL (${healthFails.length} broken)`);
    healthFails.forEach(f => console.log(f));
    passed = false;
  } else {
    console.log(`PASS (${uniqueUrls.length} URLs live)`);
  }

  // Gate 2: Service hero collision
  process.stdout.write('Gate 2 — Service hero collision check... ');
  const heroColl = checkServiceHeroCollisions();
  if (heroColl.length) {
    console.log(`FAIL (${heroColl.length} collision(s))`);
    heroColl.forEach(f => console.log(f));
    passed = false;
  } else {
    console.log('PASS');
  }

  // Gate 3: Gallery/hero collision
  process.stdout.write('Gate 3 — Gallery/page collision check... ');
  const galleryColl = checkGalleryCollisions();
  if (galleryColl.length) {
    console.log(`FAIL (${galleryColl.length} collision(s))`);
    galleryColl.forEach(f => console.log(f));
    passed = false;
  } else {
    console.log('PASS');
  }

  console.log();
  if (passed) {
    console.log('✅  All gates PASS — site is clear to ship.\n');
    process.exit(0);
  } else {
    console.log('❌  Gate FAILED — fix the above before shipping. Give the list to Janus.\n');
    process.exit(1);
  }
}

main();

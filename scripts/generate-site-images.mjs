#!/usr/bin/env node
/**
 * generate-site-images.mjs — gpt-image-1 batch image generator for local service sites.
 *
 * Standing default for every local-service white-label site: generated-to-spec
 * images, not Unsplash stock. Stock photos cause semantic mismatches (chemistry lab
 * for a spring repair page, gaming photo for a garage door team). Generated images
 * are owned outright and match the copy exactly.
 *
 * Usage:
 *   OPENAI_API_KEY=sk-... node scripts/generate-site-images.mjs
 *   OPENAI_API_KEY=sk-... node scripts/generate-site-images.mjs --dry-run
 *
 * Slots: 8 service heroes + 9 gallery + 2 homepage + 4 about = 23 total
 * Rate: gpt-image-1 paces at ~5 images/min; expect ~45 min for a full run.
 * Skip logic: existing files >10KB are skipped (allows safe re-run after failure).
 *
 * FMEA mitigations (AP=MEDIUM):
 *   - Wrong subject risk: Bastet visual confirmation pass before Gate 4 clears
 *   - Rate-limit risk: 13s pause between generations + 3 retries on 429/5xx
 *   - Wrong path risk: hardcoded OUT_DIR, size-verify after each save
 *
 * After generation:
 *   1. Bastet reviews public/images/generated/ — visual Gate 4
 *   2. Janus updates lib/services.ts + page refs to /images/generated/[slug].jpg
 *   3. node scripts/verify-site-images.mjs (structural gates 1-3)
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, '..', 'public', 'images', 'generated');
const DRY_RUN = process.argv.includes('--dry-run');

// ─── Image slots ──────────────────────────────────────────────────────────────
// Prompts are precise by design: subject + action + setting + "realistic photo style".
// DALL-E performs far better with a named subject than a vague category.

const SERVICE_HEROES = [
  {
    slug: 'garage-door-repair',
    size: '1536x1024',
    prompt:
      'Professional Black male garage door technician in work uniform repairing a residential ' +
      'garage door from the outside, suburban home driveway, daytime, realistic photo style',
  },
  {
    slug: 'spring-repair',
    size: '1536x1024',
    prompt:
      'Professional technician in gloves replacing a torsion spring above a residential ' +
      'garage door, close-up on hands and spring mechanism, metal tracks visible, ' +
      'realistic photo style',
  },
  {
    slug: 'opener-repair',
    size: '1536x1024',
    prompt:
      'Garage door opener motor unit mounted on ceiling being serviced by a technician, ' +
      'inside a residential garage, chain-drive or belt-drive opener visible, ' +
      'realistic photo style',
  },
  {
    slug: 'panel-replacement',
    size: '1536x1024',
    prompt:
      'New matching garage door panel securely fitted and flush with adjacent panels on ' +
      'a residential home exterior, technician in work uniform nearby, seamless install ' +
      'result, no gaps or misalignment, suburban neighborhood, realistic photo style',
  },
  {
    slug: 'cable-repair',
    size: '1536x1024',
    prompt:
      'Garage door cable drum and steel lifting cable close-up, technician\'s gloved ' +
      'hands tensioning or replacing the cable, metal garage door hardware visible, ' +
      'realistic photo style',
  },
  {
    slug: 'emergency-repair',
    size: '1536x1024',
    prompt:
      'Garage door repair service van parked in a residential driveway at night, ' +
      'Hispanic male technician in uniform working on a garage door under work lights, emergency call, ' +
      'realistic photo style',
  },
  {
    slug: 'new-installation',
    size: '1536x1024',
    prompt:
      'New garage door being installed on a modern suburban home exterior, installation ' +
      'technicians visible with door panels and hardware, daytime, realistic photo style',
  },
  {
    slug: 'maintenance',
    size: '1536x1024',
    prompt:
      'Professional white male garage door technician lubricating and inspecting a residential ' +
      'garage door mechanism, applying lubrication to hinges and rollers, organized ' +
      'professional work, realistic photo style',
  },
];

const GALLERY_ITEMS = [
  {
    slug: 'gallery-spring-replacement',
    size: '1024x1024',
    prompt:
      'Completed garage door torsion spring replacement, new spring installed above ' +
      'residential garage door, job done result photo, realistic photo',
  },
  {
    slug: 'gallery-new-door-installation',
    size: '1024x1024',
    prompt:
      'New white garage door freshly installed on a house in Arlington Texas suburb, ' +
      'clean result photo, realistic photo style',
  },
  {
    slug: 'gallery-panel-replacement',
    size: '1024x1024',
    prompt:
      'Garage door panel replacement completed, new matching panel installed on ' +
      'residential garage door, seamless result, realistic photo',
  },
  {
    slug: 'gallery-new-double-door',
    size: '1024x1024',
    prompt:
      'New wide double garage door installed on a residential two-car garage, ' +
      'clean suburban exterior, realistic photo',
  },
  {
    slug: 'gallery-opener-upgrade',
    size: '1024x1024',
    prompt:
      'New smart garage door opener motor unit installed on residential garage ceiling, ' +
      'modern belt-drive opener, job complete photo, realistic photo',
  },
  {
    slug: 'gallery-cable-spring',
    size: '1024x1024',
    prompt:
      'Garage door cable and spring system repair completed, new cable drum and spring ' +
      'hardware visible, clean professional work, realistic photo',
  },
  {
    slug: 'gallery-emergency-repair',
    size: '1024x1024',
    prompt:
      'Emergency garage door repair completed at night, garage door now operational, ' +
      'service truck visible in background, residential home, realistic photo',
  },
  {
    slug: 'gallery-annual-tuneup',
    size: '1024x1024',
    prompt:
      'Garage door annual tune-up and maintenance in progress, technician adjusting ' +
      'spring tension and lubricating tracks, neat professional work, realistic photo',
  },
  {
    slug: 'gallery-commercial-repair',
    size: '1024x1024',
    prompt:
      'Commercial overhead garage door being repaired at a warehouse or business ' +
      'facility in Garland Texas, technician on-site, realistic photo',
  },
];

const HOMEPAGE_PHOTOS = [
  {
    slug: 'homepage-hero',
    size: '1536x1024',
    prompt:
      'Veteran-owned garage door repair company Black male technician in work uniform with an ' +
      'American flag patch on sleeve, working on a residential garage door, ' +
      'professional trustworthy impression, daytime suburban setting, realistic photo',
  },
  {
    slug: 'homepage-secondary',
    size: '1536x1024',
    prompt:
      'Small professional garage door repair company service van parked in a ' +
      'residential neighborhood, branded vehicle, Dallas Texas suburban area, ' +
      'realistic photo style',
  },
];

const ABOUT_PHOTOS = [
  {
    slug: 'about-owner',
    size: '1024x1024',
    prompt:
      'Portrait of a middle-aged Black male veteran garage door technician in work uniform, ' +
      'professional headshot outdoors, confident friendly expression, American flag patch on sleeve, ' +
      'realistic photo style',
  },
  {
    slug: 'about-tech-1',
    size: '1024x1024',
    prompt:
      'Portrait of a Hispanic male garage door repair technician in his 30s in work uniform, ' +
      'professional headshot, friendly professional expression, realistic photo style',
  },
  {
    slug: 'about-tech-2',
    size: '1024x1024',
    prompt:
      'Portrait of a white male garage door repair technician in work gear outdoors, ' +
      'professional headshot, natural outdoor light, realistic photo style',
  },
  {
    slug: 'about-team',
    size: '1024x1024',
    prompt:
      'Small diverse team of three garage door repair technicians — a Black man, a Hispanic man, ' +
      'and a white man — in matching work uniforms, standing together in front of a service van, ' +
      'professional group photo, realistic photo style',
  },
];

const ALL_SLOTS = [
  ...SERVICE_HEROES,
  ...GALLERY_ITEMS,
  ...HOMEPAGE_PHOTOS,
  ...ABOUT_PHOTOS,
];

// ─── API helpers ──────────────────────────────────────────────────────────────

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function generateAndSaveImage(slot, filePath, attempt = 1) {
  const res = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-image-1',
      prompt: slot.prompt,
      n: 1,
      size: slot.size,
      quality: 'high',
      output_format: 'jpeg',
    }),
    signal: AbortSignal.timeout(120000),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    if (attempt < 3 && (res.status === 429 || res.status >= 500)) {
      const wait = attempt * 20000;
      process.stdout.write(`\n    ↺ HTTP ${res.status} — retry ${attempt}/2 in ${wait / 1000}s... `);
      await sleep(wait);
      return generateAndSaveImage(slot, filePath, attempt + 1);
    }
    throw new Error(`OpenAI API error ${res.status}: ${body.slice(0, 300)}`);
  }

  const json = await res.json();
  const b64 = json.data[0].b64_json;
  if (!b64) throw new Error('No b64_json in response');
  const buf = Buffer.from(b64, 'base64');
  fs.writeFileSync(filePath, buf);
  const bytes = fs.statSync(filePath).size;
  if (bytes < 10000) throw new Error(`File suspiciously small (${bytes}B) — likely corrupt`);
  return bytes;
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  const total = ALL_SLOTS.length;
  console.log('\n╔══════════════════════════════════════════════════════════════╗');
  console.log('║  gpt-image-1 SITE IMAGE GENERATOR — local service sites      ║');
  console.log(`║  ${total} slots  |  ${DRY_RUN ? 'DRY RUN (no API calls)              ' : 'LIVE — API credits consumed          '}║`);
  console.log('╚══════════════════════════════════════════════════════════════╝\n');

  if (!process.env.OPENAI_API_KEY) {
    console.error('✗  OPENAI_API_KEY not set. Export it and retry.');
    process.exit(1);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  console.log(`Output: ${path.relative(process.cwd(), OUT_DIR)}\n`);

  const manifest = [];
  let done = 0;

  for (const slot of ALL_SLOTS) {
    const outFile = path.join(OUT_DIR, `${slot.slug}.jpg`);
    const webPath = `/images/generated/${slot.slug}.jpg`;
    const label = `[${String(done + 1).padStart(2)}/${total}] ${slot.slug}`;

    process.stdout.write(`${label.padEnd(50)} `);

    if (DRY_RUN) {
      console.log('SKIP (--dry-run)');
      manifest.push({ slug: slot.slug, webPath, status: 'skipped' });
      done++;
      continue;
    }

    // Skip cached to allow safe partial re-runs
    if (fs.existsSync(outFile) && fs.statSync(outFile).size > 10000) {
      console.log(`cached (${Math.round(fs.statSync(outFile).size / 1024)}KB)`);
      manifest.push({ slug: slot.slug, webPath, status: 'cached' });
      done++;
      continue;
    }

    try {
      const bytes = await generateAndSaveImage(slot, outFile);
      console.log(`✓ ${Math.round(bytes / 1024)}KB`);
      manifest.push({ slug: slot.slug, webPath, status: 'generated' });
    } catch (err) {
      console.log(`✗ FAIL — ${err.message}`);
      manifest.push({ slug: slot.slug, webPath, status: 'failed', error: err.message });
    }

    done++;

    // Pace: gpt-image-1 — 13s gap between calls to stay within rate limits
    if (done < total) await sleep(13000);
  }

  const generated = manifest.filter(m => m.status === 'generated').length;
  const cached = manifest.filter(m => m.status === 'cached').length;
  const failed = manifest.filter(m => m.status === 'failed').length;

  console.log('\n─── Manifest ────────────────────────────────────────────────────');
  for (const m of manifest) {
    const icon = m.status === 'failed' ? '✗' : '✓';
    console.log(`  ${icon} ${m.slug.padEnd(38)} ${m.webPath}`);
  }

  console.log('\n─── Next steps ─────────────────────────────────────────────────');
  console.log('  1. Bastet: visual review of public/images/generated/ (Gate 4 — semantic match)');
  console.log('  2. Janus:  update source refs after Bastet confirms:');
  console.log('               lib/services.ts  → heroImage per slug');
  console.log('               app/page.tsx     → homepage photos');
  console.log('               app/about/page.tsx → about team photos');
  console.log('               app/gallery/page.tsx → gallery items');
  console.log('  3. Argus:  node scripts/verify-site-images.mjs (gates 1-3)');

  if (failed > 0) {
    console.log(`\n❌  ${failed} slot(s) failed — re-run to retry (cached slots skip automatically)\n`);
    process.exit(1);
  }
  console.log(`\n✅  ${generated} generated + ${cached} cached — ready for Bastet visual review.\n`);
}

main();

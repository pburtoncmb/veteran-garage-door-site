#!/usr/bin/env node
/**
 * generate-service-heroes.mjs — regenerate ONLY the 8 service card hero images.
 *
 * Scoped run of generate-site-images.mjs — same prompts, same output dir,
 * just the SERVICE_HEROES slice. Skips any slot that already has a cached file >10KB.
 *
 * Usage:
 *   OPENAI_API_KEY=sk-... node scripts/generate-service-heroes.mjs
 *   OPENAI_API_KEY=sk-... node scripts/generate-service-heroes.mjs --dry-run
 *
 * After generation:
 *   1. Argus: visual review of public/images/generated/ before touching lib/services.ts
 *   2. Argus: update lib/services.ts heroImage refs to /images/generated/<slug>.jpg
 *   3. Janus: commit + push
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, '..', 'public', 'images', 'generated');
const DRY_RUN = process.argv.includes('--dry-run');

const SERVICE_HEROES = [
  {
    slug: 'garage-door-repair',
    size: '1792x1024',
    prompt:
      'Professional garage door technician in work uniform repairing a residential ' +
      'garage door from the outside, suburban home driveway, daytime, realistic photo style',
  },
  {
    slug: 'spring-repair',
    size: '1792x1024',
    prompt:
      'Professional technician in gloves replacing a torsion spring above a residential ' +
      'garage door, close-up on hands and spring mechanism, metal tracks visible, ' +
      'realistic photo style',
  },
  {
    slug: 'opener-repair',
    size: '1792x1024',
    prompt:
      'Garage door opener motor unit mounted on ceiling being serviced by a technician, ' +
      'inside a residential garage, chain-drive or belt-drive opener visible, ' +
      'realistic photo style',
  },
  {
    slug: 'panel-replacement',
    size: '1792x1024',
    prompt:
      'Technician removing a damaged dented garage door panel and replacing it with a new ' +
      'matching panel on a residential home exterior, suburban neighborhood, no palm trees, ' +
      'realistic photo style',
  },
  {
    slug: 'cable-repair',
    size: '1792x1024',
    prompt:
      'Garage door cable drum and steel lifting cable close-up, technician\'s gloved ' +
      'hands tensioning or replacing the cable, metal garage door hardware visible, ' +
      'realistic photo style',
  },
  {
    slug: 'emergency-repair',
    size: '1792x1024',
    prompt:
      'Garage door repair service van parked in a residential driveway at night, ' +
      'technician in uniform working on a garage door under work lights, emergency call, ' +
      'realistic photo style',
  },
  {
    slug: 'new-installation',
    size: '1792x1024',
    prompt:
      'New garage door being installed on a modern suburban home exterior, fresh door ' +
      'panels fitted cleanly in the frame, finished professional install, daytime, ' +
      'realistic photo style',
  },
  {
    slug: 'maintenance',
    size: '1792x1024',
    prompt:
      'Professional garage door technician lubricating and inspecting a residential ' +
      'garage door mechanism, applying lubrication to hinges and rollers, organized ' +
      'professional work, realistic photo style',
  },
];

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function generateImage(slot, attempt = 1) {
  const res = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'chatgpt-image-latest',
      prompt: slot.prompt,
      n: 1,
      size: '1536x1024',
      quality: 'high',
    }),
    signal: AbortSignal.timeout(90000),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    if (attempt < 3 && (res.status === 429 || res.status >= 500)) {
      const wait = attempt * 20000;
      process.stdout.write(`\n    ↺ HTTP ${res.status} — retry ${attempt}/2 in ${wait / 1000}s... `);
      await sleep(wait);
      return generateImage(slot, attempt + 1);
    }
    throw new Error(`OpenAI API error ${res.status}: ${body.slice(0, 200)}`);
  }

  const json = await res.json();
  // chatgpt-image-latest returns b64_json, not url
  const item = json.data[0];
  if (item.url) return { type: 'url', value: item.url };
  if (item.b64_json) return { type: 'b64', value: item.b64_json };
  throw new Error('No url or b64_json in response');
}

async function downloadImage(result, filePath) {
  let buf;
  if (result.type === 'b64') {
    buf = Buffer.from(result.value, 'base64');
  } else {
    const res = await fetch(result.value, { signal: AbortSignal.timeout(30000) });
    if (!res.ok) throw new Error(`Download failed: HTTP ${res.status}`);
    buf = Buffer.from(await res.arrayBuffer());
  }
  // Save as .png (chatgpt-image-latest always returns PNG)
  const pngPath = filePath.replace(/\.jpg$/, '.png');
  fs.writeFileSync(pngPath, buf);
  const bytes = fs.statSync(pngPath).size;
  if (bytes < 10000) throw new Error(`File suspiciously small (${bytes}B) — likely corrupt`);
  return { bytes, pngPath };
}

async function main() {
  const total = SERVICE_HEROES.length;
  console.log('\n╔══════════════════════════════════════════════════════════════╗');
  console.log('║  SERVICE HERO REGENERATION — 8 service card images           ║');
  console.log(`║  ${DRY_RUN ? 'DRY RUN (no API calls)                             ' : 'LIVE — DALL-E 3 HD — ~4-6 min at 13s pace         '}║`);
  console.log('╚══════════════════════════════════════════════════════════════╝\n');

  if (!process.env.OPENAI_API_KEY) {
    console.error('✗  OPENAI_API_KEY not set.');
    process.exit(1);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  console.log(`Output: ${OUT_DIR}\n`);

  const manifest = [];
  let done = 0;

  for (const slot of SERVICE_HEROES) {
    const outFile = path.join(OUT_DIR, `${slot.slug}.jpg`);
    const webPath = `/images/generated/${slot.slug}.jpg`;
    const label = `[${done + 1}/${total}] ${slot.slug}`;

    process.stdout.write(`${label.padEnd(48)} `);

    if (DRY_RUN) {
      console.log('SKIP (--dry-run)');
      manifest.push({ slug: slot.slug, webPath, status: 'skipped' });
      done++;
      continue;
    }

    if (fs.existsSync(outFile) && fs.statSync(outFile).size > 10000) {
      console.log(`cached (${Math.round(fs.statSync(outFile).size / 1024)}KB)`);
      manifest.push({ slug: slot.slug, webPath, status: 'cached' });
      done++;
      continue;
    }

    try {
      const result = await generateImage(slot);
      const { bytes, pngPath } = await downloadImage(result, outFile);
      const actualWebPath = `/images/generated/${slot.slug}.png`;
      console.log(`✓ ${Math.round(bytes / 1024)}KB`);
      manifest.push({ slug: slot.slug, webPath: actualWebPath, status: 'generated' });
    } catch (err) {
      console.log(`✗ FAIL — ${err.message}`);
      manifest.push({ slug: slot.slug, webPath, status: 'failed', error: err.message });
    }

    done++;
    if (done < total) await sleep(13000);
  }

  console.log('\n─── Manifest ────────────────────────────────────────────────────');
  for (const m of manifest) {
    const icon = m.status === 'failed' ? '✗' : '✓';
    console.log(`  ${icon} ${m.slug.padEnd(38)} → ${m.webPath}`);
  }

  const failed = manifest.filter(m => m.status === 'failed').length;
  if (failed > 0) {
    console.log(`\n❌  ${failed} slot(s) failed — re-run to retry (cached slots skip automatically)\n`);
    process.exit(1);
  }
  console.log('\n✅  All 8 service heroes generated. Update lib/services.ts image refs next.\n');
  console.log('    Each image field should point to: /images/generated/<slug>.jpg\n');
}

main();

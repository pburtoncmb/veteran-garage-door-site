#!/usr/bin/env node
/**
 * regen-diverse-technicians.mjs — targeted regeneration of technician images with DEI-correct prompts.
 *
 * Re-runs only the slots that show human technicians, with explicit diverse descriptions.
 * Outputs about/* to public/images/generated/ and service heroes to public/images/services/.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const GENERATED_DIR = path.join(__dirname, '..', 'public', 'images', 'generated');
const SERVICES_DIR = path.join(__dirname, '..', 'public', 'images', 'services');

const SLOTS = [
  // About page portraits — explicitly diverse
  {
    slug: 'about-owner',
    outDir: GENERATED_DIR,
    size: '1024x1024',
    prompt:
      'Portrait of a middle-aged Black male veteran garage door technician in work uniform, ' +
      'professional headshot outdoors, confident friendly expression, American flag patch on sleeve, ' +
      'realistic photo style',
  },
  {
    slug: 'about-tech-1',
    outDir: GENERATED_DIR,
    size: '1024x1024',
    prompt:
      'Portrait of a Hispanic male garage door repair technician in his 30s in work uniform, ' +
      'professional headshot, friendly professional expression, realistic photo style',
  },
  {
    slug: 'about-tech-2',
    outDir: GENERATED_DIR,
    size: '1024x1024',
    prompt:
      'Portrait of a white male garage door repair technician in work gear outdoors, ' +
      'professional headshot, natural outdoor light, realistic photo style',
  },
  {
    slug: 'about-team',
    outDir: GENERATED_DIR,
    size: '1024x1024',
    prompt:
      'Small diverse team of three garage door repair technicians — a Black man, a Hispanic man, ' +
      'and a white man — in matching work uniforms, standing together in front of a service van, ' +
      'professional group photo, realistic photo style',
  },
  // Service card heroes — diverse technicians
  {
    slug: 'garage-door-repair',
    outDir: SERVICES_DIR,
    size: '1536x1024',
    prompt:
      'Professional Black male garage door technician in work uniform repairing a residential ' +
      'garage door from the outside, suburban home driveway, daytime, realistic photo style',
  },
  {
    slug: 'emergency-repair',
    outDir: SERVICES_DIR,
    size: '1536x1024',
    prompt:
      'Garage door repair service van parked in a residential driveway at night, ' +
      'Hispanic male technician in uniform working on a garage door under work lights, emergency call, ' +
      'realistic photo style',
  },
  {
    slug: 'maintenance',
    outDir: SERVICES_DIR,
    size: '1536x1024',
    prompt:
      'Professional white male garage door technician lubricating and inspecting a residential ' +
      'garage door mechanism, applying lubrication to hinges and rollers, organized ' +
      'professional work, realistic photo style',
  },
  // Homepage hero
  {
    slug: 'homepage-hero',
    outDir: GENERATED_DIR,
    size: '1536x1024',
    prompt:
      'Veteran-owned garage door repair company Black male technician in work uniform with an ' +
      'American flag patch on sleeve, working on a residential garage door, ' +
      'professional trustworthy impression, daytime suburban setting, realistic photo',
  },
];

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

async function main() {
  if (!process.env.OPENAI_API_KEY) {
    console.error('✗  OPENAI_API_KEY not set.');
    process.exit(1);
  }

  console.log(`\n╔═══════════════════════════════════════════════════════╗`);
  console.log(`║  DEI TECHNICIAN IMAGE REGENERATION — ${SLOTS.length} slots       ║`);
  console.log(`╚═══════════════════════════════════════════════════════╝\n`);

  fs.mkdirSync(GENERATED_DIR, { recursive: true });
  fs.mkdirSync(SERVICES_DIR, { recursive: true });

  let done = 0;
  const results = [];

  for (const slot of SLOTS) {
    const ext = 'jpg';
    const outFile = path.join(slot.outDir, `${slot.slug}.${ext}`);
    const label = `[${String(done + 1).padStart(2)}/${SLOTS.length}] ${slot.slug}`;
    process.stdout.write(`${label.padEnd(45)} `);

    try {
      const bytes = await generateAndSaveImage(slot, outFile);
      console.log(`✓ ${Math.round(bytes / 1024)}KB`);
      results.push({ slug: slot.slug, status: 'ok' });
    } catch (err) {
      console.log(`✗ FAIL — ${err.message}`);
      results.push({ slug: slot.slug, status: 'failed', error: err.message });
    }

    done++;
    if (done < SLOTS.length) await sleep(13000);
  }

  const failed = results.filter(r => r.status === 'failed');
  if (failed.length > 0) {
    console.log(`\n❌  ${failed.length} failed: ${failed.map(r => r.slug).join(', ')}\n`);
    process.exit(1);
  }
  console.log(`\n✅  All ${SLOTS.length} technician images regenerated with diverse prompts.\n`);
  console.log('Next: verify visually, then commit.\n');
}

main();

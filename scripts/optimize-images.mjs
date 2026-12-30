#!/usr/bin/env node
/**
 * LLC AI LABS — image optimiser
 * Reads docs/assets/products/<slug>/ and writes WebP derivatives next to the
 * originals (originals are kept: they are still used for og:image and as a
 * fallback). build.mjs prefers the .webp file whenever it exists.
 *
 *   icon-512.png|jpg  -> icon-96.webp (cards, 54px @2x)
 *                        icon-264.webp (hero, 132px @2x)
 *   shot-N.jpg|png    -> shot-N.webp  (max width 720)
 *   banner-*.jpg|png  -> banner-*.webp (max width 1200)
 *
 * Requires ffmpeg with libwebp on PATH. Usage: node scripts/optimize-images.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const ROOT = process.cwd();
const ASSETS = path.join(ROOT, 'docs', 'assets', 'products');

if (!fs.existsSync(ASSETS)) {
  console.error('run from the repository root (docs/assets/products missing)');
  process.exit(1);
}

const probe = spawnSync('ffmpeg', ['-hide_banner', '-version'], { encoding: 'utf8' });
if (probe.status !== 0) {
  console.error('ffmpeg not found on PATH');
  process.exit(1);
}

function webp(src, dest, filter, quality) {
  const args = ['-hide_banner', '-loglevel', 'error', '-y', '-i', src,
    '-vf', filter, '-c:v', 'libwebp', '-quality', String(quality),
    '-compression_level', '6', '-preset', 'picture', dest];
  const r = spawnSync('ffmpeg', args, { encoding: 'utf8' });
  if (r.status !== 0) {
    console.error(`FAIL ${path.basename(dest)}: ${(r.stderr || '').trim().split('\n').pop()}`);
    return 0;
  }
  return fs.statSync(dest).size;
}

let n = 0, before = 0, after = 0;
const fmt = b => (b / 1024).toFixed(1) + ' KB';

for (const slug of fs.readdirSync(ASSETS)) {
  const dir = path.join(ASSETS, slug);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const f of fs.readdirSync(dir)) {
    if (!/\.(png|jpe?g)$/i.test(f)) continue;
    const src = path.join(dir, f);
    const base = f.replace(/\.(png|jpe?g)$/i, '');
    const jobs = [];
    if (/^icon-512/.test(base)) {
      jobs.push({ out: 'icon-96.webp', filter: 'scale=96:96:flags=lanczos', q: 82 });
      jobs.push({ out: 'icon-264.webp', filter: 'scale=264:264:flags=lanczos', q: 82 });
    } else if (/^shot-/.test(base)) {
      jobs.push({ out: base + '.webp', filter: "scale='min(720,iw)':-2:flags=lanczos", q: 78 });
    } else if (/^banner-/.test(base)) {
      jobs.push({ out: base + '.webp', filter: "scale='min(1200,iw)':-2:flags=lanczos", q: 78 });
    }
    for (const j of jobs) {
      const dest = path.join(dir, j.out);
      const size = webp(src, dest, j.filter, j.q);
      if (size) {
        n++; before += fs.statSync(src).size; after += size;
        console.log(`${slug}/${f} -> ${j.out}  ${fmt(fs.statSync(src).size)} => ${fmt(size)}`);
      }
    }
  }
}
console.log(`\n${n} derivatives written. source ${fmt(before)} -> webp ${fmt(after)}`);

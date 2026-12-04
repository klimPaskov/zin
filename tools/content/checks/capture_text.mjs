// Text on game captures: ink height and contrast (the interface audit's faults 6 to 8, docs/plans/audit_20261121/interface.md §7; the
// lane's rule 6, capitals of at least 11 px). Offline renders cannot judge this: only the game draws the real faces at the real size, so
// this check reads named regions of a capture of the isolated Linux run.
//
//   node tools/content/checks/capture_text.mjs <regions.json> <capture folder> [--only <picture>] [--json]
//
// regions.json (docs/plans/interface_r3/capture/text_regions.json): { "defaults": { "minInk": 11, "minContrast": 4.5 },
//   "<picture name, e.g. d02>": [ { "name": "...", "rect": [x, y, w, h], "minInk"?, "minContrast"?, "note"? } ] }
// Each rect is drawn tight round one line of one text (a label, a value). In it the pixels split in two by Otsu's threshold on
// luminance; the smaller class is the ink. Ink height is the tallest run of rows that hold ink (one line: capital or ascender to baseline,
// plus any descender). Contrast is the WCAG ratio of the median colour of the ink's core (its half farthest from the threshold) against
// the median ground. A region fails under its minimum; the exit code is 1 when any region fails, 2 on a missing picture.
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

const lin = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
export const luminance = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
export const contrast = (a, b) => { const x = luminance(a), y = luminance(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const median = xs => { const s = [...xs].sort((a, b) => a - b); return s.length ? s[s.length >> 1] : 0; };
const medianColour = px => [0, 1, 2].map(i => median(px.map(p => p[i])));

function otsu(values) {
  const hist = new Array(256).fill(0);
  for (const v of values) hist[Math.max(0, Math.min(255, Math.round(v)))]++;
  const total = values.length;
  let sum = 0; for (let i = 0; i < 256; i++) sum += i * hist[i];
  let sumB = 0, wB = 0, best = 0, t = 128;
  for (let i = 0; i < 256; i++) {
    wB += hist[i]; if (!wB) continue;
    const wF = total - wB; if (!wF) break;
    sumB += i * hist[i];
    const mB = sumB / wB, mF = (sum - sumB) / wF, between = wB * wF * (mB - mF) ** 2;
    if (between > best) { best = between; t = i; }
  }
  return t;
}

// Measures one region of raw RGB(A) pixels { data, width, channels }.
export function measureRegion(img, [x0, y0, w, h]) {
  const px = [], lum = [];
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) {
    const o = (y * img.width + x) * img.channels, p = [img.data[o], img.data[o + 1], img.data[o + 2]];
    px.push(p); lum.push(Math.round(255 * Math.sqrt(luminance(p))));
  }
  const t = otsu(lum);
  const above = lum.filter(v => v > t).length, inkIsLight = above <= lum.length - above;
  const isInk = v => (inkIsLight ? v > t : v <= t);
  const ink = [], ground = [];
  lum.forEach((v, i) => (isInk(v) ? ink : ground).push(i));
  // the ink's core: its half farthest from the threshold, so anti-aliased edges do not pull the colour toward the ground
  const core = [...ink].sort((a, b) => Math.abs(lum[b] - t) - Math.abs(lum[a] - t)).slice(0, Math.max(1, ink.length >> 1));
  const fg = medianColour(core.map(i => px[i])), bg = medianColour(ground.map(i => px[i]));
  // ink rows: a row holds ink when any pixel of it is ink; a single empty row inside a run (a thin stroke's gap) does not end the run
  // strong ink: nearer the core's tone than the threshold (a plate's mid-tone edge or a soft shadow does not count as text)
  const coreLum = median(core.map(i => lum[i])), strong = (t + coreLum) / 2;
  const inkSet = new Set(ink.filter(i => (inkIsLight ? lum[i] >= strong : lum[i] <= strong)));
  // a row inked across most of its width is a plate's edge or a rule, not text
  const rows = Array.from({ length: h }, (_, r) => { let n = 0; for (let c = 0; c < w; c++) if (inkSet.has(r * w + c)) n++; return n > 0 && n < 0.7 * w; });
  let run = 0, gap = 0, tallest = 0;
  for (const r of rows) {
    if (r) { run += 1 + gap; gap = 0; } else if (run && gap === 0) gap = 1; else { run = 0; gap = 0; }
    tallest = Math.max(tallest, run);
  }
  return { ink: tallest, contrast: Math.round(contrast(fg, bg) * 100) / 100, fg, bg, inkShare: Math.round(1000 * ink.length / lum.length) / 1000 };
}

export async function checkCaptures(regionsFile, folder, { only } = {}) {
  const spec = JSON.parse(readFileSync(regionsFile, 'utf8'));
  const def = { minInk: 11, minContrast: 4.5, ...(spec.defaults ?? {}) };
  const rows = [], missing = [];
  for (const [pic, regions] of Object.entries(spec)) {
    if (pic === 'defaults' || pic === 'about' || !Array.isArray(regions) || (only && pic !== only)) continue;
    const file = path.join(folder, `${pic}.png`);
    if (!existsSync(file)) { missing.push(pic); continue; }
    const { data, info } = await sharp(file).raw().toBuffer({ resolveWithObject: true });
    const img = { data, width: info.width, channels: info.channels };
    for (const r of regions) {
      const m = measureRegion(img, r.rect);
      const minInk = r.minInk ?? def.minInk, minContrast = r.minContrast ?? def.minContrast;
      rows.push({ picture: pic, name: r.name, ...m, minInk, minContrast, pass: m.ink >= minInk && m.contrast >= minContrast, note: r.note });
    }
  }
  return { rows, missing };
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  const [regionsFile, folder] = process.argv.slice(2).filter(a => !a.startsWith('--'));
  if (!regionsFile || !folder) { console.error('usage: capture_text.mjs <regions.json> <capture folder> [--only dNN] [--json]'); process.exit(2); }
  const oi = process.argv.indexOf('--only');
  const { rows, missing } = await checkCaptures(regionsFile, folder, { only: oi > 0 ? process.argv[oi + 1] : undefined });
  if (process.argv.includes('--json')) console.log(JSON.stringify({ rows, missing }, null, 1));
  else {
    console.log('| Picture | Text | Ink px | Contrast | Verdict |\n|---|---|---|---|---|');
    for (const r of rows) console.log(`| ${r.picture} | ${r.name} | ${r.ink} (min ${r.minInk}) | ${r.contrast}:1 (min ${r.minContrast}) | ${r.pass ? 'pass' : '**fails**'} |`);
    if (missing.length) console.log(`\nMissing pictures: ${missing.join(', ')}`);
  }
  process.exit(missing.length ? 2 : rows.some(r => !r.pass) ? 1 : 0);
}

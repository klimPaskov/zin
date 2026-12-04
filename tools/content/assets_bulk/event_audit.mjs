// Bulk asset redraw (owner answer 204): runs the event style gate (lib/event_style.mjs) over the approved first ten and over every
// cut event sheet, and writes docs/plans/assets_bulk/event_style_audit.json with each panel's measures and each sheet's fails, so
// the gate can be seen to tell the first ten from the drifted batches before event drawing resumes.
//
//   node tools/content/assets_bulk/event_audit.mjs            prints a summary per batch and writes the audit file
import { readdirSync, existsSync, writeFileSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { styleFails, STYLE_GATE } from '../lib/event_style.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const B = path.join(ROOT, 'docs/assets/assets_bulk/batches');
const FIRST = path.join(ROOT, 'docs/plans/assets_bulk/event_style');
const pngs = d => readdirSync(d).filter(n => /^zin_.*\.png$/.test(n)).sort().map(n => ({ key: n.slice(0, -4), buf: readFileSync(path.join(d, n)) }));

const groups = [];
if (existsSync(FIRST)) {
  const all = pngs(FIRST);
  for (let i = 0; i < all.length; i += 4) groups.push({ batch: 'first_ten', sheet: `first_ten-${i / 4 + 1}`, pieces: all.slice(i, i + 4) });
}
for (const b of readdirSync(B).filter(n => /^b\d+$/.test(n)).sort()) {
  for (const s of readdirSync(path.join(B, b)).filter(n => /^event-/.test(n)).sort()) groups.push({ batch: b, sheet: s, pieces: pngs(path.join(B, b, s)) });
}
const out = { about: 'Event style gate audit (owner answer 204). Written by tools/content/assets_bulk/event_audit.mjs.', gate: STYLE_GATE, sheets: [] };
const sum = new Map();
for (const g of groups) {
  if (!g.pieces.length) continue;
  const r = await styleFails(g.pieces);
  out.sheets.push({ batch: g.batch, sheet: g.sheet, fails: r.fails, same: r.same, panels: r.measures });
  const s = sum.get(g.batch) ?? { panels: 0, failPanels: 0, failSheets: 0, sheets: 0, score: 0 };
  s.sheets++; s.panels += g.pieces.length; s.score += r.measures.reduce((t, m) => t + m.score, 0);
  s.failPanels += new Set(r.fails.filter(f => /too dark|too grey/.test(f)).map(f => f.split(':')[0])).size;
  if (r.fails.length) s.failSheets++;
  sum.set(g.batch, s);
}
writeFileSync(path.join(ROOT, 'docs/plans/assets_bulk/event_style_audit.json'), JSON.stringify(out, null, 1) + '\n');
for (const [b, s] of sum) console.log(`${b.padEnd(10)} mean score ${(s.score / s.panels).toFixed(1)}  panels failing ${s.failPanels}/${s.panels}  sheets failing ${s.failSheets}/${s.sheets}`);

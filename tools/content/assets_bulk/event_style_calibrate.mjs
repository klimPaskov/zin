// Owner answer 221: measures rows A (the shipped event art, art/source/events, news pictures left out), B (the approved first ten,
// docs/plans/assets_bulk/event_style, grouped as the sheets event-001 to 003) and C (the six refused sheets, event-233, 240, 245,
// 246, 249 and 253, from their cut panels) with the style gate (lib/event_style.mjs), and writes
// docs/plans/assets_bulk/event_style_221.json: each panel's measures and each sheet's fails. Row C's panels are untracked working
// files, so their measures are kept here; event_style.test.mjs judges them with the gate's rules.
//
//   node tools/content/assets_bulk/event_style_calibrate.mjs
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { panelStyle, judgeStyle, STYLE_GATE } from '../lib/event_style.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const json = p => JSON.parse(readFileSync(path.join(ROOT, p), 'utf8'));
const r3 = v => (Array.isArray(v) ? v.map(r3) : typeof v === 'number' ? Math.round(v * 1000) / 1000 : v);
const round = m => Object.fromEntries(Object.entries(m).map(([k, v]) => [k, r3(v)]));
const measure = async (key, file) => ({ key, ...round(await panelStyle(readFileSync(file))) });
export const ROW_A_SHOWN = ['court_feast', 'einar_landfall', 'beat_dragon_pact', 'beat_forest_bearer'];
export const REFUSED = { 'event-233': 'b083', 'event-240': 'b083', 'event-245': 'b084', 'event-246': 'b084', 'event-249': 'b084', 'event-253': 'b084' };
const sheets = json('docs/plans/assets_bulk/event_sheets.json').sheets;

const out = { about: 'Style gate calibration for owner answer 221 (rows A and B pass, the refused row C fails). Written by tools/content/assets_bulk/event_style_calibrate.mjs.', gate: STYLE_GATE, rowA: [], rowB: [], rowC: [] };
const A = path.join(ROOT, 'art/source/events');
for (const f of readdirSync(A).filter(n => n.endsWith('.png') && !/_news\.png$/.test(n)).sort()) out.rowA.push(await measure(f.slice(0, -4), path.join(A, f)));
const shownA = ROW_A_SHOWN.map(k => out.rowA.find(m => m.key === k));
out.rowA_shown = { panels: ROW_A_SHOWN, fails: judgeStyle(shownA) };
for (const s of ['event-001', 'event-002', 'event-003']) {
  const panels = [];
  for (const k of sheets.find(x => x.sheet === s).keys) panels.push(await measure(k, path.join(ROOT, 'docs/plans/assets_bulk/event_style', `${k}.png`)));
  out.rowB.push({ sheet: s, panels, fails: judgeStyle(panels) });
}
for (const [s, b] of Object.entries(REFUSED)) {
  const dir = json(`docs/plans/assets_bulk/batches/${b}.status.json`).sheets[s].dir;
  const panels = [];
  for (const k of sheets.find(x => x.sheet === s).keys) panels.push(await measure(k, path.join(ROOT, dir, `${k}.png`)));
  out.rowC.push({ sheet: s, panels, fails: judgeStyle(panels) });
}
out.rowA_panel_fails = out.rowA.flatMap(m => judgeStyle([m]));
// The brown first ten of answer 221 (b116 v1, before its edits), kept as measured: it must fail the colour rules.
const prior = (() => { try { return json('docs/plans/assets_bulk/event_style_221.json').rowBrown; } catch { return null; } })();
out.rowBrown = prior?.length ? prior.map(r => ({ ...r, fails: judgeStyle(r.panels) })) : [];
if (!out.rowBrown.length) for (const s of ['event-a221-01', 'event-a221-02', 'event-a221-03']) {
  const st = json('docs/plans/assets_bulk/batches/b116.status.json').sheets[s];
  if (!/-v1\.png$/.test(st.raw)) continue;
  const panels = [];
  for (const k of sheets.find(x => x.sheet === s).keys) panels.push(await measure(k, path.join(ROOT, st.dir, `${k}.png`)));
  out.rowBrown.push({ sheet: `${s} v1`, panels, fails: judgeStyle(panels) });
}
writeFileSync(path.join(ROOT, 'docs/plans/assets_bulk/event_style_221.json'), JSON.stringify(out, null, 1) + '\n');
console.log(`row A: ${out.rowA.length} pictures, ${out.rowA_panel_fails.length} panel fails; the four shown as one sheet: ${out.rowA_shown.fails.length ? out.rowA_shown.fails.join('; ') : 'pass'}`);
for (const r of out.rowB) console.log(`row B ${r.sheet}: ${r.fails.length ? r.fails.join('; ') : 'pass'}`);
for (const r of out.rowC) console.log(`row C ${r.sheet}: ${r.fails.length} fails: ${r.fails.join('; ')}`);
for (const r of out.rowBrown) console.log(`brown ${r.sheet}: ${r.fails.length} fails: ${r.fails.join('; ')}`);

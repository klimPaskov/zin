// Bulk asset redraw (owner answer 204, plan approved by the lead on 23 November 2026): the event scenes to rewrite before the
// events are drawn again. For every reviewed event sheet that fails the style gate (event_style_audit.json) or shows a named figure,
// and for every undrawn event batch, it lists each scene with its event's title and text, the named figures (with their canon look)
// and why the sheet is redrawn, in the approved order: event-026, the other Aurevan sheets, the other figure sheets, the style-only
// failures, then the undrawn batches. Writes docs/plans/assets_bulk/event_rewrites.json.
//
//   node tools/content/assets_bulk/event_rewrites.mjs
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { figureAnchors } from './event_sheets.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const DIR = path.join(ROOT, 'docs/plans/assets_bulk');
const j = p => JSON.parse(readFileSync(p, 'utf8'));
const scenes = new Map(j(path.join(DIR, 'event_scenes.json')).scenes.map(x => [x.key, x.scene]));
const man = j(path.join(DIR, 'event_manifest.json'));
const beat = new Map([...man.beats.map(b => [b.key, { title: b.title, text: b.desc }]), ...man.flavour.map(f => [f.key, { title: `Flavour: ${f.region}, ${f.theme}`, text: f.desc ?? '' }])]);
const sheets = j(path.join(DIR, 'event_sheets.json')).sheets;
const audit = existsSync(path.join(DIR, 'event_style_audit.json')) ? j(path.join(DIR, 'event_style_audit.json')).sheets : [];
const batches = readdirSync(path.join(DIR, 'batches')).filter(n => /^b\d+\.json$/.test(n)).map(n => j(path.join(DIR, 'batches', n))).filter(b => b.method === 'event');

const out = [];
for (const b of batches) {
  const sf = path.join(DIR, 'batches', `${b.batch}.subjects.json`);
  const own = existsSync(sf) ? new Map(j(sf).map(x => [x.key, x.subject])) : new Map();
  const drawn = existsSync(path.join(DIR, 'batches', `${b.batch}.status.json`));
  for (const name of b.sheets) {
    const sh = sheets.find(s => s.sheet === name);
    if (!sh || sh.keys.length !== 4) continue;
    const texts = sh.keys.map(k => `${own.get(k) ?? scenes.get(k) ?? ''} ${beat.get(k)?.title ?? ''} ${beat.get(k)?.text ?? ''}`);
    const figs = figureAnchors(texts);
    const a = audit.find(x => x.batch === b.batch && x.sheet === name);
    const style = a?.fails ?? [];
    if (drawn && !figs.length && !style.length) continue;
    const rank = !drawn ? 4 : name === 'event-026' ? 0 : figs.some(f => f.name === 'Aurevan') ? 1 : figs.length ? 2 : 3;
    out.push({
      rank, batch: b.batch, sheet: name, drawn,
      why: [...style, ...figs.map(f => `${f.name} in picture ${f.panels.join(', ')}`)],
      figures: figs.map(f => ({ name: f.name, look: f.look, panels: f.panels })),
      scenes: sh.keys.map(k => ({ key: k, title: beat.get(k)?.title ?? null, text: beat.get(k)?.text ?? null, scene: own.get(k) ?? scenes.get(k) ?? null })),
    });
  }
}
out.sort((x, y) => x.rank - y.rank || (x.batch < y.batch ? -1 : 1) || (x.sheet < y.sheet ? -1 : 1));
writeFileSync(path.join(DIR, 'event_rewrites.json'), JSON.stringify({ about: 'Event scenes to rewrite (owner answer 204). Written by tools/content/assets_bulk/event_rewrites.mjs; rank 0 event-026, 1 Aurevan sheets, 2 other figure sheets, 3 style-only failures, 4 undrawn batches.', sheets: out }, null, 1) + '\n');
const byRank = {}; for (const o of out) byRank[o.rank] = (byRank[o.rank] ?? 0) + 1;
const byBatch = {}; for (const o of out) byBatch[o.batch] = (byBatch[o.batch] ?? 0) + 1;
console.log(JSON.stringify({ sheets: out.length, byRank, byBatch }));

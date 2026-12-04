// Owner answer 213: briefs for the realm families built on the accepted c200 field. Each cell is one realm's start flag: its people's main
// real-flag cut (families[people].base), with the realm's own charge and colours. Up to six cells to a sheet, each cell described in full,
// the sheet's peoples' real flags sent as references (production/flag_sources_200.json). Every design passes the bird, text, battle-banner
// and named-figure checks first.
//   node docs/plans/flags_v2/scripts/families213.mjs <root> <families.json> <flag_sources.json> <out briefs.json> <first sheet> [TAG,TAG,...]
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const [root, fPath, sPath, out, first, only] = process.argv.slice(2);
const m = await import(pathToFileURL(`${root}/tools/content/heraldry/flags_v2.mjs`).href);
const F = JSON.parse(fs.readFileSync(fPath, 'utf8'));
const src = Object.fromEntries(JSON.parse(fs.readFileSync(sPath, 'utf8')).people.map((e) => [e.id, e]));
const pick = only ? new Set(only.split(',')) : null;
const realms = F.realms.filter((r) => !pick || pick.has(r.tag));
const bad = [];
const cells = realms.map((r) => {
  const charge = `${r.name}: copy ${F.families[r.people].base}; in this flag ${r.charge}`;
  const one = { [r.tag]: { family: 'concept', start: 'x', arms: charge, ideology: { x: { arms: charge } } } };
  bad.push(...m.lintCulture(charge).map((f) => `${r.tag}: ${f}`), ...m.lintBannerText(charge, m.RULES.realms[r.tag]).map((f) => `${r.tag}: ${f}`), ...m.lintBanner(one), ...m.lintAbstract(one));
  return { n: r.tag, tag: r.tag, people: r.people, group: r.people, label: `${r.name} (${r.tag})`, charge, short: `${r.name}: ${r.charge}`, why: r.why };
});
if (bad.length) {
  console.error(bad.join('\n'));
  process.exit(1);
}
const sheets = [];
// At most three flags to a row: the 1600x640 canvas cut into five columns gives tall cells (320x640) and the model draws tall flags, not
// 41:26 (sheets 500 and 501, 23 November 2026). Sheets hold 2x3, 2x2, 1x3 or 1x2, never a lone odd row.
for (let i = 0, num = +first; i < cells.length; num += 1) {
  const left = cells.length - i;
  const size = left >= 6 ? 6 : left === 5 ? 3 : left;
  const take = cells.slice(i, i + size);
  i += size;
  const cols = take.length === 6 ? 3 : take.length === 4 ? 2 : take.length;
  const rows = [take.slice(0, cols), take.slice(cols)].filter((r) => r.length);
  if (rows.length === 2 && rows[1].length !== rows[0].length) throw new Error(`sheet ${num}: uneven rows`);
  const one = new Set(take.map((c) => c.people)).size === 1 ? take[0].people : null;
  const brief = m.realFlagBrief(rows.map((r) => (one
    ? { title: 'realm flags of one people, after the real flag shown in the reference image', base: `copy ${F.families[one].base}`, cells: r.map((c) => ({ ...c, charge: c.short })) }
    : { title: 'realm flags, each after its people\'s real flag shown in the reference images', base: 'each cell is described in full', cells: r })));
  if (brief.length > 4000) throw new Error(`sheet ${num}: brief ${brief.length}`);
  // A family may name its own real flag (ref_id in flag_sources_200.json); otherwise its people's.
  const refs = [...new Set(take.map((c) => c.people))].slice(0, 3).map((p) => ({ path: src[F.families[p].ref_id ?? p].local, role: 'style_anchor' }));
  sheets.push({ number: num, rows: rows.length, cols, references: refs, cells: take, brief });
}
fs.writeFileSync(out, JSON.stringify(sheets, null, 1) + '\n');
for (const s of sheets) console.log(s.number, `${s.rows}x${s.cols}`, s.cells.map((c) => c.tag).join(' '), s.brief.length);

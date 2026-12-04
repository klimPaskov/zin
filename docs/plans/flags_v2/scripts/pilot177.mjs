// Owner answer 177 pilot briefs: one 2x3 sheet per realm (four numbered start options, then its Shadow and one other government), in the
// banner style of flags_v2.mjs bannerBrief, after every design check.
//   node docs/plans/flags_v2/scripts/pilot177.mjs <root> <pilot.json> <out briefs.json> <first sheet number>
// Checks per design: lintBannerStyle (no ordinaries or shapes, not only black and white, no birds or fish), the battle-banner words
// (lintBanner: thin lines, small marks, corner marks) and the named-figure check (lintAbstract). Any finding stops the build.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const [root, pilotPath, out, first] = process.argv.slice(2);
const m = await import(pathToFileURL(`${root}/tools/content/heraldry/flags_v2.mjs`).href);
const pilot = JSON.parse(fs.readFileSync(pilotPath, 'utf8'));
const bad = [];
for (const r of pilot.realms) {
  for (const c of r.cells) {
    const one = { [c.id]: { family: r.family, start: 'x', arms: c.arms, ideology: { x: { arms: c.arms } } } };
    bad.push(...m.lintBannerStyle(c.arms, r.family).map((f) => `${c.id}: ${f}`), ...m.lintBannerText(c.arms, m.RULES.realms[r.tag]).map((f) => `${c.id}: ${f}`), ...m.lintBanner(one), ...m.lintAbstract(one));
  }
}
if (bad.length) {
  console.error(bad.join('\n'));
  process.exit(1);
}
const sheets = pilot.realms.map((r, i) => {
  const rows = [0, 1].map((k) => ({ title: `${r.name}, banners of one people`, cells: r.cells.slice(k * 3, k * 3 + 3).map((c) => ({ ...c, tag: r.tag, group: c.id.split('-')[1] })) }));
  const brief = m.bannerBrief(rows);
  if (brief.length > 4000) throw new Error(`${r.tag} brief ${brief.length}`);
  return { number: +first + i, rows: 2, cols: 3, cells: rows.flatMap((x) => x.cells), brief };
});
fs.writeFileSync(out, JSON.stringify(sheets, null, 1) + '\n');
for (const s of sheets) console.log(s.number, s.cells[0].tag, s.brief.length);

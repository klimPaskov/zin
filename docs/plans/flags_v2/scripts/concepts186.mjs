// Owner answer 186: briefs for the numbered field of flag concepts, eight to a 2x4 sheet, after the checks that still hold for every flag
// (no birds or fish, no text, the battle-banner words for thin lines, small marks and corner marks, a named figure).
//   node docs/plans/flags_v2/scripts/concepts186.mjs <root> <concepts.json> <out briefs.json> <first sheet>
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const [root, path, out, first] = process.argv.slice(2);
const m = await import(pathToFileURL(`${root}/tools/content/heraldry/flags_v2.mjs`).href);
const { concepts } = JSON.parse(fs.readFileSync(path, 'utf8'));
const bad = [];
for (const c of concepts) {
  const one = { [`C${c.n}`]: { family: 'concept', start: 'x', arms: c.arms, ideology: { x: { arms: c.arms } } } };
  bad.push(...m.lintCulture(c.arms).map((f) => `${c.n}: ${f}`), ...m.lintBannerText(c.arms, {}).map((f) => `${c.n}: ${f}`), ...m.lintBanner(one), ...m.lintAbstract(one));
}
if (bad.length) {
  console.error(bad.join('\n'));
  process.exit(1);
}
const sheets = [];
for (let i = 0; i < concepts.length; i += 8) {
  const take = concepts.slice(i, i + 8);
  const rows = [take.slice(0, 4), take.slice(4, 8)].filter((r) => r.length).map((cells) => ({ cells }));
  const brief = m.conceptBrief(rows);
  if (brief.length > 4000) throw new Error(`sheet ${+first + i / 8}: brief ${brief.length}`);
  sheets.push({ number: +first + i / 8, rows: rows.length, cols: rows[0].cells.length, cells: take.map((c) => ({ ...c, tag: `C${c.n}`, group: 'concept', label: `concept ${c.n}` })), brief });
}
fs.writeFileSync(out, JSON.stringify(sheets, null, 1) + '\n');
for (const s of sheets) console.log(s.number, s.cells[0].n, s.cells.at(-1).n, s.brief.length);

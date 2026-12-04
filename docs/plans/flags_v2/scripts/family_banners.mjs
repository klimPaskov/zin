// Briefs for one family in the banner style (owner answers 177 and 180): two realms to a 2x4 sheet, each row a realm's four governments.
//   node docs/plans/flags_v2/scripts/family_banners.mjs <root> <out briefs.json> <first sheet> "<TAG TAG ...>"
// Every government's design must pass lintBannerStyle, lintBannerText, lintBanner and lintAbstract first.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const [root, out, first, list] = process.argv.slice(2);
const m = await import(pathToFileURL(`${root}/tools/content/heraldry/flags_v2.mjs`).href);
const R = m.RULES.realms;
const G = [['neutrality', 'Wild'], ['democratic', 'Light'], ['fascism', 'Dominion'], ['communism', 'Shadow']];
const tags = list.split(/\s+/).filter(Boolean);
const bad = [];
const rows = tags.map((t) => {
  const r = R[t];
  const cells = G.map(([g, name]) => {
    const arms = g === r.start ? r.arms : r.ideology[g].arms;
    bad.push(...m.lintBannerStyle(arms, r.family).map((f) => `${t} ${g}: ${f}`), ...m.lintBannerText(arms, r).map((f) => `${t} ${g}: ${f}`));
    return { n: `${t}-${g}`, tag: t, group: g, label: `${r.name}, ${name}${g === r.start ? ' (start)' : ''}`, arms };
  });
  return { title: `${r.name}, the four banners of one realm`, cells };
});
bad.push(...m.lintBanner(R, tags), ...m.lintAbstract(R, tags));
if (bad.length) {
  console.error(bad.join('\n'));
  process.exit(1);
}
const sheets = [];
for (let i = 0; i < rows.length; i += 2) {
  const pair = rows.slice(i, i + 2);
  const brief = m.bannerBrief(pair);
  if (brief.length > 4000) throw new Error(`sheet ${+first + i / 2}: brief ${brief.length}`);
  sheets.push({ number: +first + i / 2, rows: pair.length, cols: 4, cells: pair.flatMap((p) => p.cells), brief });
}
fs.writeFileSync(out, JSON.stringify(sheets, null, 1) + '\n');
for (const s of sheets) console.log(s.number, s.cells[0].tag, s.cells.at(-1).tag, s.brief.length);

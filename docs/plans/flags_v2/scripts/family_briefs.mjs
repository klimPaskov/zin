// Flat-finish family production (answers 140 to 143): every government of each realm, its start flag the arms; two realms to a 2x4 sheet.
// node prod2_briefs.mjs <root> <out.json> <first> <tags> [extra cells json]
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
const [root, out, first, tagList, extraPath] = process.argv.slice(2);
const m = await import(pathToFileURL(`${root}/tools/content/heraldry/flags_v2.mjs`).href);
const R = m.RULES.realms;
const N = { neutrality: 'Wild', democratic: 'Light', fascism: 'Dominion', communism: 'Shadow' };
const SKULL = ' Every skull is a heraldic skull: bone shapes with cheekbones and a row of proper teeth, never a clip-art icon.';
const kinOf = (r) => {
  return '';
};
const cells = [];
for (const tag of tagList.split(',')) {
  const r = R[tag];
  // Answer 152: no flag rests on a bare geometric mark; every government carries a named figure.
  const abstract = m.lintAbstract(R, [tag]);
  if (abstract.length) throw new Error(abstract.join('\n'));
  for (const g of ['neutrality', 'democratic', 'fascism', 'communism']) {
    let arms = g === r.start ? r.arms : r.ideology[g].arms;
    const k = kinOf(r); if (k && !arms.includes(k)) arms += `, ${k}`;
    const p = m.lintCulture(arms, r.family); if (p.length) throw new Error(`${tag} ${g}: ${p}`);
    if (/\b(rook|owl|crow|raven|eagle|hawk|heron|crane|swan)\b/i.test(arms)) throw new Error(`${tag} ${g}: a bird`);
    cells.push({ n: `${tag}-${g}`, tag, group: g, label: `${r.name}, ${N[g]}`, arms });
  }
}
if (extraPath) cells.push(...JSON.parse(fs.readFileSync(extraPath, 'utf8')));
const sheets = [];
for (let i = 0, n = +first; i < cells.length; n += 1) {
  const take = cells.slice(i, i + 8); i += take.length;
  const [rows, cols] = take.length === 8 ? [2, 4] : take.length === 6 ? [2, 3] : take.length === 4 ? [1, 4] : take.length === 3 ? [1, 3] : take.length === 2 ? [1, 2] : [0, 0];
  if (!rows) throw new Error(`sheet ${n} has ${take.length} cells`);
  const rowList = Array.from({ length: rows }, (_, k) => ({ title: 'flags of separate realms', cells: take.slice(k * cols, k * cols + cols) }));
  let brief = m.cellsBrief(rowList);
  const mantle = [...new Set(take.filter((c) => c.mantle).map((c) => R[c.tag].name))];
  if (take.some((c) => /skull/i.test(c.arms))) brief += SKULL;
  if (brief.length > 4000) throw new Error(`sheet ${n} brief ${brief.length}`);
  sheets.push({ number: n, rows, cols, cells: take, brief });
  console.log(n, `${rows}x${cols}`, take.map((c) => c.n).join(' '), brief.length);
}
fs.writeFileSync(out, JSON.stringify(sheets, null, 1) + '\n');

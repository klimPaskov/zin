// Owner answer 200: briefs for the concept field built on real flags. Each row is one people: its base copies its real flag
// (production/flag_sources_200.json, sent as the row's reference image), and its cells change only the charge. Two peoples to a 2x3 sheet;
// the lettered banners of answer 191 follow on their own sheets, each with its people's real flag. Every concept passes the bird, text,
// battle-banner and named-figure checks first.
//   node docs/plans/flags_v2/scripts/concepts200.mjs <root> <concepts_200.json> <flag_sources_200.json> <banner_language.json> <out briefs.json> <first sheet>
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const [root, cPath, sPath, lPath, out, first] = process.argv.slice(2);
const m = await import(pathToFileURL(`${root}/tools/content/heraldry/flags_v2.mjs`).href);
const C = JSON.parse(fs.readFileSync(cPath, 'utf8'));
const src = Object.fromEntries(JSON.parse(fs.readFileSync(sPath, 'utf8')).people.map((e) => [e.id, e]));
const lang = Object.fromEntries(JSON.parse(fs.readFileSync(lPath, 'utf8')).peoples.map((p) => [p.id, p]));
const TEXT = new Set(['noric']);
let n = 0;
const bad = [];
const check = (id, arms, realm) => {
  const one = { [id]: { family: 'concept', start: 'x', arms, ideology: { x: { arms } } } };
  bad.push(...m.lintCulture(arms).map((f) => `${id}: ${f}`), ...m.lintBannerText(arms, realm).map((f) => `${id}: ${f}`), ...m.lintBanner(one), ...m.lintAbstract(one));
};
const rows = Object.entries(C.peoples).map(([pid, p]) => {
  const cells = p.charges.map(([charge, why]) => {
    n += 1;
    check(`C${n}`, `${p.base}; ${charge}`, TEXT.has(pid) ? { banner_text: 'yes' } : {});
    return { n, people: pid, charge, why, object: charge.includes('(object)') };
  });
  return { pid, title: `${lang[pid].people}, after ${src[pid].file.replace(/^File:/, '')}`, base: p.base, cells };
});
const lettered = C.lettered.map((l) => {
  n += 1;
  check(`C${n}`, l.arms, m.RULES.realms[l.realm]);
  return { n, people: l.people, realm: l.realm, charge: l.arms, why: l.why, text: true };
});
if (bad.length) {
  console.error(bad.join('\n'));
  process.exit(1);
}
const sheets = [];
let num = +first;
for (let i = 0; i < rows.length; i += 2) {
  const pair = rows.slice(i, i + 2);
  const brief = m.realFlagBrief(pair);
  if (brief.length > 4000) throw new Error(`sheet ${num}: brief ${brief.length}`);
  sheets.push({ number: num++, rows: pair.length, cols: 3, references: pair.map((r) => ({ path: src[r.pid].local, role: 'style_anchor' })),
    cells: pair.flatMap((r) => r.cells.map((c) => ({ ...c, tag: `C${c.n}`, group: r.pid, label: `${r.pid}: concept ${c.n}` }))), brief });
}
const sizes = lettered.length % 3 === 1 ? [...Array(Math.floor(lettered.length / 3) - 1).fill(3), 4] : Array(Math.ceil(lettered.length / 3)).fill(3);
for (let i = 0, k = 0; i < lettered.length; i += sizes[k++]) {
  const take = lettered.slice(i, i + sizes[k]);
  const pr = [...new Set(take.map((c) => c.people))];
  const row = { title: `lettered banners, each after its people's real flag shown in the reference images (${pr.map((p) => src[p].file.replace(/^File:/, '')).join('; ')}), every letter, rune or glyph large and clear`, base: 'each cell is described in full', cells: take };
  const brief = m.realFlagBrief([row]);
  if (brief.length > 4000) throw new Error(`sheet ${num}: brief ${brief.length}`);
  sheets.push({ number: num++, rows: 1, cols: take.length, references: pr.slice(0, 3).map((p) => ({ path: src[p].local, role: 'style_anchor' })),
    cells: take.map((c) => ({ ...c, tag: `C${c.n}`, group: c.people, label: `${c.realm}: concept ${c.n}` })), brief });
}
fs.writeFileSync(out, JSON.stringify(sheets, null, 1) + '\n');
const objects = rows.flatMap((r) => r.cells).filter((c) => c.object).length + 1;
console.log(sheets.length, 'sheets,', n, 'concepts,', objects, 'objects (with the lettered hold-door)');
for (const s of sheets) console.log(s.number, s.rows + 'x' + s.cols, [...new Set(s.cells.map((c) => c.group))].join(' + '), s.brief.length);

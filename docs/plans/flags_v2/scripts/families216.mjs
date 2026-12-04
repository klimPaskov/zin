// Owner answer 216 ("A, and scale"): briefs for a family's flags, realm by government. A family file lists, per realm, each government's
// cell: which cut it uses (main or alt, from families[people].base / alt_base), its colours and charge, and why. Up to six cells to a sheet,
// at most three to a row; cells of one people share the base given once per row, otherwise each cell is described in full. Every design
// passes the bird, text, battle-banner and named-figure checks first, and must not name a pure white field.
//   node docs/plans/flags_v2/scripts/families216.mjs <root> <families.json> <family_cells.json> <flag_sources.json> <out briefs.json> <first sheet>
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const [root, fPath, cPath, sPath, out, first] = process.argv.slice(2);
const m = await import(pathToFileURL(`${root}/tools/content/heraldry/flags_v2.mjs`).href);
const F = JSON.parse(fs.readFileSync(fPath, 'utf8'));
const C = JSON.parse(fs.readFileSync(cPath, 'utf8'));
const src = Object.fromEntries(JSON.parse(fs.readFileSync(sPath, 'utf8')).people.map((e) => [e.id, e]));
const fam = F.families[C.people];
const N = { neutrality: 'Wild', democratic: 'Light', fascism: 'Dominion', communism: 'Shadow' };
const bad = [];
// A cell marked keep (an accepted start flag) is shown on the page from its earlier sheet and not drawn again.
const cells = C.cells.filter((c) => !c.keep).map((c) => {
  const base = c.cut === 'alt' ? fam.alt_base : fam.base;
  const short = `${c.name}, ${N[c.gov]}: ${c.charge}`;
  const full = `${c.name}, ${N[c.gov]}: copy ${base}; in this flag ${c.charge}`;
  if (/\bpure white\b|\bwhite field\b|\bfield white\b/i.test(c.charge)) bad.push(`${c.tag} ${c.gov}: names a white field`);
  const one = { [c.tag]: { family: 'concept', start: 'x', arms: full, ideology: { x: { arms: full } } } };
  bad.push(...m.lintCulture(full).map((f) => `${c.tag} ${c.gov}: ${f}`), ...m.lintBannerText(full, m.RULES.realms[c.tag]).map((f) => `${c.tag} ${c.gov}: ${f}`),
    ...m.lintBanner(one).map((f) => `${c.tag} ${c.gov}: ${f}`), ...m.lintAbstract(one).map((f) => `${c.tag} ${c.gov}: ${f}`));
  return { n: `${c.tag}-${c.gov}`, tag: `${c.tag}-${c.gov}`, realm: c.tag, gov: c.gov, cut: c.cut, people: C.people, group: c.tag, label: `${c.name}, ${N[c.gov]}`, charge: full, short, why: c.why };
});
if (bad.length) {
  console.error(bad.join('\n'));
  process.exit(1);
}
// Sheets group cells of one cut together, so each row can give its base once.
const byCut = ['main', 'alt'].map((k) => cells.filter((c) => c.cut === k)).filter((g) => g.length);
const sheets = [];
let num = +first;
for (const group of byCut) {
  for (let i = 0; i < group.length;) {
    const left = group.length - i;
    const size = left >= 6 ? 6 : left === 5 ? 3 : left;
    const take = group.slice(i, i + size);
    i += size;
    const cols = take.length === 6 ? 3 : take.length === 4 ? 2 : take.length;
    const rows = [take.slice(0, cols), take.slice(cols)].filter((r) => r.length);
    const base = take[0].cut === 'alt' ? fam.alt_base : fam.base;
    const brief = m.realFlagBrief(rows.map((r) => ({ title: `flags of one people, after the real flag shown in the reference image`, base: `copy ${base}`, cells: r.map((c) => ({ ...c, charge: c.short })) })));
    if (brief.length > 4000) throw new Error(`sheet ${num}: brief ${brief.length}`);
    const ref = take[0].cut === 'alt' ? (fam.alt_ref_id ?? fam.ref_id ?? C.people) : (fam.ref_id ?? C.people);
    sheets.push({ number: num++, rows: rows.length, cols, references: [{ path: src[ref].local, role: 'style_anchor' }], cells: take, brief });
  }
}
fs.writeFileSync(out, JSON.stringify(sheets, null, 1) + '\n');
for (const s of sheets) console.log(s.number, `${s.rows}x${s.cols}`, s.cells.map((c) => c.tag).join(' '), s.brief.length);

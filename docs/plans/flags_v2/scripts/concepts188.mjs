// Owner answer 188: briefs for the concept field grouped by people, two peoples to a sheet (one row each), each row in that people's own
// period manner, with those peoples' period sources sent as style anchors (production/banner_language_188.json, anchors marked
// sent_to_model). Every concept passes the bird, text, battle-banner and named-figure checks first.
//   node docs/plans/flags_v2/scripts/concepts188.mjs <root> <banner_language.json> <concepts.json> <out briefs.json> <first sheet>
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const [root, langPath, conceptsPath, out, first] = process.argv.slice(2);
const m = await import(pathToFileURL(`${root}/tools/content/heraldry/flags_v2.mjs`).href);
const lang = JSON.parse(fs.readFileSync(langPath, 'utf8')).peoples;
const { concepts } = JSON.parse(fs.readFileSync(conceptsPath, 'utf8'));
const TEXT = new Set(['noric', 'gala', 'sunhot', 'sunfolk', 'dwarves', 'cold', 'shemaar', 'dark_orders']);
const bad = [];
concepts.forEach((c, i) => {
  c.n = i + 1;
  const one = { [`C${c.n}`]: { family: 'concept', start: 'x', arms: c.arms, ideology: { x: { arms: c.arms } } } };
  bad.push(...m.lintCulture(c.arms).map((f) => `${c.n}: ${f}`), ...m.lintBannerText(c.arms, TEXT.has(c.people) ? { banner_text: 'yes' } : {}).map((f) => `${c.n}: ${f}`), ...m.lintBanner(one), ...m.lintAbstract(one));
});
if (bad.length) {
  console.error(bad.join('\n'));
  process.exit(1);
}
const rows = lang.map((p) => ({ p, title: `${p.people}, in the manner of ${p.period}`, cells: concepts.filter((c) => c.people === p.id) })).filter((r) => r.cells.length);
const pairs = [];
const three = rows.filter((r) => r.cells.length === 3);
const other = rows.filter((r) => r.cells.length !== 3);
for (let i = 0; i < three.length; i += 2) pairs.push(three.slice(i, i + 2));
for (let i = 0; i < other.length; i += 2) pairs.push(other.slice(i, i + 2));
const sheets = pairs.map((pair, k) => {
  const brief = m.peopleBrief(pair);
  if (brief.length > 4000) throw new Error(`sheet ${+first + k}: brief ${brief.length}`);
  const references = pair.map((r) => r.p.anchor).filter((a) => a?.sent_to_model).map((a) => ({ path: a.local, role: 'style_anchor' }));
  return { number: +first + k, rows: pair.length, cols: pair[0].cells.length, references,
    cells: pair.flatMap((r) => r.cells.map((c) => ({ ...c, tag: `C${c.n}`, group: r.p.id, label: `${r.p.people}: concept ${c.n}` }))), brief };
});
fs.writeFileSync(out, JSON.stringify(sheets, null, 1) + '\n');
for (const s of sheets) console.log(s.number, s.rows + 'x' + s.cols, s.cells.map((c) => c.group).filter((g, i, a) => a.indexOf(g) === i).join(' + '), s.brief.length, s.references.length);

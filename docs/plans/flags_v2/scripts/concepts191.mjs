// Owner answer 191: briefs for the lettered banners of the few realms that write on their standards (concepts marked "text" in
// production/concepts_188.json), six to a 2x3 sheet, each row titled with its peoples and drawn in the manner its description names.
// A concept passes the text check only on a realm whose record carries banner_text.
//   node docs/plans/flags_v2/scripts/concepts191.mjs <root> <banner_language.json> <concepts.json> <out briefs.json> <first sheet>
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const [root, langPath, conceptsPath, out, first] = process.argv.slice(2);
const m = await import(pathToFileURL(`${root}/tools/content/heraldry/flags_v2.mjs`).href);
const lang = Object.fromEntries(JSON.parse(fs.readFileSync(langPath, 'utf8')).peoples.map((p) => [p.id, p]));
const all = JSON.parse(fs.readFileSync(conceptsPath, 'utf8')).concepts;
const cells = all.map((c, i) => ({ ...c, n: i + 1 })).filter((c) => c.text);
const bad = [];
for (const c of cells) {
  const one = { [`C${c.n}`]: { family: 'concept', start: 'x', arms: c.arms, ideology: { x: { arms: c.arms } } } };
  bad.push(...m.lintCulture(c.arms).map((f) => `${c.n}: ${f}`), ...m.lintBannerText(c.arms, m.RULES.realms[c.realm]).map((f) => `${c.n} ${c.realm}: ${f}`), ...m.lintBanner(one), ...m.lintAbstract(one));
}
if (bad.length) {
  console.error(bad.join('\n'));
  process.exit(1);
}
const sheets = [];
for (let i = 0; i < cells.length; i += 6) {
  const take = cells.slice(i, i + 6);
  const rows = [take.slice(0, 3), take.slice(3, 6)].filter((r) => r.length).map((r) => ({
    title: `lettered banners of ${[...new Set(r.map((c) => lang[c.people].people))].join('; ')}, each in the manner its description names, every letter, rune or glyph large, bold and clearly drawn`, cells: r }));
  const brief = m.peopleBrief(rows);
  if (brief.length > 4000) throw new Error(`sheet ${+first + i / 6}: brief ${brief.length}`);
  const refs = [...new Set(take.map((c) => c.people))].map((p) => lang[p].anchor).filter((a) => a?.sent_to_model).slice(0, 3).map((a) => ({ path: a.local, role: 'style_anchor' }));
  sheets.push({ number: +first + i / 6, rows: rows.length, cols: 3, references: refs, cells: take.map((c) => ({ ...c, tag: `C${c.n}`, group: c.people, label: `${c.realm}: concept ${c.n}` })), brief });
}
fs.writeFileSync(out, JSON.stringify(sheets, null, 1) + '\n');
for (const s of sheets) console.log(s.number, s.cells.map((c) => c.realm).join(' '), s.brief.length, s.references.length);

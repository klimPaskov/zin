// Owner answer 220 and the remark that followed ("the flag workers are using too few real references"): one request per concept, each a
// single flag on a 1536x1024 canvas (cut to 41:26 on the page), with seven real references from the people's library
// (docs/plans/flags_v2/references/<people>/manifest.json): the model banner first for the field, then six more real banners and period art
// for the drawing manner and the way charges are set. Grid sheets kept drawing near-square flags (aspect 0.9 to 1.4); one flag fills its
// canvas. The concept checks are those of concepts220.mjs (bird, text, named figure, cut fly, beast share), run here again.
//   node docs/plans/flags_v2/scripts/concepts220s.mjs <root> <concepts.json> <banner_language.json> <references dir> <out briefs.json> <first> [only n,n]
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const [root, cPath, langPath, refDir, out, first, onlyArg] = process.argv.slice(2);
const m = await import(pathToFileURL(`${root}/tools/content/heraldry/flags_v2.mjs`).href);
const { concepts } = JSON.parse(fs.readFileSync(cPath, 'utf8'));
const lang = Object.fromEntries(JSON.parse(fs.readFileSync(langPath, 'utf8')).peoples.map((p) => [p.id, p]));
const only = onlyArg ? new Set(onlyArg.split(',').map(Number)) : null;
const TEXT = new Set(['cold', 'dark_shadow']);
const CUT = /\b(tails?|swallowtail|swallow-tail|pointed foot|v-cut|notch(ed)?|jagged|torn|ragged-cut|pennon cut|flame-cut fly|lobes?|backing)\b/i;
// A Shadow concept takes its field from the people of the realm it belongs to and its manner from the dark library.
const SHADOW_PEOPLE = { LEI: 'aenor_lake', MOO: 'north', OMR: 'cold' };
const manifest = (p) => {
  const f = `${root}/${refDir}/${p}/manifest.json`;
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')).items.filter((i) => i.status !== 'rejected') : [];
};
const RANK = { real_flag: 0, banner_roll: 1, manuscript_banner: 2, period_art: 3 };
const REAL = new Set(['real_flag', 'banner_roll', 'manuscript_banner']);
// Answer 200 and the lead (24 November 2026): the model for the field and cut is always a real banner or one depicted in a period source,
// never a drum head, helmet, plaque or carving. Where a people's own library has none, the nearest culture that left real flags gives it.
const MODEL_FROM = {
  north: { people: 'north', file: 'scottish_lion_banner', culture: 'the Scottish host of the North Sea (Liedet miniature)', fallback: { people: 'aenor_lake', file: 'banderia_prutenorum_2v', culture: 'the Teutonic Order in the Baltic (Banderia Prutenorum), the nearest northern banners' } },
  cold: { people: 'aenor_lake', file: 'banderia_prutenorum_46v', culture: 'Livonia, whose peoples were Finnic and Baltic (Banderia Prutenorum)' },
  gunwyn: { people: 'gunwyn', file: 'cadwalader', culture: 'the Welsh dragon banner of Cadwalader', fallback: { people: 'dondor', file: 'bayeux_harold_death_scene57', culture: 'the dragon standard of the Bayeux Tapestry, the nearest British banner' } },
  dondor: { people: 'dondor', file: 'bayeux_harold_death_scene57', culture: 'the Anglo-Saxon dragon standard in the Bayeux Tapestry' },
};
function modelFor(people) {
  const rule = MODEL_FROM[people];
  for (const r of rule ? [rule, rule.fallback].filter(Boolean) : []) {
    const hit = manifest(r.people).find((i) => i.file.includes(r.file));
    if (hit) return { item: hit, culture: r.culture, from: r.people };
  }
  const own = manifest(people);
  const real = own.find((i) => i.model && REAL.has(i.kind)) ?? own.find((i) => REAL.has(i.kind));
  return real ? { item: real, culture: "the people's own period" } : null;
}
function pick(people, manner) {
  const own = manifest(people);
  const found = modelFor(people);
  if (!found) throw new Error(`${people}: no real banner to model the field on`);
  const model = found.item;
  const rest = (manner ? manifest(manner) : own).filter((i) => i.file !== model.file)
    .sort((a, b) => (RANK[a.kind] ?? 4) - (RANK[b.kind] ?? 4));
  // With a separate manner library, keep two more of the people's own banners for the field's colours and forms.
  const extra = manner ? own.filter((i) => i.file !== model.file).sort((a, b) => (RANK[a.kind] ?? 4) - (RANK[b.kind] ?? 4)).slice(0, 2) : [];
  // A model borrowed from another people's library brings two more of that library's real banners, so the field rests on more than one.
  if (found.from && found.from !== people) extra.unshift(...manifest(found.from).filter((i) => REAL.has(i.kind) && i.file !== model.file).slice(0, 2));
  return { model, culture: found.culture, others: [...extra, ...rest].slice(0, 6) };
}

const bad = [];
concepts.forEach((c, i) => {
  c.n = i + 1;
  const one = { [`C${c.n}`]: { family: 'concept', start: 'x', arms: c.arms, ideology: { x: { arms: c.arms } } } };
  bad.push(...m.lintCulture(c.arms).map((f) => `${c.n}: ${f}`),
    ...m.lintBannerText(c.arms, TEXT.has(c.people) ? { banner_text: 'yes' } : {}).map((f) => `${c.n}: ${f}`),
    ...m.lintBanner(one).map((f) => `${c.n}: ${f}`), ...m.lintAbstract(one).map((f) => `${c.n}: ${f}`));
  const cut = CUT.exec(c.arms);
  if (cut) bad.push(`${c.n}: a cut or shaped fly (${cut[0]}): every flag fills the whole rectangle (answer 220)`);
});
const beasts = concepts.filter((c) => c.kind === 'beast').length;
if (beasts > Math.ceil(concepts.length / 3)) bad.push(`beasts lead ${beasts} of ${concepts.length} concepts, more than a third`);
if (bad.length) {
  console.error(bad.join('\n'));
  process.exit(1);
}

const FRAME = (title) => `One national flag for a medieval-fantasy strategy game, ${title}. This image is the flag alone: it has no ground, so ignore any instruction about a mid-grey ground; mid-grey appears nowhere on it, and every part of the flag, its whole field included, is in the colours its description names, with no grey patches, gaps or holes. The flag fills the whole image edge to edge as one wide rectangle of cloth seen flat and straight on: no margin, pole, frame or shadow around it, and no tails, swallowtail, notched, torn or pointed edge. Reference 1 is a real banner of this people's period: follow its field, colours and the way its charge sits, as a full rectangle without its cut, pole or setting. References 2 to 7 are other real banners and period art of the same people: follow their drawing manner, how beasts, figures, crowns, crosses and buildings are stylised, and the richness of their colours; never copy their arms, and never their parchment, paint texture, damage or aged colour. Draw it as a banner painted in a period manuscript or roll of arms: lively hand-drawn outlines of varying weight, heraldic stylisation, flat colour with at most light painted modelling; never modern clip-art or icon art, smooth vector shapes, one uniform heavy outline, toy or mascot proportions, or naturalistic painting. A composition, not a lone charge: the main figure and the second element the description names, both large enough to read when the flag is shrunk to 41 by 26 pixels. Clean smooth cloth, no weave or folds; rich colours, light on dark or dark on light; nothing thin; no letters except where the description names a script; no birds, no fish, no crescents.`;

const sheets = [];
let num = +first;
for (const c of concepts) {
  if (only && !only.has(c.n)) continue;
  const realm = c.realm.replace(/-shadow$/, '');
  const people = c.people === 'dark_shadow' ? SHADOW_PEOPLE[realm] : c.people;
  const { model, culture, others } = pick(people, c.people === 'dark_shadow' ? 'dark' : null);
  if (!model) throw new Error(`${c.n}: no library for ${people}`);
  const L = lang[c.people === 'dark_shadow' ? 'dark_orders' : c.people];
  const title = c.people === 'dark_shadow' ? 'the banner of a dark power, drawn as in a Gothic danse macabre painting' : `for ${L.people}, in the manner of ${L.period}`;
  const brief = `${FRAME(title)} The flag: ${c.arms}.`;
  if (brief.length > 4000) throw new Error(`${c.n}: brief ${brief.length}`);
  sheets.push({ number: num++, rows: 1, cols: 1, canvas: [1536, 1024], ground: model.file,
    references: others.map((i) => ({ path: i.file, role: 'style_anchor' })), refs_used: [model.file, ...others.map((i) => i.file)],
    model_note: `field model: ${model.file.split('/').pop()}, from ${culture}; ${others.filter((i) => REAL.has(i.kind)).length} more real banners, ${others.filter((i) => !REAL.has(i.kind)).length} proxies for manner only`,
    cells: [{ ...c, tag: `C220-${c.n}`, group: c.people, label: `concept ${c.n}: ${c.realm}` }], brief });
}
fs.writeFileSync(out, JSON.stringify(sheets, null, 1) + '\n');
for (const s of sheets) console.log(s.number, s.cells[0].n, s.cells[0].realm, s.refs_used.length, s.brief.length);

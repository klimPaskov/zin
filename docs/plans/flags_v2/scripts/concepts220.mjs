// Owner answer 220 ("non rectangle ones will look a little weird in-game ... too generic and cartoony ... all just feature some animal"):
// briefs for a numbered test field of start-flag concepts, one sheet per people, each sheet sent its real-flag model (field, answer 200)
// and its people's period art source (drawing manner, answer 188). Every flag fills the whole rectangle, each is a composition rather than
// a lone charge, and the field mixes figure kinds as a roll of arms does. The set fails before any image is made when:
//   - a concept breaks the bird, text, named-figure or abstract checks of flags_v2.mjs;
//   - a concept names a cut fly (tails, swallowtail, pointed foot, notch, pennon cut) or a backing;
//   - beasts lead more than about a third of the concepts, or lead the start concepts of two neighbouring realms of one people,
//     or more than one of one realm's options (the skill standard, section 20).
//   node docs/plans/flags_v2/scripts/concepts220.mjs <root> <concepts.json> <banner_language.json> <flag_sources.json> <out briefs.json> <first sheet>
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const [root, cPath, langPath, srcPath, out, first] = process.argv.slice(2);
const m = await import(pathToFileURL(`${root}/tools/content/heraldry/flags_v2.mjs`).href);
const { concepts } = JSON.parse(fs.readFileSync(cPath, 'utf8'));
const lang = Object.fromEntries(JSON.parse(fs.readFileSync(langPath, 'utf8')).peoples.map((p) => [p.id, p]));
const src = Object.fromEntries(JSON.parse(fs.readFileSync(srcPath, 'utf8')).people.map((e) => [e.id, e]));
// Peoples whose culture writes on its standards (frost-runes, dark glyphs); every other concept carries no letters.
const TEXT = new Set(['cold', 'dark_shadow']);
// The Shadow concepts are drawn in the dark orders' manner (Gothic danse macabre), the accepted grave-host set of c188_6.
const MANNER = { dark_shadow: 'dark_orders' };
const CUT = /\b(tails?|swallowtail|swallow-tail|pointed foot|v-cut|notch(ed)?|jagged|torn|ragged-cut|pennon cut|flame-cut fly|lobes?|backing)\b/i;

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
// Figure-kind count (answer 220, skill section 20).
const beasts = concepts.filter((c) => c.kind === 'beast');
if (beasts.length > Math.ceil(concepts.length / 3)) bad.push(`beasts lead ${beasts.length} of ${concepts.length} concepts, more than a third`);
const byRealm = {};
for (const c of concepts) (byRealm[c.realm] ??= []).push(c);
for (const [r, cs] of Object.entries(byRealm)) if (cs.filter((c) => c.kind === 'beast').length > 1) bad.push(`${r}: more than one beast among its options`);
const firstOf = Object.values(byRealm).map((cs) => cs[0]);
for (let i = 1; i < firstOf.length; i++) {
  const [a, b] = [firstOf[i - 1], firstOf[i]];
  if (a.people === b.people && a.kind === 'beast' && b.kind === 'beast') bad.push(`${a.realm} and ${b.realm}: neighbouring realms both led by a beast`);
}
const kinds = {};
for (const c of concepts) kinds[c.kind] = (kinds[c.kind] ?? 0) + 1;
if (bad.length) {
  console.error(bad.join('\n'));
  process.exit(1);
}

const FRAME = (rows, cols) => `A concept sheet of ${rows * cols} separate flag concepts for a medieval-fantasy strategy game. Every flag is a full wide rectangle with an aspect of 41 to 26 whose field runs edge to edge on all four sides: no tails, swallowtails, notched, jagged or torn flies, no cut or pointed foot, and no backing showing at any edge; never square. Draw each flag as a banner painted in a period manuscript or roll of arms of the people the sheet names, in the drawing manner of the style reference: lively hand-drawn outlines that vary in weight, heraldic stylisation (beasts in heraldic attitudes with stylised manes, claws and tongues; crowns, towers, crosses, keys and ships in their period shapes), flat colour with at most light painted modelling. Never modern clip-art or icon art, never smooth vector shapes, never one uniform heavy outline, never toy, cute, mascot or pictogram proportions, never naturalistic or photographic. Each flag is a composition, not a lone charge: the main figure and the second element its description names (a broad border of the people's own pattern, flanking companions, a second charge, a divided field), both large enough to read at 41 by 26. From the real flag reference take its field, colours and the way its charge is set; from the art reference take only the drawing manner, never its subjects, parchment, paint texture or aged colour. Smooth clean cloth, no weave, stitching or folds. Exact grid of ${cols} columns by ${rows} rows, all the same size, on a plain flat mid-grey ground (#6b6b6b) with even gutters; no poles, frames, shadows, labels, numbers or letters except where a description names a script. Rich colours, light on dark or dark on light; bold and readable from far away, nothing thin; no birds, no fish, no crescents.`;

const order = [];
for (const c of concepts) if (!order.includes(c.people)) order.push(c.people);
const sheets = [];
let num = +first;
for (const p of order) {
  const cs = concepts.filter((c) => c.people === p);
  for (let i = 0; i < cs.length;) {
    const left = cs.length - i;
    const size = left >= 6 ? 6 : left === 5 ? 3 : left;
    const take = cs.slice(i, i + size);
    i += size;
    const cols = take.length === 6 ? 3 : take.length === 4 ? 2 : take.length;
    const rows = Math.ceil(take.length / cols);
    const L = lang[MANNER[p] ?? p];
    const title = p === 'dark_shadow' ? 'the dark powers\' own banners, drawn as in a Gothic danse macabre painting' : `${L.people}, drawn in the manner of ${L.period}`;
    const model = src[p]?.local ? `; the real flag reference (${src[p].file.replace(/^File:/, '').replace(/\.\w+$/, '')}) gives the field only` : '';
    const body = take.map((c, k) => `row ${Math.floor(k / cols) + 1} column ${(k % cols) + 1}: ${c.arms}`).join('; ');
    const brief = `${FRAME(rows, cols)} The first reference image is the layout: draw each flag exactly over one of its lighter grey boxes, filling the box edge to edge, so every flag is that wide shape. This sheet: ${title}${model}. ${body}.`;
    if (brief.length > 4000) throw new Error(`sheet ${num}: brief ${brief.length}`);
    // The layout guide goes first: lighter grey 41:26 boxes on the grey ground, one per flag, because square real banners pull cells square.
    const references = [{ path: `docs/plans/flags_v2/production/layout_${rows}x${cols}.png`, role: 'style_anchor' }];
    if (src[p]?.local) references.push({ path: src[p].local, role: 'style_anchor' });
    if (L.anchor?.local) references.push({ path: L.anchor.local, role: 'style_anchor' });
    sheets.push({ number: num++, rows, cols, references,
      cells: take.map((c) => ({ ...c, tag: `C220-${c.n}`, group: p, label: `concept ${c.n}: ${c.realm}` })), brief });
  }
}
fs.writeFileSync(out, JSON.stringify(sheets, null, 1) + '\n');
console.log('kinds', JSON.stringify(kinds), 'beasts', beasts.length, 'of', concepts.length);
for (const s of sheets) console.log(s.number, `${s.rows}x${s.cols}`, s.cells[0].group, s.cells.map((c) => c.n).join(','), s.brief.length, s.references.length);

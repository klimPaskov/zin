// Flag designs of the 139 roster additions (wave W2 of docs/plans/owner_review_20261105/additions_content_plan.md).
// Each addition's flag is drawn from the `sign.device` the W1 lore pass wrote on its row of roster.json `additions` (K67: the flag is the
// realm's sign). The device is kept as written, with a few flag-only adaptations (ADAPT) where the standing heraldry rules forbid the
// drawing: the vocabulary scan FORBIDDEN of build_heraldry.mjs, no star, no weighing scales, the lamp of Lumae (an open flame in a lamp),
// a round door. The sign itself is not changed. A culture's hand and hem come from its place in the sorted list of additions' cultures
// (the K53 cycles of build_heraldry.mjs); the ground is always plain, as for the K68 full-bleed flags.
//   node tools/content/heraldry/additions_designs.mjs [--write]   -> tools/content/data/world/heraldry_additions.json
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { HANDS, HEMS, FORBIDDEN, STYLE_CYCLES, ROOT } from './build_heraldry.mjs';
import { additionRowsOf } from '../lib/addition_rows.mjs';
import { K154_ADAPT } from './k154_designs.mjs';

export const OUT = path.join(ROOT, 'tools/content/data/world/heraldry_additions.json');
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^﻿/, ''));

// Flag-only adaptations of a sign's device: [adapted device, reason].
export const ADAPT = {
  // SRR (Sorrolo) draws its sign's scales as written: K126 (owner, 13 November 2026), each flag follows its realm's sign; the acorn and
  // the nugget in the pans keep it from a scales-of-justice sign.
  STE: ["A black pointed hood seen from the front, with one small round white light deep inside it, under an arc of seven round gold lights, on night blue", "no stars on any banner"],
  LBS: ["A round disc of clear glass cracked by six straight cracks that run out from one point, in glass white on pale desert gold", "no star shape"],
  KRT: ["A small yellow clay lantern, closed on every side, hung from the head of a pick driven upright into the ground, on stone brown", "no open lamp flame (the lamp of Lumae is a god's device)"],
  BUD: ["A yellow closed lantern standing on the top step of a three-stepped white spring-terrace, three curling mist-lines rising from it, on rust red", "no open lamp flame (the lamp of Lumae is a god's device)"],
  LUN: ["A whole shed lizard skin held up on a crooked pole above a small closed yellow lantern, in skin green and lantern gold on ash black", "no open lamp flame (the lamp of Lumae is a god's device)"],
  KOA: ["A great spiral shell with a small round window cut in its side and a warm gold glow inside, no flame, in shell cream and lamp gold on lagoon teal", "no open lamp flame (the lamp of Lumae is a god's device)"],
  DLD: ["A round green hill with an arched opening in its side and a gold glow within, on dusk green", "no round door (another work's emblem)"],
  DWA: ["A round sealed stone slab with a single lion's paw-print pressed into its centre, in sand white on tomb black", "no round door (another work's emblem)"],
  BAU: ["A tall black iron pole planted in a ring of black stones, a single flat stylised red flame standing on its top, on ash grey", "no braziers or baskets of fire; one flat flame is the identity"],
  PRL: ["A white young sheep tied by a red cord to a grey stake, on grey-green", "no lamb-with-flag look-alike"],
  TRR: ["A closed white eye shape drawn as one heavy curved lid over a straight line, on glacier blue", "an eye as a closed lid only, never open or lidless"],
  SEB: ["A single round gold disc with a black centre, above a row of three brown peaks, on sky blue", "no open eye (kept as a gold sun-disc over the peaks)"],
  RAK: ['A round black burrow-mouth with one pale slanting patch of moonlight on its lower left edge, no bar or line across it, on red-sand ochre', 'the straight moonbeam across the disc read as a roundel with a bar'],
  ALN: ['A bare wooden perch pole standing upright with one short leather cord hanging from near its top, no crossbar, on sky blue', 'a perch pole with a crossbar reads as the letter T'],
  FII: ['A single jagged lightning stroke falling to a clear glass spire, in storm white and glass blue on ash black', 'a forked bolt reads as the letter Y'],
  NLK: ["A white half-face shape with a single black tear, on wine red", "a half-mask is drawn flat and plain"],
  KAU: ["A round red wax seal on a folded white cloth packet, a black ribbon through its fold, on night violet", "no lettering vocabulary (a letter becomes a cloth packet)"],
  UKA: ["A single grey hand of stone raised open, its flat side outward, on veil blue", "vocabulary scan (palm); the open hand is the sign itself and is flagged for the lead"],
  NOH: ["A long white tail of hair hanging from a red-bound spearhead planted upright in the earth, on dry-grass tan", "no white horse (another work's emblem)"],
  ZHN: ["A tall hooded shape of red clay standing upright with a smooth blank white oval where a face would be, on bronze brown", "no figure drawn; a hooded clay shape"],
  ESI: ["A tall white block of glacier ice with one narrow black door-shaped cleft in it, on pale blue-grey", "no wall motif"],
  TUO: ["A single great gold wing raised above a row of seven small flat flames, in gold on dusk blue", "no eagle"],
};

const FIELD_RE = /\bon ([a-z -]+?)\.?$/i;
export function fieldOf(device) {
  const m = /\bon ([^.,]+)\.?$/i.exec(device.trim());
  return m ? m[1].trim() : null;
}

// The interlaced hand draws knotwork, which the K53 and K68 rulings forbid on a banner: the cultures the cycle gave it take another hand
// (six of the first wave; stayed_houses of K128).
// The old culture key a renamed culture sorts under (cultureStyles).
export const SORT_AS = { night_libraries: 'owl_sages' };
export const HAND_FIX = { ash_wraiths: 'angular', glacier_trolls: 'stamped', march_folk: 'applique', road_warrens: 'armorial', stayed_houses: 'elongated', sun_rim_march: 'angular', yeti_clans: 'scrolled' };
// Culture styles: hand and hem by the culture's place in the list of the additions' cultures. The list is sorted within each wave and the
// waves follow in order (K94 and K96 first, then K128 and any later decision), so a later wave's new cultures continue the cycle and never
// move the hand or hem of a culture whose flags are already drawn.
// The first wave is every row of the additions of 8 November (K94, K96, and the K86/K87 rows taken into K94).
const FIRST_WAVE = /^K(86|87|94|96)\b/;
const waveOf = (a) => (!a.source?.decision || FIRST_WAVE.test(a.source.decision) ? '0' : a.source.decision.replace(/\d+/, (n) => n.padStart(5, '0')));
export function cultureStyles(additions) {
  const first = new Map();
  for (const a of additions) { const w = waveOf(a); if (!first.has(a.culture) || w < first.get(a.culture)) first.set(a.culture, w); }
  // A renamed culture keeps its place in the list, so its drawn flags keep their hand and hem (F7, 14 November 2026: owl_sages became
  // night_libraries; sorted by the new name it would trade styles with north_delvers).
  const as = (id) => SORT_AS[id] ?? id;
  const ids = [...first.keys()].sort((x, y) => (first.get(x) < first.get(y) ? -1 : first.get(x) > first.get(y) ? 1 : as(x) < as(y) ? -1 : as(x) > as(y) ? 1 : 0));
  const out = {};
  ids.forEach((id, i) => {
    const hand = HAND_FIX[id] ?? STYLE_CYCLES.hand[i % STYLE_CYCLES.hand.length];
    const hem = STYLE_CYCLES.hem[(i * 3 + 1) % STYLE_CYCLES.hem.length];
    out[id] = { hand, hem, text: `The culture's hand: ${HANDS[hand]}; its hem: ${HEMS[hem]}; its ground: a plain ground of one tincture, without pattern.` };
  });
  return out;
}

export function brief(rec) {
  return `A flat medieval embroidered silk banner of ${rec.name}, a ${rec.region_name} realm, filling the whole frame edge to edge. ${rec.blazon} ${rec.style_text} One bold flat appliqued device, stitched in couched thread, centred, filling about half the height; the cloth is one undivided single-colour wool with no stripes, bands or divisions; no text, letters or runes, no cross, no star, no crenellated or toothed edge, no real flag.`;
}

export function build(roster = readJson(path.join(ROOT, 'tools/content/data/world/roster.json'))) {
  const rows = additionRowsOf(roster);
  const styles = cultureStyles(rows);
  const records = [], problems = [];
  for (const a of rows) {
    const adapted = K154_ADAPT[a.tag] ?? ADAPT[a.tag];
    const device = adapted ? adapted[0] : a.sign.device.replace(/\.$/, '');
    const field = fieldOf(device);
    const blazon = `${device.replace(/^A\b/, 'A')}.`;
    for (const f of FORBIDDEN) if (f.scope !== 'blazon' && f.scope !== 'all') continue; // scopes are applied below
    const hits = FORBIDDEN.filter((f) => f.re.test(blazon) && !(f.id === 'pentagram_word' && a.tag === 'SHC')).map((f) => f.id);
    if (hits.length) problems.push(`${a.tag} ${a.name}: ${hits.join(', ')}`);
    const rec = {
      key: a.key, tag: a.tag, name: a.name, region: a.region, region_name: roster.regions?.[a.region] ?? a.region.replace(/_/g, ' '),
      people: a.people, culture: a.culture, field, device, adapted: adapted ? adapted[1] : null,
      sign_device: a.sign.device, hem: styles[a.culture].hem, hand: styles[a.culture].hand, style_text: styles[a.culture].text, blazon,
    };
    rec.brief = brief(rec);
    rec.design_hash = crypto.createHash('sha256').update(JSON.stringify([rec.tag, rec.blazon, rec.style_text])).digest('hex').slice(0, 16);
    records.push(rec);
  }
  return { records, styles, problems };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { records, styles, problems } = build();
  if (problems.length) { console.error(problems.join('\n')); }
  if (process.argv.includes('--write')) {
    fs.writeFileSync(OUT, JSON.stringify({ schema: 1, status: 'proposed: one design per roster addition (W2)', styles, designs: records }, null, 1) + '\n');
  }
  console.log(`${records.length} designs, ${problems.length} forbidden-vocabulary hits`);
}

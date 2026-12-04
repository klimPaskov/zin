// Bulk asset redraw (owner answers 169, 174 and 179): the production lanes' batch tool. A batch file
// (docs/plans/assets_bulk/batches/<batch>.json) names a lane, a family method and its sheets; the lane writes the missing subjects
// into the batch's own subjects file (<batch>.subjects.json, [{ key, subject }]), never into shared data files, and runs:
//
//   node tools/content/assets_bulk/batch.mjs info <batch>              every item of the batch: key, name, text, realm, and whether it has a subject
//   node tools/content/assets_bulk/batch.mjs lint <batch>              the subject rules; exit 2 on any failure (generate nothing until it passes)
//   node tools/content/assets_bulk/batch.mjs request <batch> <sheet> [--v=N]   the exact hoi4.image_interface arguments for one sheet (JSON); --v=2 for a redraw
//   node tools/content/assets_bulk/batch.mjs draw <batch> <sheet> [--v=N]      draws the sheet with exactly those arguments through the
//        project's newest hoi4-imagegen CLI and prints the candidate path (the route every lane uses, whatever its MCP server's version)
//   node tools/content/assets_bulk/batch.mjs cut <batch> <sheet> <raw.png>
//        cuts the drawn sheet with the family's own cut and gate into docs/assets/assets_bulk/batches/<batch>/<sheet>/, writes a
//        labelled review page next to it and records the result in <batch>.status.json; exit 2 when the gate fails
//
// Methods: focus (badge sheets of focus_art_cells.json), idea (free-standing subjects on a magenta key, idea_art_cells.json,
// owner answer 182), event1 (one event picture), icon (any other family: the family's form in first_ten_families.json, the batch's
// own items, icon_sheets.mjs cut). Every request holds one asset (owner answer 232, one_asset.mjs): request() refuses a sheet of
// more, and the old four-picture event method only cuts and records sheets drawn before the rule.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';
import { focusBadgeBriefs, BADGE_PACK, CELLS_FILE as FOCUS_CELLS, SUBJECTS_FILE as FOCUS_SUBJECTS, FOCUS_W, FOCUS_H } from '../modules/focus_art.mjs';
import { ideaSheetJobs, cutIdeaSheet, FREE_REFERENCES, CELLS_FILE as IDEA_CELLS, SUBJECTS_FILE as IDEA_SUBJECTS, IDEA_W, IDEA_H } from '../modules/idea_art.mjs';
import { cutBadgeSheet } from '../lib/badge_cut.mjs';
import { sheetBrief as eventBrief, cutSheet as eventCut, SHEETS_FILE as EVENT_SHEETS, SCENES_FILE, peopleAnchors, PEOPLE_PLACE_NAMES } from './event_sheets.mjs';
import { sheetBrief as iconBrief, cutSheet as iconCut, loadSpec, KEY_HUES, KEY_BACKDROP, keyCleanup, KEY_RESIDUE, SRC_SCALE } from './icon_sheets.mjs';
import { itemStyle, judgeIcons } from '../lib/icon_style.mjs';
import { rowPlan } from '../lib/row_plan.mjs';
import { loc as locText } from './icon_batches.mjs';
import { singleBrief, singleCut } from './event_single.mjs';
// A short icon sheet takes a grid that fits its count (b153: six items on the family's 4 x 3 grid came back as two columns of
// three, and the cut found empty cells): the fewest rows of at most the family's columns, the columns trimmed to fill them evenly
// (6 -> 3 x 2, 7 -> 4 x 2, 9 -> 3 x 3).
export function iconGrid(fam, n) {
  if (n >= fam.cols * fam.rows) return { cols: fam.cols, rows: fam.rows };
  const rows = Math.ceil(n / fam.cols);
  return { cols: Math.ceil(n / rows), rows };
}
// Each icon family's style gate and anchor from its approved first ten (icon_style_calibrate.mjs).
const iconBounds = fam => { const f = path.join(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..'), 'docs/plans/assets_bulk/icon_style/bounds.json'); return existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')).families[fam] ?? null : null; };
import { keyResidue, keySpecks, keyEdgeCleanup, KEY_SPECKS } from '../lib/key_residue.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const DIR = path.join(ROOT, 'docs/plans/assets_bulk');
const BATCHES = path.join(DIR, 'batches');
export const OUT = path.join(ROOT, 'docs/assets/assets_bulk/batches');
const json = p => JSON.parse(readFileSync(p, 'utf8'));
const FIXED = { feature_slug: 'assets_bulk', family: 'gui_texture', texture_kind: 'background', canvas: [1536, 1024], provider: 'chatgpt_login', model: 'gpt-6-luna' };

// Subject rules for every lane (the faults the first tens taught, answer 151): one plain line, no writing, no crosses, no other
// world's emblems, no firearms or optics, at most MAX_SUBJECT characters (subject_rules.mjs).
import { MAX_SUBJECT, BANNED } from './subject_rules.mjs';
import { checkPrompt, errorsOf, loadRules } from '../checks/canon_prompts.mjs';
const CANON = loadRules();
import { isSignOut, revokedAt, claimMarker, readMarker, clearMarker, waitForSignIn, startLogin } from './signout.mjs';
export { MAX_SUBJECT };
export const MIN_FIT = 0.4;
// hoi4-imagegen refuses an asset name over 48 characters or with doubled underscores (b160 and b182, 27 November 2026): repeated
// underscores collapse to one, and a longer
// sheet name keeps its first 39 characters and an 8-character hash of the whole, so it stays unique and stable.
import { createHash as hashOf } from 'node:crypto';
export const assetName = s => { const a = s.replace(/-/g, '_').replace(/_+/g, '_'); return a.length <= 48 ? a : `${a.slice(0, 39).replace(/_+$/, '')}_${hashOf('sha1').update(a).digest('hex').slice(0, 8)}`; }; // a cut that ends on '_' would leave '__' (seven icons refused on 28 November)
import { assertOneAsset, ONE_ASSET_RULE } from './one_asset.mjs';
import { isEmber, emberFaults, boarFault } from './ember.mjs';
const LAMP = /\b(lamps?|lanterns?)\b/i;
const LIGHT_TOPIC = /\b(light|lights|lamps?|lanterns?|beacons?|candles?|flames?|fires?|torch\w*|radian\w*|bright\w*|shin\w*|glow\w*|dark\w*|night|vigil|watch\w*)\b/i;
const OIL_LAMP = /\b(oil[- ]lamps?|clay lamps?|bronze lamps?|brass lamps?|aladdin)\b/i;
// Owner answer 204: an event scene names its time of day or light, and a sheet holds at most one night or candle-lit scene.
// "The Wall" is the Great Wall of Aenor, a natural mountain range (K2); a scene that calls it "the Wall" or "the Wall gate"
// without its mountains came back as a built wall with battlements and towers (b078's elves sheets, 23 November 2026).
const THE_WALL = /\bthe Wall\b|\bWall[- ]gate\b/;
const WALL_MOUNTAIN = /\b(mountains?|range|ridges?|peaks?|crags?|cliffs?|pass(es)?|heights)\b/i;
// The people of a realm's own events: a scene of an elf realm that says only "speakers" or "wardens" came back with men (b078's
// zin_elves_6, zin_elves_60), so a scene of a realm whose one people is not men names that people (LANES 2a). The realm of an
// event key is its namespace (zin_<tree>_N); zin_elves is the elves' own story.
const REALM_PEOPLE = (() => {
  const trees = json(path.join(ROOT, 'tools/content/data/focus_badges.json')).trees;
  const map = new Map(Object.entries(trees).filter(([, t]) => t.people?.length === 1 && t.people[0] !== 'men').map(([id, t]) => [`zin_${id}`, t.people[0]]));
  map.set('zin_elves', 'elves');
  // Volgan's focus frames are of the dead, but his realm is not: his armies were orcs and goblins and living men, and he wants the
  // living spent against Zol (docs/world/regions/dark_lands.md); only Zol's events are of the dead.
  map.delete('zin_volgan');
  // Only peoples with a canon look (tools/content/data/event_figures.json): a people the lore gives no appearance (the taxum, the
  // arcanists, the chalgwyn) may rightly look like men, so naming it adds nothing to the picture (b089's taxum, 23 November 2026).
  const looked = new Set(['elves', 'sun_elves', 'the_dead', 'dwarves', 'orcs', 'goblins', 'trolls', 'ogres', 'giants', 'yeti', 'ents', 'demons', 'gnomes', 'small_folk', 'dwarf_goblins']);
  for (const [k, ppl] of [...map]) if (!looked.has(ppl)) map.delete(k);
  return map;
})();
const PEOPLE_NAME = { elves: /\b(elves|elf|elven)\b/i, sun_elves: /\b(sun[- ]elves|sun[- ]elf|elves|elf|elven)\b/i, the_dead: /\b(dead|undead|skeletons?|corpses?|grave-host|wights?)\b/i, dwarves: /\b(dwarf|dwarves|dwarven)\b/i, orcs: /\b(orcs?|orcish)\b/i, goblins: /\b(hob)?goblins?\b/i, trolls: /\btrolls?\b/i, giants: /\bgiants?\b/i, yeti: /\byetis?\b/i, ents: /\b(ents?|tree-?folk)\b/i, demons: /\b(demons?|devils?)\b/i };
// A people the table above does not list (gnomes, kuthar, small folk...) is named by its own words: middle_free's gnomes came out
// as men while the check skipped them (b087's event-291).
for (const ppl of new Set(REALM_PEOPLE.values())) if (!PEOPLE_NAME[ppl]) {
  const words = ppl.split('_'), stem = words.join('[- ]?').replace(/s$/, '');
  PEOPLE_NAME[ppl] = new RegExp(`\\b${stem}\\w*`, 'i');
}
const realmOf = key => key.replace(/_\d+(_outcome)?$/, '');
// Figures named after a realm whose people is not men, in any event ("Belonton chiefs" in a Dondor scene came out as men, b082's
// event-223): the realm's name before a figure word wants the people named too. Realm names from the regional trees, plus the
// sub-realms the world notes give a people (docs/world/regions/dark_lands.md: Belonton is a realm of sea orcs).
const REALM_NAMED = (() => {
  const out = [];
  for (const [k, ppl] of REALM_PEOPLE) { const m = k.match(/^zin_regional_(.+)$/); if (m) out.push([m[1].split('_').map(w => w[0].toUpperCase() + w.slice(1)).join(' '), ppl]); }
  out.push(['Belonton', 'orcs']);
  return out;
})();
const FIGURE_WORDS = '(chiefs?|chieftains?|envoys?|lords?|ladies|riders?|warriors?|captains?|kings?|queens?|traders?|elders?|councillors?|delegates?|heralds?|wardens?|guards?|soldiers?|host|folk|clansm[ae]n|people|men|women|sailors?|raiders?|scouts?|hunters?)';
function realmFigureFault(t) {
  const plain = t.replace(/\b\w+'s\b/g, '');
  for (const [name, ppl] of REALM_NAMED) {
    const m = plain.match(new RegExp(`\\b${name}(?:'s)?\\s+(?:[\\w-]+\\s+){0,2}${FIGURE_WORDS}\\b|\\b${FIGURE_WORDS}\\s+(?:of|from)\\s+(?:the\\s+)?${name}\\b`, 'i'));
    if (m && PEOPLE_NAME[ppl] && !PEOPLE_NAME[ppl].test(plain)) return `${m[0]} (${name} is a realm of ${ppl.replace('_', ' ')})`;
  }
  return null;
}
const HOLD_WORDS = /\bhold[- ]?(masters?|lords?|elders?|moots?|kings?|keepers?|folk)\b|\b(clan-?moots?|delvers?|deep-?holds?)\b/i;
const PEOPLE_WORDS = /\b(dwarf|dwarves|dwarven|dwarf-goblins?|orcs?|orcish|goblins?|trolls?|ogres?|giants?|yetis?|elves|elf|elven|men|man|woman|women|human|gnomes?|kuthar|taxum|nyelith|chalgwyn|koldrok|tiruun|groonar|demons?|devils?|small folk|halflings?)\b/i;
// A figure raising both arms or hands over a kneeling or gathered crowd is drawn as a priest's rite (b101's Parim Answers the
// Oaths and b081's zin_red_wake_1, 23 November 2026); a scene shows the gesture of the act itself instead.
const ARMS_RAISED = /\b(rais(es|ed|ing)|lift(s|ed|ing)|holds? up|spreads?) (both |his |her |their )?(arms|hands)\b|\b(arms|hands) (raised|lifted|aloft|outstretched|spread|up)\b|\bin blessing\b|\bbless(es|ing)? (the|a|over)\b/i;
// Elves dressed in finery come out as glossy film elves, not as their portraits (the lead's elf sweep, 23 November 2026: 84
// panels with silk, gold robes and braids); an elf scene keeps them in plain leather, wool and fur.
const ELF_WORDS = /\b(elves|elf|elven|elvish)\b/i;
const ELF_FINERY = /\b(silks?|silken|satin|brocade|velvet|embroider\w*|gilded|gilt|circlets?|diadems?|blond\w*|fair-haired|golden-haired|ethereal)\b|\b(gold|golden|white|silver|green-and-gold|gold-trimmed|gold-embroidered)( and \w+)? (robes?|gowns?|mantles?|raiment|finery)\b/i;
const CROWD_BELOW = /\b(kneel\w*|congregation|crowd|mourners|faithful|worshippers|gathered|assembl\w*|field of)\b/i;
const SCENE_TIME = /\b(dawn|daybreak|sunrise|first light|morning|noon|midday|afternoon|day|daylight|daytime|sunlit|sunny|sun|overcast|grey sky|storm\w*|rain\w*|snow\w*|mist\w*|fog\w*|evening|dusk|twilight|sunset|golden hour|night\w*|midnight|moon\w*|starlit|firelit|fire-lit|candle-?lit|torchlit|torch-lit)\b/i;
const MAX_SCENE = 320;
const SCENE_DARK = /\b(night\w*|midnight|moon\w*|starlit|candle\w*|firelit|fire-lit|torchlit|torch-lit|by torchlight|by firelight|lamplight|darkness|in the dark|dim|gloom\w*)\b/i;
// Owner answer 221: rows A and B vary their light, and every refused sheet was evenly bright; the style gate wants one panel in low
// light a sheet, so each sheet's scenes include at least one at dusk, at night, by firelight or under an overcast or stormy sky.
const SCENE_LOW = new RegExp(`${SCENE_DARK.source}|\\b(dusk|twilight|sunset|evening|overcast|grey sky|leaden|storm\\w*|rain\\w*|mist\\w*|fog\\w*|smoke|smoky|ember\\w*)\\b`, 'i');
const SCENE_CLEAR = /\b(blue|azure|cobalt|sapphire|turquoise|teal|green|emerald|spring|verdant|moonlight|moonlit|gold-lit|golden light|bright sea|clear sky|blue sky|sunlit sea|violet|crimson banners)\b/i;
// Owner answer 221: every people is drawn after its accepted portraits, so a scene's figures must belong to a people of the look
// sheet with a portrait (men by their culture: "Lake Aenoran men", "Noric riders"); a people without one is refused.
const ANY_FIGURE = new RegExp(`\\b(${FIGURE_WORDS.slice(1, -1)}|man|woman|male|female|figures?|crowd|priests?|merchants?|farmers?|keepers?|children|child|boy|girl|stranger|guide|herders?|fishermen|smiths?|scribes?|pilgrims?)\\b`, 'i');
function peopleFault(t) {
  const found = peopleAnchors([t]);
  const bare = found.filter(p => !p.paths?.length).map(p => p.name);
  if (bare.length) return `${bare.join(', ')} ${bare.length > 1 ? 'have' : 'has'} no accepted portrait to draw them after`;
  // A found people's own name is taken out first, so a compound name ("dwarf-goblin") is not read again as two other peoples.
  const figures = json(path.join(ROOT, 'tools/content/data/event_figures.json')).peoples;
  const matchOf = p => figures.find(x => x.name === p.name).match;
  const rest = found.reduce((s, p) => s.replace(new RegExp(`\\b(${matchOf(p)})\\b`, 'gi'), ' '), t.replace(PEOPLE_PLACE_NAMES, 'the place'));
  const named = [...new Set((rest.match(new RegExp(PEOPLE_WORDS.source, 'gi')) ?? []).map(w => w.toLowerCase()))].filter(w => !/^(men|man|woman|women|human)$/.test(w));
  const covered = w => found.some(p => new RegExp(`\\b(${matchOf(p)})\\b`, 'i').test(w));
  const orphan = named.filter(w => !covered(w));
  if (orphan.length) return `${orphan.join(', ')} ${orphan.length > 1 ? 'have' : 'has'} no accepted portrait in the look sheet`;
  if (!found.length && ANY_FIGURE.test(t)) return `its figures belong to no people with a portrait; name their people or the men's culture ("Lake Aenoran men", "Noric riders", "orcs")`;
  return null;
}
// The realms of the east lands, by roster tag and key (tools/content/data/world/roster.json); an item's realm is its tags
// (ideas) or its tree (focus, regional_<key>).
const EAST = (() => {
  try {
    const r = json(path.join(ROOT, 'tools/content/data/world/roster.json'));
    return new Set(r.realms.filter(x => x.region === 'east_lands').flatMap(x => [x.tag, x.key].filter(Boolean).map(s => s.toLowerCase())));
  } catch { return new Set(); }
})();
const isEastern = realm => String(realm ?? '').toLowerCase().split(/[\s,]+/).some(w => EAST.has(w.replace(/^regional_/, '')));
const IDEA_BOX =/\b(niches?|alcoves?|archway|in an arch|in its arch|landscapes?|vistas?|harbou?r scene|seen through|in a window|valley|road winding)\b/i;

function load(batchId) {
  const file = path.join(BATCHES, `${batchId}.json`);
  if (!existsSync(file)) throw new Error(`no batch ${batchId} (${path.relative(ROOT, file)})`);
  const b = json(file);
  const subjFile = path.join(BATCHES, `${batchId}.subjects.json`);
  const own = existsSync(subjFile) ? json(subjFile) : [];
  return { b, subjFile, own: new Map(own.map(x => [x.key, x.subject])) };
}

// The event routes: four to a sheet (event) and one picture per request (event1, owner answer 223).
const isEv = b => b.method === 'event' || b.method === 'event1';
// The sheets of a batch with their keys, and the shared subjects already written for the method.
function sheetsOf(b) {
  if (b.method === 'focus') return json(FOCUS_CELLS).sheets.filter(s => b.sheets.includes(s.sheet));
  if (b.method === 'idea') return json(IDEA_CELLS).sheets.filter(s => b.sheets.includes(s.sheet));
  if (b.method === 'event') return json(EVENT_SHEETS).sheets.filter(s => b.sheets.includes(s.sheet));
  if (b.method === 'icon' || b.method === 'event1') return b.sheets.map(s => ({ sheet: s.sheet, keys: s.keys }));
  throw new Error(`unknown method ${b.method}`);
}
function sharedSubjects(b) {
  if (b.method === 'focus') return new Map(json(FOCUS_SUBJECTS).subjects.map(x => [x.key, x.subject]));
  if (b.method === 'idea') return new Map(json(IDEA_SUBJECTS).subjects.map(x => [x.key, x.subject]));
  if (isEv(b)) return new Map(json(SCENES_FILE).scenes.map(x => [x.key, x.scene]));
  return new Map();
}
const subjectsFor = (b, own) => new Map([...sharedSubjects(b), ...own]);

// What each key is: from the manifests (name, text, realm), so a lane writes from the content's own words.
function itemInfo(b) {
  const out = new Map();
  if (b.method === 'focus') {
    const fm = json(path.join(DIR, 'focus_manifest.json'));
    for (const o of fm.own) out.set(o.key, { name: o.name, text: o.desc, realm: o.tree });
    // A general group (general_<slug>) is one icon for the same-named focus in several trees: its name is the shared name.
    for (const l of fm.library) out.set(l.key, { name: l.sample_names[0] ?? null, text: `the same focus in ${l.trees.length} trees: ${l.trees.join(', ')}`, realm: 'general' });
    // A key the manifest has no row for (a shared tree's focus that only its regional copies show, b164 and b165 of 27 November
    // 2026) reads its name and text from the localisation: <tree>__<focus> is zin_<tree>_<focus> and its _desc.
    const L = locText(), tidy = s => (s ?? '').replace(/§[A-Za-z!]|£\w+|\$[^$]*\$|\[[^\]]*\]|\\n/g, ' ').replace(/\s+/g, ' ').trim() || null;
    for (const s of sheetsOf(b)) for (const k of s.keys) {
      if (out.get(k)?.name || !k.includes('__')) continue;
      const [tree, focus] = k.split('__'), id = `zin_${tree}_${focus}`;
      const name = tidy(L.get(id) ?? L.get(id.replace(/_focus$/, '')));
      if (name) { out.set(k, { name, text: tidy(L.get(`${id}_desc`)), realm: tree }); continue; }
      // A tree rebuilt after the last build (Aenor's rework, answer 309) has its names only in its design file so far.
      const df = path.join(ROOT, `docs/design/focus/${tree}.json`);
      const f = existsSync(df) ? (json(df).focuses ?? []).find(x => x.key === focus) : null;
      if (f?.name) out.set(k, { name: f.name, text: f.desc ?? null, realm: tree });
    }
  }
  if (b.method === 'idea') {
    // Every idea of the inventory, not only the manifest's own pictures: a timed reward planned on its own plate still has its
    // name. The inventory is regenerated by scan.mjs when it is missing.
    const invFile = path.join(DIR, 'data/idea_inventory.json');
    if (!existsSync(invFile)) execFileSync('node', [path.join(ROOT, 'tools/content/assets_bulk/scan.mjs')], { cwd: ROOT });
    for (const i of json(invFile)) out.set(i.id.replace(/^zin_/, ''), { name: i.name, text: i.desc, realm: (i.start_tags.length ? i.start_tags : i.tags).join(' ') });
    for (const u of json(path.join(DIR, 'idea_manifest.json')).unique) out.set(u.key, { name: u.name, text: u.desc, realm: (u.tags ?? []).join(' '), people: (u.people ?? []).join(' ') });
  }
  if (isEv(b)) {
    const man = json(path.join(DIR, 'event_manifest.json'));
    for (const e of man.beats) out.set(e.key, { name: e.title, text: e.desc, realm: e.namespace, people: (e.region ?? []).join(' ') });
    // A flavour set is one shared picture for several events: it takes the title and text of its first event (b071's seven sets
    // had no name, so the lint refused them).
    const invFile = path.join(DIR, 'data/event_inventory.json');
    if (!existsSync(invFile)) execFileSync('node', [path.join(ROOT, 'tools/content/assets_bulk/scan.mjs')], { cwd: ROOT });
    const inv = json(invFile), byId = new Map((Array.isArray(inv) ? inv : inv.events).map(e => [e.id, e]));
    for (const f of man.flavour ?? []) {
      const first = (f.events ?? []).map(id => byId.get(id)).find(e => e?.title);
      if (first) out.set(f.key, { name: first.title, text: `${first.desc ?? ''} (one picture for ${f.events.length} ${f.theme} event${f.events.length === 1 ? '' : 's'}, region ${f.region})`, realm: f.region, people: '' });
    }
  }
  if (b.method === 'icon') for (const s of b.sheets) for (const it of s.items ?? []) out.set(it.key, { name: it.name, text: it.text ?? null, realm: it.realm ?? null });
  return out;
}

export function lint(batchId, onlySheet = null) {
  const { b, own } = load(batchId);
  const subj = subjectsFor(b, own), problems = [];
  // Idea sheets are drawn on a magenta key since answer 182, as focus badges are (their frame-family palettes are tested apart).
  const magenta = b.method === 'icon' ? loadSpec().families.find(f => f.id === b.family)?.ground === 'magenta' : b.method === 'idea';
  const info = itemInfo(b);
  for (const s of sheetsOf(b).filter(x => !onlySheet || x.sheet === onlySheet)) for (const k of s.keys) {
    // An item with no name in the localisation cannot be drawn from its own words: a content fault, reported to the lead.
    if (b.method !== 'icon' && !info.get(k)?.name) problems.push(`${s.sheet} ${k}: no localised name (report to the lead; do not invent one)`);
    const t = subj.get(k);
    if (!t) { problems.push(`${s.sheet} ${k}: no subject`); continue; }
    // Shared subjects (written before the production) are held to the content rules too: Lerendor's asked for gun decks.
    if (own.has(k) && t.length > MAX_SUBJECT && !isEv(b)) problems.push(`${k}: subject longer than ${MAX_SUBJECT} characters`);
    // The lone-eye, lone-hand, bundle-of-rods and metal-horn rules are for icons and badges, where one object stands alone; an
    // event scene shows them in a person's hands.
    for (const [re, why] of BANNED) if (!(isEv(b) && /lone eye|lone hand|fasces|metal horn|harp|bare shell|skull|at badge size/.test(why)) && re.test(t)) problems.push(`${k}: ${why} (${t.match(re)[0]})`);
    // The Ember Lands and the demons (owner answer 272): no ordinary men or women and no pastoral land in an Ember Lands scene, and
    // never a crowd of boar-headed demons (tools/content/assets_bulk/ember.mjs).
    if (isEv(b) && isEmber(k, info.get(k)?.realm)) for (const f of emberFaults(t)) problems.push(`${k}: ${f}`);
    { const f = boarFault(t); if (f) problems.push(`${k}: ${f}`); }
    // Peoples the owner has not passed yet (docs/plans/assets_bulk/paused.json peoples): no scene shows them (b188 drew an orc chief,
    // small folk and trolls on a glacier that read as the ice trolls still being designed).
    if (isEv(b)) {
      const pf = path.join(ROOT, 'docs/plans/assets_bulk/paused.json');
      const unpassed = existsSync(pf) ? Object.entries(json(pf).peoples ?? {}).filter(([n]) => n !== 'about') : [];
      for (const [name, src] of unpassed) { const m = t.match(new RegExp(src, 'i')); if (m) problems.push(`${k}: shows ${name.replace(/_/g, ' ')} (${m[0]}), whose look the owner has not passed yet; leave them out of the scene or hold the event`); }
    }
    // The canon rules of the art audit (data/canon_prompt_rules.json): an orc Goldoroth, a built Great Wall, dark-skinned elves and
    // the rest. The item's key and realm go with the subject, so a rule tied to a realm (Goldoroth is men, K79) applies.
    for (const h of errorsOf(checkPrompt(`${k} ${info.get(k)?.realm ?? ''}: ${t}`, CANON))) problems.push(`${k}: canon ${h.rule}: ${h.canon ?? ''}`.slice(0, 300));
    if (magenta && KEY_HUES.test(t)) problems.push(`${k}: a key hue on a magenta sheet (${t.match(KEY_HUES)[0]})`);
    if (magenta && KEY_BACKDROP.test(t)) problems.push(`${k}: a backdrop or glow on a magenta sheet (${t.match(KEY_BACKDROP)[0]})`);
    // Answer 182: an idea picture stands free, so no niche or arch around it and no landscape (b008 drew lamps in stone niches
    // and pilgrim roads as rectangular landscapes).
    if (b.method === 'idea' && IDEA_BOX.test(t)) problems.push(`${k}: a niche, arch or landscape around an idea picture (${t.match(IDEA_BOX)[0]}); draw the object on its own`);
    // The lead's rule after b013 (7 of 26 repairs rested on a lamp; the owner refused an oil lamp for Aenor as an eastern
    // thing): a lamp or lantern only where the item is about light, and an oil lamp only for a realm of the east lands.
    if (b.method === 'idea' || b.method === 'focus') {
      const it = info.get(k) ?? {}, about = `${it.name ?? ''} ${it.text ?? ''}`;
      // An item whose own name names a lamp (Burrikkrit's goblin lamps) is about that lamp, so the light rule stands aside; the
      // oil-lamp rule still holds, because a lamp left to the model comes out a genie's oil lamp (b024 and b031: seven goblin
      // lamps). A western or goblin lamp is a cage-lantern, a horn lantern, a brazier or a candle-wheel.
      if (LAMP.test(t) && !LAMP.test(it.name ?? '') && !LIGHT_TOPIC.test(about)) problems.push(`${k}: a lamp or lantern for an item that is not about light (${t.match(LAMP)[0]}); give it another subject`);
    }
    // The oil-lamp rules hold for event scenes too (b184's "brass lamp" in the Burrikkrit throne-cave came back a genie's oil lamp twice).
    if (b.method === 'idea' || b.method === 'focus' || isEv(b)) {
      const it = info.get(k) ?? {};
      if (/\blamps?\b/i.test(t) && !OIL_LAMP.test(t) && !isEastern(it.realm) && !/\b(cage|horn|brazier|candle|lantern|torch|iron|stone|tallow)\b/i.test(t)) problems.push(`${k}: a bare "lamp" outside the east lands is drawn as a genie's oil lamp; name the kind (cage-lantern, horn lantern, brazier, candle)`);
      if (OIL_LAMP.test(t) && !isEastern(it.realm)) problems.push(`${k}: an oil lamp outside the east lands (${t.match(OIL_LAMP)[0]}); oil lamps belong to eastern realms`);
    }
    // Owner answer 204: each event scene names its own time of day or light, so a sheet varies (the drifted batches were dark,
    // candle-lit rooms one after another).
    // A hold's people must be named: the brief sends a people's look and portraits only when the scene names it, and b075's
    // "a male hold-master" of a dwarf hold came out a man (LANES 2a).
    // The people word belongs to the figure itself: b075's scene named "dwarves on the road beyond", and only those came out dwarves.
    if (isEv(b)) for (const m of t.matchAll(new RegExp(HOLD_WORDS.source, 'gi'))) {
      const before = t.slice(Math.max(0, m.index - 40), m.index).split(/[\s,;]+/).slice(-4).join(' ');
      if (!PEOPLE_WORDS.test(before)) { problems.push(`${k}: a hold's figures without their people (${m[0]}); put the people that holds it right before them (a dwarf, orc or goblin ${m[0]}: read the event's own text and realm)`); break; }
    }
    if (isEv(b) && THE_WALL.test(t) && !WALL_MOUNTAIN.test(t)) problems.push(`${k}: "${t.match(THE_WALL)[0]}" without its mountains is drawn as a built wall with towers (K2); say it is a mountain range ("the Wall's grey peaks", "a gate in a pass of the Wall")`);
    // A scene may show other peoples on purpose ("men of the coast"); it passes when it names any people at all.
    if (isEv(b)) { const ppl = REALM_PEOPLE.get(realmOf(k)); if (ppl && PEOPLE_NAME[ppl] && !PEOPLE_NAME[ppl].test(t) && !PEOPLE_WORDS.test(t.replace(/\b\w+'s\b/g, '').replace(/\b(an? |the )?([\w-]+ ){0,2}(man|woman)\b/gi, ''))) problems.push(`${k}: a scene of a realm of ${ppl.replace('_', ' ')} whose figures name no people; they come out as men. Name who they are: the realm's own ${ppl.replace('_', ' ')}, or men or another people where the event's text says so`); }
    if (isEv(b)) { const rf = realmFigureFault(t); if (rf) problems.push(`${k}: figures of a realm whose people is not men, without that people named: ${rf}; name them ("sea-orc chiefs of Belonton")`); }
    // Any raised or lifted arms, crowd named or not: the model adds the kneeling crowd itself (b085's chalgwyn_4, 23 November 2026).
    if (isEv(b) && ARMS_RAISED.test(t)) problems.push(`${k}: a figure raising both arms or hands before a crowd (${t.match(ARMS_RAISED)[0]}) is drawn as a priest's rite; show the act itself (a handshake, a sealed casket, a banner raised)`);
    if (isEv(b) && ELF_WORDS.test(t) && ELF_FINERY.test(t)) problems.push(`${k}: elves with "${t.match(ELF_FINERY)[0]}" are drawn as glossy film elves; dress them as their portraits, in plain leather, wool and fur with weathered faces`);
    if (isEv(b)) { const pf = peopleFault(t); if (pf) problems.push(`${k}: ${pf}`); }
    if (isEv(b) && !SCENE_TIME.test(t)) problems.push(`${k}: the scene names no time of day or light (dawn, morning, noon, afternoon, dusk, night...)`);
    // Four scenes, the canon looks of their named figures and the close fit the tool's 4000 characters only when a scene stays short.
    if (isEv(b) && own.has(k) && t.length > MAX_SCENE) problems.push(`${k}: scene longer than ${MAX_SCENE} characters`);
  }
  // Answer 221: at least one scene in low light (dusk, night, firelight, overcast or storm) and at most two at night or by candle.
  if (b.method === 'event') for (const s of sheetsOf(b).filter(x => !onlySheet || x.sheet === onlySheet)) {
    const dark = s.keys.filter(k => SCENE_DARK.test(subj.get(k) ?? ''));
    if (dark.length > 2) problems.push(`${s.sheet}: ${dark.length} night or candle-lit scenes (${dark.join(', ')}); at most two a sheet`);
    // The lead, after the brown first ten of answer 221: one scene in clear, strong colour on every sheet as well.
    if (!s.keys.some(k => SCENE_CLEAR.test(subj.get(k) ?? ''))) problems.push(`${s.sheet}: no scene in clear, strong colour; give one of them a blue, green or gold light of its own (blue moonlight, spring green, a bright sea, a gold-lit hall), so the sheet is not all brown-grey`);
    if (!s.keys.some(k => SCENE_LOW.test(subj.get(k) ?? ''))) problems.push(`${s.sheet}: no scene in low light; give one of them dusk, night, firelight or an overcast or stormy sky (rows A and B vary their light)`);
  }
  return problems;
}

// The first batch (in batch order) other than this one that holds a sheet of this name, when it comes before this batch; else null.
export function earlierBatchWithSheet(batchId, sheetName) {
  for (const f of readdirSync(BATCHES).filter(n => /^b\d+\.json$/.test(n)).sort()) {
    const id = f.replace(/\.json$/, '');
    if (id >= batchId) return null;
    const b = json(path.join(BATCHES, f));
    if ((b.sheets ?? []).some(s => (typeof s === 'string' ? s : s.sheet) === sheetName)) return id;
  }
  return null;
}

export function request(batchId, sheetName, version = 1) {
  const { b, own } = load(batchId);
  const sheet = sheetsOf(b).find(s => s.sheet === sheetName);
  if (!sheet) throw new Error(`${sheetName} is not in batch ${batchId}`);
  // Owner answer 232: one asset per request, whatever the method (one_asset.mjs), checked before anything else. The
  // four-to-a-sheet event method is closed: an event picture is drawn as event1.
  if (b.method === 'event') throw new Error(`${sheetName}: event sheets hold four pictures; ${ONE_ASSET_RULE}, so plan each picture as an event1 sheet`);
  // A paused family draws nothing (docs/plans/assets_bulk/paused.json; owner answer 287 paused focus badges and achievements). Checked
  // before any paid call, so a running drawmany's later children stop at once and the ones in flight finish without being killed.
  const pausedFile = path.join(ROOT, 'docs/plans/assets_bulk/paused.json');
  const paused = existsSync(pausedFile) ? json(pausedFile) : { methods: {} };
  // A paused method may open tree by tree (paused.json open: { focus: ["aenor"] }, answer 309 lifted the pause for Aenor's badges only).
  if (paused.methods?.[b.method] && !(paused.open?.[b.method] ?? []).includes(sheet.tree)) throw new Error(`PAUSED: ${b.method} sheets are paused (${paused.methods[b.method]}); ${sheetName} is not drawn`);
  assertOneAsset(sheetName, sheet.keys.length);
  const problems = lint(batchId, sheetName);
  if (problems.length) throw new Error(`lint fails for this sheet; fix the subjects first:\n${problems.join('\n')}`);
  // A redraw takes the next version (--v=2): the same key would replay the stored first drawing.
  // A sheet name an earlier batch already drew (b181's ev-zin-deep-32 after b156's, 27 November 2026) would replay that batch's
  // stored picture or be refused as a reused key: a later batch's key carries its batch id. The first batch keeps the plain key.
  const subj = subjectsFor(b, own), key = earlierBatchWithSheet(batchId, sheetName) ? `assets-bulk-${batchId}-${sheetName}-v${version}` : `assets-bulk-${sheetName}-v${version}`;
  if (b.method === 'focus') {
    const [br] = focusBadgeBriefs([sheet], subj, sheet.tree);
    return { ...FIXED, asset: br.asset, style_pack: BADGE_PACK, references: [{ path: 'art/source/focus/focus-aenor-b02.png', role: 'style_anchor' }, { path: 'art/source/focus/focus-aenor-b10.png', role: 'style_anchor' }], brief: br.brief, idempotency_key: key, approve: true };
  }
  if (b.method === 'idea') {
    const [job] = ideaSheetJobs([sheet], subj, 'unused');
    // Answer 182: never the shipped square sheets as anchors (they carry the tile the owner rejected).
    if (sheet.method === 'square') throw new Error(`${sheetName} is a shipped square sheet; its redraw is planned as a free sheet`);
    if (job.prompt.length > 4000) throw new Error(`${sheetName}: the brief is ${job.prompt.length} characters, over the tool's 4000; shorten its longest subjects`);
    return { ...FIXED, asset: assetName(sheetName), style_pack: 'zin_icon_sheets', references: FREE_REFERENCES, brief: job.prompt, idempotency_key: key, approve: true };
  }
  if (b.method === 'event1') {
    // Owner answer 223: one event picture per request, on the provider's full landscape canvas (event_single.mjs).
    if (sheet.keys.length !== 1) throw new Error(`${sheetName}: an event1 sheet holds exactly one picture`);
    const br = singleBrief(sheet.keys[0], subj.get(sheet.keys[0]));
    return { ...FIXED, asset: assetName(sheetName), style_pack: 'zin_event_single', references: br.references, brief: br.brief, idempotency_key: key, approve: true };
  }
  if (isEv(b)) {
    const br = eventBrief(sheet, subj);
    return { ...FIXED, asset: br.asset, style_pack: br.style_pack, references: br.references, brief: br.brief, idempotency_key: key, approve: true };
  }
  const spec = loadSpec(), fam = spec.families.find(f => f.id === b.family);
  const items = sheet.keys.map(k => ({ key: k, label: k, subject: subj.get(k) }));
  const grid = iconGrid(fam, items.length);
  const br = iconBrief(spec, { ...fam, ...grid, items });
  const plan = rowPlan(items.length, grid.cols, grid.rows, fam.ground === 'black' ? 'picture' : 'item', fam.ground === 'black' ? 'black' : fam.ground);
  if (plan) br.brief = br.brief.replace('The items are, read', `${plan}\nThe items are, read`);
  // The lead's order of 23 November 2026: the family's approved first-ten sheet is the style anchor of every production request.
  // A sheet may carry a note for the brief (the medal tiers: each column one design in three metals).
  const note = (b.sheets.find?.(s => s.sheet === sheetName) ?? {}).brief_note;
  if (note) br.brief = br.brief.replace('The items are, read', `${note}\nThe items are, read`);
  // Owner answer 221 holds for icons with figures too (b151's officer-corps groups went out with no portrait): every people a
  // subject names sends one of its accepted portraits as a subject anchor, with its look in the brief.
  const peoples = peopleAnchors(items.map(i => i.subject ?? ''));
  if (peoples.length) br.brief = br.brief.replace('The items are, read', `${peoples.map(p => `${p.name} (item ${p.panels.join(', ')}): ${p.look}.`).join('\n')}\nThe items are, read`);
  if (br.brief.length > 4000) throw new Error(`${sheetName}: the brief is ${br.brief.length} characters, over the tool's 4000`);
  const anchor = iconBounds(b.family)?.anchor;
  const style = anchor ? [{ path: anchor, role: 'style_anchor' }, ...br.references.filter(r => r.path !== anchor)] : br.references;
  const people = peoples.map(p => p.paths[0]).filter(Boolean).map(path => ({ path, role: 'subject_anchor' }));
  if (people.length > 7) throw new Error(`${sheetName}: ${people.length} peoples on one sheet, over the tool's references; spread them over sheets`);
  const references = [...style.slice(0, Math.max(1, Math.min(4, 8 - people.length))), ...people];
  return { ...FIXED, asset: assetName(sheetName), style_pack: br.style_pack, references, brief: br.brief.replace(/^(Twelve|Nine|Six|Three|Two) (\w)/, (_, n, c) => c.toUpperCase()), idempotency_key: key, approve: true };
}

// The share of painted (non-key, opaque) pixels in each grid cell past the sheet's item count; a cell above EMPTY_PAINT fails.
// The key is read from the sheet's corner; a sheet the tool returned with alpha counts opaque pixels.
const EMPTY_PAINT = 0.04;
export async function emptyCellFails(raw, sheet) {
  const n = sheet.keys.length, cells = sheet.cols * sheet.rows;
  if (n >= cells) return [];
  const { data, info } = await sharp(raw).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, at = (x, y) => (y * W + x) * 4;
  const k = [data[at(2, 2)], data[at(2, 2) + 1], data[at(2, 2) + 2]], keyAlpha = data[at(2, 2) + 3] < 128;
  const cw = W / sheet.cols, ch = H / sheet.rows, fails = [];
  for (let c = n; c < cells; c++) {
    const x0 = Math.floor((c % sheet.cols) * cw), y0 = Math.floor(Math.floor(c / sheet.cols) * ch);
    let paint = 0, all = 0;
    for (let y = y0 + Math.floor(ch * 0.1); y < y0 + ch * 0.9; y += 2) for (let x = x0 + Math.floor(cw * 0.1); x < x0 + cw * 0.9; x += 2) {
      const i = at(x, Math.floor(y)); all++;
      const painted = keyAlpha ? data[i + 3] > 128 : data[i + 3] > 128 && Math.hypot(data[i] - k[0], data[i + 1] - k[1], data[i + 2] - k[2]) > 60;
      if (painted) paint++;
    }
    if (all && paint / all > EMPTY_PAINT) fails.push(`cell ${c + 1} should be empty but is ${Math.round(paint / all * 100)}% painted: the model drew more badges than the sheet's ${n} items`);
  }
  return fails;
}

async function reviewPage(dir, sheet, info, w, h) {
  const items = sheet.keys.filter(k => existsSync(path.join(dir, `${k}.png`))).map(k => `${info.get(k)?.name ?? k}|${path.join(dir, `${k}.png`)}`);
  if (!items.length) return;
  execFileSync('python', ['-B', path.join(ROOT, 'tools/content/assets_bulk/review_sheet.py'), 'auto', path.join(dir, `${sheet.sheet}.review.jpg`), `${sheet.sheet}: ${items.length} pictures at the game's size (${w} x ${h}) and enlarged`, ...items], { cwd: ROOT });
}

export async function cut(batchId, sheetName, raw) {
  const { b } = load(batchId);
  const sheet = sheetsOf(b).find(s => s.sheet === sheetName);
  if (!sheet) throw new Error(`${sheetName} is not in batch ${batchId}`);
  const dir = path.join(OUT, batchId, sheetName);
  mkdirSync(dir, { recursive: true });
  const info = itemInfo(b);
  let result;
  if (b.method === 'focus') {
    // A sheet drawn on the wrong grid leaves template cells empty (b045's nondondor-b03: nine badges in three columns, not four);
    // the cutter's refusal is recorded as a gate failure, so the lane redraws it like any other.
    let cutResult;
    try { cutResult = await cutBadgeSheet(raw, sheet, { w: FOCUS_W, h: FOCUS_H }); }
    catch (e) { if (!/no painting in cell/.test(e.message)) throw e; cutResult = { pieces: [], report: null, emptyCells: `${e.message.replace(/^badge sheet: /, '')}: the model drew a different grid from the template` }; }
    const { pieces, report } = cutResult;
    // The same key cleanup and key-residue gate as every other magenta sheet (Lerendor b08's plum cushion passed the bare cut).
    const fails = cutResult.emptyCells ? [cutResult.emptyCells] : pieces.length === sheet.keys.length ? [] : [`cut ${pieces.length} of ${sheet.keys.length}`];
    // A badge fitted under MIN_FIT of the frame on either side is several badges merged into one cell or a fragment of one
    // (b004's b11 v2: a column of three badges fitted at 31 by 84 passed the old gate).
    for (const c of report?.cells ?? []) if (c.fit && (c.fit[0] < FOCUS_W * MIN_FIT || c.fit[1] < FOCUS_H * MIN_FIT)) fails.push(`${c.key}: fitted at ${c.fit[0]} by ${c.fit[1]}, a merged or broken cell`);
    for (const p of pieces) {
      keyCleanup(p.buf);
      keyEdgeCleanup(p.buf, FOCUS_W);
      const share = keyResidue(p.buf);
      if (share > KEY_RESIDUE) fails.push(`${p.key}: ${Math.round(share * 1000) / 10}% key-tinted pixels`);
      const specks = keySpecks(p.buf);
      if (specks > KEY_SPECKS) fails.push(`${p.key}: ${specks} key-tinted pixels (pink or purple dots)`);
      await sharp(p.buf, { raw: { width: FOCUS_W, height: FOCUS_H, channels: 4 } }).png().toFile(path.join(dir, `${p.key}.png`));
    }
    // The empty-cell gate: a sheet of fewer items than grid cells must leave the last cells empty. Paint there means the model
    // drew a full grid and the cut paired two badges in a cell (b040's hunhun-b03: twelve badges for six items passed).
    fails.push(...await emptyCellFails(raw, sheet));
    result = { gate: fails.length ? 'fail' : 'pass', fails, report: report ?? null };
    await reviewPage(dir, sheet, info, FOCUS_W, FOCUS_H);
  } else if (b.method === 'idea') {
    // The free cut with the key cleanup and the key-residue gate, plus source pieces at SRC_SCALE for the idea family's own
    // processing at install.
    // A sheet drawn on the wrong grid is a gate failure here too (b063's nezer-01), not a cutter error.
    let pieces, gridFail = null;
    try { pieces = await cutIdeaSheet(raw, sheet, { src: SRC_SCALE }); }
    catch (e) { if (!/no painting in cell/.test(e.message)) throw e; pieces = []; gridFail = `${e.message.replace(/^badge sheet: /, '')}: the model drew a different grid from the template`; }
    const fails = gridFail ? [gridFail] : pieces.length === sheet.keys.length ? [] : [`cut ${pieces.length} of ${sheet.keys.length}`];
    mkdirSync(path.join(dir, 'src'), { recursive: true });
    for (const p of pieces) {
      // The silhouette's key-tinted rim, which keyCleanup's alpha test leaves (lib/key_residue.mjs).
      keyEdgeCleanup(p.buf, IDEA_W);
      if (p.src) keyEdgeCleanup(p.src, IDEA_W * SRC_SCALE);
      if (p.residueFail) fails.push(`${p.key}: ${Math.round(p.residue * 1000) / 10}% key-tinted pixels`);
      const specks = keySpecks(p.buf);
      if (specks > KEY_SPECKS) fails.push(`${p.key}: ${specks} key-tinted pixels (pink or purple dots)`);
      await sharp(p.buf, { raw: { width: IDEA_W, height: IDEA_H, channels: 4 } }).png().toFile(path.join(dir, `${p.key}.png`));
      if (p.src) await sharp(p.src, { raw: { width: IDEA_W * SRC_SCALE, height: IDEA_H * SRC_SCALE, channels: 4 } }).png().toFile(path.join(dir, 'src', `${p.key}.png`));
    }
    if (sheet.method !== 'square') fails.push(...await emptyCellFails(raw, sheet));
    result = { gate: fails.length ? 'fail' : 'pass', fails };
    await reviewPage(dir, sheet, info, IDEA_W, IDEA_H);
  } else if (b.method === 'event1') {
    const rep = await singleCut(raw, sheet.keys[0], dir);
    result = { gate: rep.gate, fails: rep.fails, contact: path.relative(ROOT, path.join(dir, `${sheet.keys[0]}.png`)) };
  } else if (isEv(b)) {
    // A sheet whose four pictures the cutter cannot take as one even grid (b083's event-237: the left column drawn narrower) is a
    // drawing fault: it is recorded as a gate failure, so the lane redraws it, instead of stopping with a cutter error.
    let rep;
    try { rep = await eventCut(raw, sheet, dir); }
    catch (e) { if (!/found .* panels, expected/.test(e.message)) throw e; rep = { gate: 'fail', fails: [`layout: ${e.message.replace(/^[^:]+: /, '')}; the four pictures are not one even 2 x 2 grid of equal panels (redraw on the layout template)`] }; }
    result = { gate: rep.gate, fails: rep.fails, contact: path.relative(ROOT, path.join(dir, `${sheetName}.contact.png`)) };
  } else {
    const spec = loadSpec(), fam = spec.families.find(f => f.id === b.family);
    const rep = await iconCut({ ...fam, ...iconGrid(fam, sheet.keys.length), items: sheet.keys.map(k => ({ key: k })) }, raw, dir);
    // The family's style gate against its approved first ten (lib/icon_style.mjs), upper bound as well as lower.
    const style = iconBounds(b.family);
    const styleFails = [];
    if (style) {
      const items = [];
      for (const k of sheet.keys) { const f = path.join(dir, 'src', `${k}.png`); if (existsSync(f)) items.push({ key: k, ...(await itemStyle(f)) }); }
      styleFails.push(...judgeIcons(items, style.bounds));
    }
    result = { gate: rep.gate === 'pass' && !styleFails.length ? 'pass' : 'fail', fails: [...(rep.residue ?? []), ...styleFails] };
    await reviewPage(dir, sheet, info, fam.canvas[0], fam.canvas[1]);
  }
  const statusFile = path.join(BATCHES, `${batchId}.status.json`);
  // drawmany's jobs finish in parallel processes: an unlocked read-modify-write lost b196's east-24 line (28 November 2026), so the
  // status file is read and written under a lock directory (mkdir is atomic; a lock older than 60 s is a crashed job's and is taken over).
  const lock = `${statusFile}.lock`;
  for (let t = 0; ; t++) {
    try { mkdirSync(lock); break; } catch (e) {
      if (e.code !== 'EEXIST') throw e;
      try { if (Date.now() - statSync(lock).mtimeMs > 60000) { rmSync(lock, { recursive: true, force: true }); continue; } } catch { /* the holder just released it */ }
      if (t > 600) throw new Error(`${statusFile}: lock held for a minute`);
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 100);
    }
  }
  let entry;
  try {
    const status = existsSync(statusFile) ? json(statusFile) : { batch: batchId, sheets: {} };
    // A recut changes the pixels, so the review starts again; the holds stay, since they are about subjects, not pixels.
    const prior = status.sheets[sheetName];
    entry = status.sheets[sheetName] = { raw: path.relative(ROOT, path.resolve(raw)).replace(/\\/g, '/'), dir: path.relative(ROOT, dir).replace(/\\/g, '/'), ...result, reviewed: null, ...(prior?.hold ? { hold: prior.hold } : {}) };
    writeFileSync(statusFile, JSON.stringify(status, null, 1) + '\n');
  } finally { rmSync(lock, { recursive: true, force: true }); }
  return { sheet: sheetName, ...result, dir: entry.dir };
}

// The project's newest hoi4-imagegen CLI (.tools/image_generation/hoi4-imagegen/<version>/). A session's MCP server keeps the
// version it started with, and from 0.4.4 the ledger lock is an OS lock on a lock file that stays on disk, which every 0.3.x
// server reads as held for good ("The file exists", os error 80). Drawing through the newest CLI keeps every lane on one lock.
export function imagegenCli() {
  const dir = path.join(ROOT, '.tools/image_generation/hoi4-imagegen');
  const v = readdirSync(dir).filter(d => /^\d+\.\d+\.\d+$/.test(d) && existsSync(path.join(dir, d, 'hoi4-imagegen.exe')))
    .sort((a, b) => { const [p, q] = [a, b].map(x => x.split('.').map(Number)); return p[0] - q[0] || p[1] - q[1] || p[2] - q[2]; }).pop();
  if (!v) throw new Error(`no hoi4-imagegen CLI under ${path.relative(ROOT, dir)}`);
  return { version: v, exe: path.join(dir, v, 'hoi4-imagegen.exe') };
}

// The tool's status through the same CLI (read only).
export function imageStatus(cli = imagegenCli()) {
  return JSON.parse(execFileSync(cli.exe, ['--project-root', ROOT, '--json', 'call', 'hoi4.image_status', '{}'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 16 << 20 }));
}

// Draws one sheet: the exact request() arguments sent through the newest CLI. Returns the candidate path, or throws with the
// tool's own error (stop on any rate-limit, usage-limit or ledger message). A sign-out is waited out (signout.mjs, D-143): the
// lane checks the status every two minutes for up to an hour and sends the same request (same idempotency key) once the owner
// has signed in; only the first lane to meet it writes the marker and tells the assets lead.
// A rate or usage limit stops every lane (answer 193). The first draw that meets one writes HOLD.json, and every later draw of
// every lane refuses before its paid call until the assets lead removes the file. A lane's own stop pattern is not enough: lane
// 5's chain matched "rate_limit" only, the tool said "rate limit (http_429)", and two more requests went out (28 November 2026).
export const HOLD_FILE = path.join(ROOT, 'docs/plans/assets_bulk/HOLD.json');
export const LIMIT_RE = /http_?429|\b429\b|rate[ _-]?limit|usage[ _-]?limit|too many requests|quota/i;
// A refusal because every local slot is busy is not a new limit: its text repeats the warning of the last 429 (lane 3, 28 November
// 2026). isLimit reads a new limit only.
export const SLOT_BUSY_RE = /every ChatGPT-login slot on this machine is in use/i;
// Every reply of the ChatGPT-login route carries a cost block ("basis": "ChatGPT plan quota: ...", "funding": "plan_quota"), so a
// successful generation matched "quota" and wrote the hold twice (lane 3's Esiroth looks 01 and 02, 23:22Z and 23:26Z, 28 November
// 2026). A successful reply (it parses, has a candidate and no error) is read without its cost blocks and without the word "quota",
// so only a 429 or rate-limit warning in it counts; any other reply is read whole as before.
// No bare "429" here: a successful reply is full of hashes and numbers, and lane 3's own check stopped on "429" inside a SHA-256
// (29 November 2026); a real limit in a success's warnings always names http_429 or the rate limit.
const LIMIT_NO_QUOTA_RE = /http_?429|rate[ _-]?limit|usage[ _-]?limit|too many requests/i;
const COST_TEXT_RE = /"(?:basis|funding)"\s*:\s*"(?:[^"\\]|\\.)*(?:"|$)/g;   // a stored hold text may end inside the note
const replyOf = text => {
  const s = String(text), a = s.indexOf('{');
  for (let b = s.lastIndexOf('}'); a >= 0 && b > a; b = s.lastIndexOf('}', b - 1)) { try { return JSON.parse(s.slice(a, b + 1)); } catch { /* shorter */ } }
  return null;
};
const withoutCost = v => Array.isArray(v) ? v.map(withoutCost) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([k]) => k !== 'cost').map(([k, x]) => [k, withoutCost(x)])) : v;
export const isLimit = text => {
  if (SLOT_BUSY_RE.test(String(text))) return false;
  const r = replyOf(text), gen = r && (r.generation ?? r.result?.generation);
  if (r && !r.error && !r.result?.error && (r.generated === true || gen?.candidates?.length)) return LIMIT_NO_QUOTA_RE.test(JSON.stringify(withoutCost(r)));
  return LIMIT_RE.test(String(text).replace(COST_TEXT_RE, ''));
};
export function assertNoHold() {
  if (existsSync(HOLD_FILE)) { const h = json(HOLD_FILE); throw new Error(`HOLD: every draw is held since ${h.at} (${h.reason}); the assets lead lifts it`); }
}
export function draw(batchId, sheetName, version = 1, { call, status, wait = waitForSignIn, login = call ? () => false : startLogin, log = m => console.error(m) } = {}) {
  if (!call) assertNoHold();   // a test's stubbed call neither reads nor writes the real hold
  const params = request(batchId, sheetName, version), cli = call ? { version: 'stub' } : imagegenCli();
  const dir = path.join(OUT, batchId, sheetName);
  mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `${sheetName}.request-v${version}.json`);
  writeFileSync(file, JSON.stringify(params, null, 1) + '\n');
  const send = call ?? (() => execFileSync(cli.exe, ['--project-root', ROOT, '--json', 'call', 'hoi4.image_interface', `@${file}`], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 }));
  let out;
  for (;;) {
    let err = null;
    try { out = send(); } catch (e) { err = (e.stdout || e.stderr || e.message).toString(); }
    // Only an error is read for a sign-out: a successful result can carry a warning that mentions an earlier one.
    if (err === null) {
      let e = null;
      try { e = JSON.parse(out).error ?? null; } catch { /* not JSON: handled below */ }
      if (!e || !isSignOut(JSON.stringify(e))) break;
      err = JSON.stringify(e);
    }
    const text = err;
    if (!isSignOut(text) && isLimit(text)) {
      if (!call && !existsSync(HOLD_FILE)) writeFileSync(HOLD_FILE, JSON.stringify({ at: new Date().toISOString(), reason: `a limit message on ${batchId} ${sheetName}`, batch: batchId, sheet: sheetName, text: text.slice(0, 600) }, null, 1) + '\n');
      throw new Error(`LIMIT: hoi4-imagegen ${cli.version} returned a rate or usage limit; HOLD.json now stops every lane's draws. Tell the assets lead now. ${text.slice(0, 600)}`);
    }
    if (!isSignOut(text)) throw new Error(`hoi4-imagegen ${cli.version} failed: ${text.slice(0, 2000)}`);
    if (claimMarker({ revoked_at: revokedAt(text), batch: batchId, sheet: sheetName })) {
      log(`SIGN-OUT: the ChatGPT sign-in was revoked${revokedAt(text) ? ` at ${revokedAt(text)}` : ''}. This lane is the first to meet it: tell the assets lead now (once), then let this command wait; the owner signs in himself.`);
      // The owner's rule: the sign-in page opens by itself, once per sign-out (signout.mjs startLogin).
      login({ exe: cli.exe, log });
    }
    else log(`sign-out already marked at ${readMarker()?.at ?? '?'} by another lane; waiting`);
    const w = wait({ status: status ?? (() => imageStatus(cli)), log });
    if (!w.ok) throw new Error(`hoi4-imagegen ${cli.version}: still signed out after ${Math.round(w.waitedMs / 60000)} minutes; stopped (report to the assets lead). ${text.slice(0, 600)}`);
    if (clearMarker()) log('signed in again: this lane resumes first and removed the sign-out marker');
    log(`signed in again after ${Math.round(w.waitedMs / 60000)} minutes; sending the same request (same idempotency key)`);
  }
  const j = JSON.parse(out), c = (j.generation?.candidates ?? j.candidates)?.[0];
  if (!c?.path) throw new Error(`hoi4-imagegen ${cli.version} returned no candidate: ${out.slice(0, 2000)}`);
  return { sheet: sheetName, version: cli.version, candidate: c.path, candidate_id: c.candidate_id, replayed: c.replayed ?? false };
}

// Several draws from one lane at once (owner answer 210: from hoi4-imagegen 0.4.7 ZIN runs 16 or more requests at once, and
// memory cannot hold a chat per request). Each job is a separate sheet with its own idempotency key, drawn and cut in its own
// child process (`drawcut`), so a lane fills up to `perLane` slots. Switched off (perLane 1) until the lead says 0.4.7 is
// installed: the switch is docs/plans/assets_bulk/draw_parallel.json, and a CLI older than 0.4.7 always runs one at a time.
export const PARALLEL_FILE = path.join(ROOT, 'docs/plans/assets_bulk/draw_parallel.json');
// Below `lowMemory.belowGB` of free memory a lane runs at most `lowMemory.perLane` at once (27 November 2026: an image call failed
// to allocate with 2 GB free, and a failed call can cost a paid request). Read when a drawmany starts.
export function perLane(cliVersion = imagegenCli().version, freeBytes = os.freemem()) {
  const conf = existsSync(PARALLEL_FILE) ? json(PARALLEL_FILE) : { perLane: 1 };
  const [a, b, c] = String(cliVersion).split('.').map(Number);
  const new_enough = a > 0 || b > 4 || (b === 4 && c >= 7);
  let n = new_enough ? Math.max(1, Math.min(conf.perLane ?? 1, conf.max ?? 3)) : 1;
  const low = conf.lowMemory;
  if (low && freeBytes < low.belowGB * 1024 ** 3) n = Math.min(n, low.perLane);
  return n;
}
// Parses jobs given as <batch>:<sheet>:<version>.
export function parseJobs(args) {
  return args.map(a => {
    const m = a.match(/^(b\d+):([\w-]+):(\d+)$/);
    if (!m) throw new Error(`a job is <batch>:<sheet>:<version>, not "${a}"`);
    return { batch: m[1], sheet: m[2], version: Number(m[3]) };
  });
}
// Runs the jobs at most `limit` at a time; `run(job)` returns a promise of its result. Results come back in job order.
export async function runPool(jobs, limit, run) {
  const out = new Array(jobs.length);
  let next = 0;
  const worker = async () => { while (next < jobs.length) { const i = next++; out[i] = await run(jobs[i]).catch(e => ({ ...jobs[i], error: String(e.message ?? e).slice(0, 2000) })); } };
  await Promise.all(Array.from({ length: Math.max(1, Math.min(limit, jobs.length)) }, worker));
  return out;
}

// The command dispatch runs only when batch.mjs is the script itself: modules that import it (install_icons, the lanes' hold guards)
// would otherwise run it with their own arguments and print its usage line.
const isMain = !!process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
const [cmd, id, ...rest] = isMain ? process.argv.slice(2) : [];
if (cmd === 'draw') {
  const v = Number((rest.find(a => a.startsWith('--v=')) ?? '--v=1').slice(4));
  console.log(JSON.stringify(draw(id, rest[0], v)));
} else if (cmd === 'drawcut') {
  // One sheet drawn and cut; prints the cut's result with the candidate (the unit `drawmany` runs in a child process).
  const v = Number((rest.find(a => a.startsWith('--v=')) ?? '--v=1').slice(4));
  const d = draw(id, rest[0], v);
  const r = await cut(id, rest[0], d.candidate);
  console.log(JSON.stringify({ batch: id, sheet: rest[0], version: v, candidate: d.candidate, gate: r.gate, fails: r.fails }));
} else if (cmd === 'drawmany') {
  // batch.mjs drawmany <batch>:<sheet>:<version> ... : each job drawn and cut in its own child, up to perLane() at once.
  const { spawn } = await import('node:child_process');
  const jobs = parseJobs([id, ...rest].filter(Boolean)), limit = perLane();
  console.error(`drawing ${jobs.length} sheet(s), ${limit} at a time`);
  const results = await runPool(jobs, limit, job => new Promise((resolve, reject) => {
    const p = spawn(process.execPath, [fileURLToPath(import.meta.url), 'drawcut', job.batch, job.sheet, `--v=${job.version}`], { cwd: ROOT });
    let o = '', e = '';
    p.stdout.on('data', d => { o += d; });
    p.stderr.on('data', d => { e += d; process.stderr.write(`[${job.batch} ${job.sheet}] ${d}`); });
    p.on('close', code => { try { resolve(JSON.parse(o.trim().split('\n').pop())); } catch { reject(new Error(`exit ${code}: ${(e || o).slice(-1500)}`)); } });
  }));
  for (const r of results) console.log(JSON.stringify(r));
  if (results.some(r => r.error || r.gate !== 'pass')) process.exitCode = 2;
} else if (cmd === 'info') {
  const { b, own } = load(id), subj = subjectsFor(b, own), info = itemInfo(b);
  for (const s of sheetsOf(b)) {
    console.log(`## ${s.sheet}`);
    for (const k of s.keys) { const i = info.get(k) ?? {}; console.log(`${subj.has(k) ? 'HAS ' : 'NEED'} ${k} | ${i.name ?? '?'} | ${i.realm ?? ''} ${i.people ?? ''} | ${(i.text ?? '').slice(0, 220)}`); }
  }
} else if (cmd === 'lint') {
  // lint <batch> [sheet]: a redraw lints only its own sheet, so a held subject on a sheet already drawn does not block it.
  const p = lint(id, rest.find(a => !a.startsWith('--')) ?? null);
  console.log(p.length ? p.join('\n') : 'lint pass');
  if (p.length) process.exitCode = 2;
} else if (cmd === 'request') {
  const v = Number((rest.find(a => a.startsWith('--v=')) ?? '--v=1').slice(4));
  console.log(JSON.stringify(request(id, rest[0], v)));
} else if (cmd === 'cut') {
  const r = await cut(id, rest[0], rest[1]);
  console.log(JSON.stringify(r));
  if (r.gate !== 'pass') process.exitCode = 2;
} else if (cmd) {
  console.log('usage: batch.mjs info|lint <batch> | request|draw <batch> <sheet> [--v=N] | cut <batch> <sheet> <raw.png>');
}

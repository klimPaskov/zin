// The realms the roster still lacks (map rebuild M11, owner K94 and K96 of 5 and 8 November 2026), as roster rows in
// tools/content/data/world/roster.json `additions` (not yet `realms`: the builder makes a full country package for every
// realm, and these have no flag, culture, faith, history or tree yet), and the plan of their remaining content in
// docs/plans/owner_review_20261105/roster_additions.md.
//
//   1. K94's creature realms, read from docs/plans/owner_review_20261105/creature_realms.md ("New realms by region"):
//      name, kind, place, states, behaviour, overlord. Each is seated at the drawn label its place names
//      (tools/politics/data/drawn_regions.json and the drawn labels), else left for M11 to seat by its place.
//   2. The named drawn regions (K96) of a land kind and at least MIN_REGION_PX with no realm of that name: a realm whose
//      roster text names the region keeps it; a K94 realm whose place names it is seated there; DECISIONS settles the rest
//      (the vault's own reading, a new realm, a wild land, the Dead Lands, a reading the owner must give).
//   3. Tags: derived from the name (lib/tags.mjs), refusing vanilla tags, script words, ZIN's own and every tag of the
//      sibling local mods and installed Workshop mods; names pass the names generator's banned-word filter.
//   4. A row that has moved to `realms` (it still carries its drawn seat, drawnSeat) keeps its tag and is not rewritten:
//      the re-run writes only the rows still in `additions`, and the plan shows every row where it now is.
//
//   node tools/migrations/roster_additions.mjs           dry run: prints the counts
//   node tools/migrations/roster_additions.mjs --apply   writes roster.json `additions` (keeping wave W1's fields, carryW1; moved rows stay in `realms`) and the plan
//   node tools/migrations/roster_additions.mjs --plan    rewrites only the plan from the rows in roster.json
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { deriveTag, refused, TAG_LIMIT } from '../content/lib/tags.mjs';
import { buildContext, loadNamingData } from '../content/lib/language_generator.mjs';
import { drawnLabelPoints } from '../content/geography/drawing_surface.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const ZIN = path.resolve(here, '../..');
const ROSTER = path.join(ZIN, 'tools/content/data/world/roster.json');
const PLAN = path.join(ZIN, 'docs/plans/owner_review_20261105/roster_additions.md');
const CREATURES = path.join(ZIN, 'docs/plans/owner_review_20261105/creature_realms.md');
const REGIONS = path.join(ZIN, 'tools/politics/data/drawn_regions.json');
const MOD_ROOT = path.resolve(ZIN, '..');
const WORKSHOP = 'C:/Program Files (x86)/Steam/steamapps/workshop/content/394360';
export const MIN_REGION_PX = 1500;
/** Pixels of drawn land per state on the written map (5,3 million land pixels over 2,414 states). */
export const PX_PER_STATE = 2200;
const LAND_KINDS = new Set(['region', 'land_region', 'forest', 'desert', 'hills', 'uplands', 'swamp', 'grassland', 'island', 'islands', 'island_group']);

const HEADINGS = { 'Middle Lands': 'middle_lands', 'North Lands': 'north_lands', 'Cold Lands': 'cold_lands', 'West Lands': 'west_lands', 'Dark Lands': 'dark_lands', 'Ember Lands': 'ember_lands', 'Magical Lands': 'magical_lands', 'East Lands': 'east_lands', 'South Lands': 'south_lands', 'Lands of the Sun': 'lands_of_the_sun', 'Islands of the South': 'islands_of_the_south', "Pupor Isles, Triton's Islands": 'tritons_islands' };
/** K94 kind words (the plan's Aoaz names and plain names) to the roster people id. */
const KINDS = [
  ['dwarf goblins', 'dwarf_goblins'], ['dwarves', 'dwarves'], ['gnomes', 'gnomes'], ['trolls', 'trolls'], ['yeti', 'yeti'], ['goblins', 'goblins'],
  ['orcs with hired ogres', 'orcs'], ['orcs', 'orcs'], ['arcanists', 'arcanists'], ["Roka's people", 'rokas_people'], ['devil', 'devils'],
  ['demon march', 'demons'], ['Gektor', 'gektor'], ['Kaar (sand)', 'kaar'], ['Kaar (clay)', 'kaar'], ['Kaar (iron)', 'kaar'], ['Kaar', 'kaar'],
  ...['Kuthar', 'Nyelith', 'Taxum', 'Chalgwyn', 'Koldrok', 'Tiruun', 'Groonar', 'Gwyrrith', 'Streimai', 'Ulazek', 'Meqqar', 'Venkir', 'Iselwen', 'Nuurlen', 'Baazir', 'Nurioth', 'Suunaq', 'Zhavesh', 'Hoolshiin', 'Selaar', 'Ushkaal', 'Rundhrem', 'Lumwen', 'Tzurkan', 'Esiroth', 'Dunorar', 'Chorwyn', 'Ulvkarn', 'Rudthel', 'Tzorrin', 'Shemaar'].map(k => [k, k.toLowerCase()]),
];
/**
 * Named drawn regions that neither a roster realm's text nor a K94 place covers (8 November 2026), each with the reading
 * of the vault or the lead's brief: `realm` a new realm under the drawn name (people and overlord from the realm that holds
 * the land now unless given), `keep` the named realm keeps it, `holder` the realm holding it keeps it as state names,
 * `wild` unowned land, `dead` the Dead Lands (K89: no realm), `reading` the owner must read the label first.
 */
export const DECISIONS = {
  Tinton: { realm: 'Tinton', basis: 'Unplaced drawn label of the Cold Lands (cold_lands.md 2 names it only as the coast below the Icy Mountains).' },
  'Ronbo Grasslands': { realm: 'Ronbo', basis: 'The drawn Ronbo Grasslands below the Herlitz (west_lands.md 2), no realm.' },
  "Hornan's Kos": { realm: "Hornan's Kos", basis: 'Drawn label with no place yet (middle_lands.md 2.8).' },
  Arcedor: { realm: 'Arcedor', basis: "Drawn label with no place yet (middle_lands.md 2.8); in Aenor's sphere of chartered dominions (lead, 8 November)." },
  Leimon: { realm: 'Leimon', basis: "Drawn label with no place yet (middle_lands.md 2.8); in Aenor's sphere of chartered dominions (lead)." },
  Infous: { realm: 'Infous', basis: 'Drawn label with no place yet (middle_lands.md 2.8).' },
  Eronola: { realm: 'Eronola', basis: "Drawn label with no place yet (middle_lands.md 2.8); in Aenor's sphere of chartered dominions (lead)." },
  Daldar: { realm: 'Daldar', basis: 'Drawn region inside Aenor (middle_lands.md open question 7: related to Dardan?).' },
  Perlona: { realm: 'Perlona', basis: "The lead's reading of 8 November (uncertain), the grey-green land between the Dragon Mountain and Noleksun." },
  Esiurth: { realm: 'Esiurth', basis: 'Unused drawn label of the East Lands (east_lands.md open question 4).' },
  Shindor: { realm: 'Shindor', basis: 'Unused drawn label of the East Lands (east_lands.md open question 4).' },
  Hardfich: { realm: 'Hardfich', basis: 'Unused drawn label of the East Lands (east_lands.md open question 4).' },
  Tumo: { realm: 'Tumo', basis: 'Unused drawn label of the East Lands (east_lands.md open question 4).' },
  Luthuus: { realm: 'Luthuus', basis: 'Unused drawn label of the East Lands (east_lands.md open question 4).' },
  Finingrenros: { realm: 'Finingrenros', basis: 'Unused drawn label of the East Lands (east_lands.md open question 4).' },
  'Lands of Liotus': { realm: 'Liotus', basis: 'Unused drawn label of the East Lands (east_lands.md open question 4).' },
  'Modhi Rodirik': { realm: 'Modhi Rodirik', basis: 'Unplaced drawn label of the Magical Lands (magical_lands.md open question 7).' },
  Klinti: { keep: 'KIL', basis: 'Kilinti and the Kilinti Forests are one country (middle_lands.md 2; the roster realm Kilinti, a chartered dominion of Aenor).' },
  'Klinti Forests': { keep: 'KIL', basis: 'Part of Kilinti (middle_lands.md 2).' },
  Novez: { keep: 'SFT', basis: 'The roster merged the old Novez row into Safeton, a chartered dominion of Aenor (formerLabels).' },
  'Goldoroth Dead Lands': { keep: 'GOL', basis: 'Goldoroth\'s own drawn land.' },
  'Dough Forest': { holder: true, basis: 'A forest inside a realm stays its provinces and state names (lead rule 2).' },
  'Forest of Nothingness': { holder: true, basis: 'A forest inside a realm (lead rule 2).' },
  'Dewon Wood': { holder: true, basis: 'A forest inside a realm (lead rule 2).' },
  'Vodohool Forests': { holder: true, basis: 'A forest inside a realm (lead rule 2).' },
  'Unforgivable Lands': { holder: true, basis: 'A name of belief and dread over the land of the realm holding it (east_lands.md 13).' },
  'Lands of Burning Men': { holder: true, basis: 'A reference name (east_lands.md 13).' },
  "The Devil's Place": { holder: true, basis: 'A reference name (east_lands.md 13).' },
  'Upland of Lava': { holder: true, basis: 'A reference name (east_lands.md 13).' },
  'The Burning Lands of Ocellios': { holder: true, basis: 'A reference name (east_lands.md 13).' },
  'Sunhot Desert': { holder: true, basis: 'The Sun Desert dune sea (south_lands.md; renamed by the owner on 19 October); its margins go to the Suunaq of K94.' },
  'Avalon / The Red Lands': { holder: true, basis: 'The vent field of the Red Lands (`volcano_avalon`, east_lands.md), a feature of its holder.' },
  Sacomananos: { wild: true, basis: "The krors' Lustras Hills, unowned (K94 hosted beings; magical_lands.md 9)." },
  Nimlol: { dead: true, basis: 'Dead Lands: no realm (K89, K94).' },
  Tsh: { reading: true, basis: 'Three letters, likely a partial reading; the owner reads it first.' },
};
const READING = /\.\.\.|…/u;
/** Drawn labels that are common words: "east end of the Mirolon Mountains" is not the drawn The End of the Magical Lands, nor "Loron Mountains" the Dead Lands sheet's bare Mountains. */
const NOT_SEATS = new Set(['The End', 'Mountains']);
/** Drawn names the owner renamed (19 October 2026): a K94 place written with the new name seats on the drawn label. */
export const ALIASES = Object.freeze({ 'Sunhot Grasslands': 'Sun Grasslands', 'Sunhot Desert': 'Sun Desert' });

const norm = s => (s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/gu, '').toLowerCase().replace(/^the\s+/u, '').replace(/[^a-z' ]/gu, '').trim();
const keyOf = name => norm(name).replace(/'/gu, '').replace(/\s+/gu, '_');
/**
 * A realm seated on the owner's drawing (K94, K96; map rebuild M11) rather than on a model site: its capital is the drawn
 * seat (`point`, `drawnRegion`, `basis`; `point` and `drawnRegion` may be null) with no `siteId`. The mark travels with the
 * row, so the map seats it the same whether it sits in roster.json `additions` or has moved to `realms`.
 */
export const drawnSeat = row => row?.capital != null && 'drawnRegion' in row.capital && !row.capital.siteId;
/** The drawing-seated rows of the roster from both sections, in key order, so a move between sections changes nothing. */
export const drawnSeatRows = roster => [...roster.realms, ...(roster.additions ?? [])].filter(drawnSeat).sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
/** The roster realms seated on model sites (every realm row without a drawn seat). */
export const siteRealms = roster => roster.realms.filter(r => !drawnSeat(r));

const realmText = r => norm([r.name, r.subRegion, r.extent, r.storyRole, r.governmentNote, r.capital?.name, r.capital?.why, ...(r.formerLabels ?? [])].join(' | '));

/**
 * The realm a named drawn region belongs to (K96, map rebuild M11): the roster realm of its name, the addition seated on
 * it or made from it, else DECISIONS or the roster realm whose text names it. `g` is a row of drawn_regions.json.
 * Returns { tags, outcome }: tags empty when the region has no realm (a reading, a wild land, the Dead Lands, undecided).
 */
export function regionRealms(g, realms, additions = []) {
  const tags = new Set();
  if (g.realmByName) tags.add(g.realmByName);
  for (const a of additions) if (a.capital?.drawnRegion === g.name || a.source?.drawnRegion === g.name) tags.add(a.tag);
  if (tags.size) return { tags: [...tags], outcome: g.realmByName ? 'named realm' : 'addition' };
  const d = DECISIONS[g.name];
  if (READING.test(g.name) || d?.reading) return { tags: [], outcome: 'reading' };
  if (d?.keep) return { tags: [d.keep], outcome: 'realm keeps it' };
  if (d?.holder) return { tags: g.holder ? [g.holder] : [], outcome: 'holder keeps it' };
  if (d?.wild) return { tags: [], outcome: 'wild land' };
  if (d?.dead) return { tags: [], outcome: 'no realm' };
  const textOwner = realms.find(r => realmText(r).includes(norm(g.name)));
  if (textOwner) return { tags: [textOwner.tag], outcome: 'realm keeps it' };
  return { tags: [], outcome: 'undecided' };
}

/** K94's entries: [{ name, dagger, kind, people, place, states, behaviour, overlordTag, region }]. */
export function parseCreatureRealms(text = readFileSync(CREATURES, 'utf8')) {
  const block = text.slice(text.indexOf('## New realms by region'), text.indexOf('**Dead Lands:**'));
  const out = [];
  for (const m of block.matchAll(/^\*\*(.+?) \(\d+ to \d+\):\*\* (.+)$/gmu)) {
    const region = HEADINGS[m[1]];
    if (!region) throw new Error(`creature_realms.md: unknown region heading ${m[1]}`);
    const parts = []; let depth = 0, cur = '';
    for (const ch of m[2].replace(/\.$/u, '')) { if (ch === '(') depth++; if (ch === ')') depth--; if (ch === ';' && depth === 0) { parts.push(cur.trim()); cur = ''; } else cur += ch; }
    if (cur.trim()) parts.push(cur.trim());
    for (const entry of parts) {
      const fields = []; let d = 0, f = '';
      for (const ch of entry) { if (ch === '(') d++; if (ch === ')') d--; if (ch === ',' && d === 0) { fields.push(f.trim()); f = ''; } else f += ch; }
      fields.push(f.trim());
      const head = fields[0], kind = KINDS.find(([k]) => head.endsWith(` ${k}`));
      if (!kind) throw new Error(`creature_realms.md: no kind in "${head}"`);
      const nameRaw = head.slice(0, head.length - kind[0].length - 1).trim(), dagger = nameRaw.includes('†');
      const name = nameRaw.replace('†', '').replace(/^the /u, 'The ').trim();
      const si = fields.findIndex((x, i) => i > 0 && /^\d+$/u.test(x));
      const place = fields.slice(1, si < 0 ? fields.length : si).join(', ') || null;
      const states = si < 0 ? 1 : +fields[si];
      const behaviour = si < 0 ? null : fields.slice(si + 1).join(', ') || null;
      const overlordTag = /\bV ([A-Z]{3})\b/u.exec(behaviour ?? '')?.[1] ?? (/sworn to Goldoroth/u.test(place ?? '') ? 'GOL' : null);
      out.push({ name, dagger, kind: kind[0], people: kind[1], place, states, behaviour, overlordTag, region });
    }
  }
  return out;
}

/** Every country tag of the sibling local mods and the installed Workshop mods: Map(tag -> [mod]). */
export function otherModTags() {
  const roots = [...readdirSync(MOD_ROOT, { withFileTypes: true }).filter(d => d.isDirectory() && d.name !== 'zin').map(d => path.join(MOD_ROOT, d.name)),
    ...(existsSync(WORKSHOP) ? readdirSync(WORKSHOP).map(d => path.join(WORKSHOP, d)) : [])];
  const tags = new Map();
  for (const r of roots) {
    const dir = path.join(r, 'common/country_tags'); if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir)) for (const m of readFileSync(path.join(dir, f), 'latin1').matchAll(/^\s*([A-Z0-9]{3})\s*=/gmu)) (tags.get(m[1]) ?? tags.set(m[1], []).get(m[1])).push(path.basename(r));
  }
  return tags;
}

export function rosterAdditions({ roster = JSON.parse(readFileSync(ROSTER, 'utf8')), regions = JSON.parse(readFileSync(REGIONS, 'utf8')).regions, creatures = parseCreatureRealms(), others = otherModTags(), labels = drawnLabelPoints() } = {}) {
  // the site realms decide the regions; rows that have moved to `realms` keep their tags and are rebuilt but not rewritten
  const realms = siteRealms(roster), byTag = new Map(roster.realms.map(r => [r.tag, r]));
  const moved = new Map(roster.realms.filter(drawnSeat).map(r => [r.key, r]));
  const ctx = buildContext(loadNamingData());
  const named = regions.filter(r => r.name && LAND_KINDS.has(r.kind));
  // a partly read label ("... Forest") or a common word ("The End") names no place a K94 realm's text means
  const seats = r => !READING.test(r.name) && !NOT_SEATS.has(r.name);
  const labelIndex = named.filter(r => r.areaPx > 0 && seats(r)).sort((a, b) => b.name.length - a.name.length);
  // a K94 realm: the drawn region of its own name, else the longest drawn region name (or its rename) its place contains
  const names = r => [r.name, ALIASES[r.name]].filter(Boolean).map(norm);
  // a name inside a place as whole words (Dum is not in Dumgil; normalised names hold only letters, spaces and apostrophes)
  const within = (place, n) => n.length > 2 && ` ${norm(place).replace(/[^a-z' ]/gu, ' ')} `.includes(` ${n} `);
  const seatOf = (name, place) => labelIndex.find(r => norm(r.name) === norm(name)) ?? labelIndex.find(r => place && names(r).some(n => within(place, n))) ?? null;
  // failing a region: any drawn label (a range, an isle, a hill) the place names, as a point for M11 to seat from
  const anyLabels = [...labels].filter(l => l.at && seats(l)).sort((a, b) => b.name.length - a.name.length);
  const pointOf = place => anyLabels.find(l => place && norm(l.name).length > 3 && within(place, norm(l.name))) ?? null;
  // a moved row's tag is taken from the start; no other row's choice changes, since none chose it before the move
  const taken = new Set(roster.realms.map(r => r.tag));
  const tagFor = name => {
    const m = moved.get(keyOf(name));
    if (m) return { tag: m.tag, clash: m.tagAlsoIn ?? null };
    const strict = new Set([...taken, ...others.keys()]);
    let tag = deriveTag(name, strict), clash = null;
    if (!tag) { tag = deriveTag(name, taken); clash = others.get(tag) ?? null; }
    if (!tag) throw new Error(`roster_additions: no free tag for ${name}`);
    taken.add(tag);
    return { tag, clash };
  };
  const banned = name => ctx.banned.check(name);
  // a new subject takes the subject type its overlord's own subjects have (Aenor's are chartered dominions)
  const subjectTypeOf = o => (o ? realms.find(r => r.overlord === o.key)?.subjectType ?? 'vassal' : null);
  const rows = [], problems = [];
  // 1. K94
  for (const c of creatures) {
    const seat = seatOf(c.name, c.place);
    const { tag, clash } = tagFor(c.name);
    const bans = banned(c.name); if (bans.length) problems.push({ name: c.name, banned: bans });
    rows.push({
      key: keyOf(c.name), tag, name: c.name, people: c.people, kind: c.kind, region: c.region, subRegion: c.place,
      capital: seat ? { point: seat.centroid ?? seat.label, drawnRegion: seat.name, basis: `The drawn ${seat.name} its place names.` }
        : (lbl => (lbl ? { point: lbl.at.map(Math.round), drawnRegion: null, basis: `The drawn label ${lbl.name} (${lbl.kind}) its place names; M11 seats it in the land beside it.` } : { point: null, drawnRegion: null, basis: 'No drawn name in its place; M11 seats it by its place text.' }))(pointOf(c.place)),
      weight: { targetStates: c.states }, overlord: c.overlordTag ? byTag.get(c.overlordTag)?.key ?? null : null, subjectType: c.overlordTag ? subjectTypeOf(byTag.get(c.overlordTag)) : null,
      behaviour: c.behaviour, source: { decision: c.dagger ? 'K86/K87 (in K94)' : 'K94', plan: 'docs/plans/owner_review_20261105/creature_realms.md' }, ...(clash ? { tagAlsoIn: clash } : {}),
    });
  }
  // 2. the drawn regions
  const k94Seats = new Set(rows.map(r => r.capital.drawnRegion).filter(Boolean));
  const decisions = [];
  for (const g of named.filter(r => !r.realmByName && r.areaPx >= MIN_REGION_PX)) {
    const d = DECISIONS[g.name], textOwner = realms.find(r => realmText(r).includes(norm(g.name)));
    let decision, realm = null;
    if (READING.test(g.name) || d?.reading) decision = { outcome: 'reading', basis: 'The label is only partly read; the owner reads it first.' };
    else if (d?.realm) {
      const holder = byTag.get(g.holder), overlord = holder?.overlord ? byTag.get(holder.overlord) ?? realms.find(r => r.key === holder.overlord) : holder && realms.some(r => r.overlord === holder.key) ? holder : null;
      const { tag, clash } = tagFor(d.realm);
      const bans = banned(d.realm); if (bans.length) problems.push({ name: d.realm, banned: bans });
      realm = {
        key: keyOf(d.realm), tag, name: d.realm, people: holder?.people ?? 'men', kind: null, region: holder?.region ?? null, subRegion: g.name,
        capital: { point: g.centroid, drawnRegion: g.name, basis: 'The drawn region\'s centre.' },
        weight: { targetStates: Math.max(1, Math.round(g.areaPx / PX_PER_STATE)) }, overlord: overlord?.key ?? null, subjectType: subjectTypeOf(overlord),
        behaviour: null, source: { decision: 'K96', drawnRegion: g.name, basis: d.basis, peopleFrom: holder ? `${holder.name} (${holder.tag}), which holds the land now` : 'none' }, ...(clash ? { tagAlsoIn: clash } : {}),
      };
      rows.push(realm);
      decision = { outcome: 'new realm', realm: tag, basis: d.basis };
    } else if (d?.keep) decision = { outcome: 'realm keeps it', realm: d.keep, basis: d.basis };
    else if (d?.holder) decision = { outcome: 'holder keeps it', realm: g.holder, basis: d.basis };
    else if (d?.wild) decision = { outcome: 'wild land', basis: d.basis };
    else if (d?.dead) decision = { outcome: 'no realm', basis: d.basis };
    else if (textOwner) decision = { outcome: 'realm keeps it', realm: textOwner.tag, basis: `${textOwner.name}'s roster text names it.` };
    else if (k94Seats.has(g.name)) decision = { outcome: 'K94 realm', realm: rows.find(r => r.capital.drawnRegion === g.name).tag, basis: 'A K94 realm\'s place names it.' };
    else decision = { outcome: 'undecided', basis: 'No reading in the vault, the roster or DECISIONS.' };
    decisions.push({ region: g.name, kind: g.kind, sheet: g.sheet, areaPx: g.areaPx, holder: g.holder, ...decision });
  }
  const total = realms.length + rows.length, dynamic = typeof roster.dynamicTags === 'number' ? roster.dynamicTags : roster.totals.tags.dynamic;
  return { rows, decisions, problems, total, tagTotal: total + dynamic, tagLimit: TAG_LIMIT, moved: new Set(moved.keys()) };
}

/**
 * The fields wave W1 writes on an addition row (tools/migrations/additions_peoples.mjs): its people, culture, tongue, faith and
 * calendar, and its roots and sign (K67). A re-run of this script rebuilds the rows from the plans and keeps these fields of the
 * row with the same key, so the map lane and the peoples lane never undo each other.
 */
export const W1_FIELDS = ['people', 'kind', 'culture', 'cultureSecondary', 'language', 'faith', 'calendar', 'roots', 'sign', 'heraldry'];
export function carryW1(rows, previous = []) {
  const prev = new Map(previous.map(a => [a.key, a]));
  return rows.map(r => {
    const p = prev.get(r.key);
    if (!p?.culture) return r;
    const out = { ...r };
    for (const f of W1_FIELDS) if (p[f] !== undefined) out[f] = p[f];
    if (p.source?.peopleDecision) out.source = { ...out.source, peopleDecision: p.source.peopleDecision };
    // keep the row's own key order: the W1 fields sit after `kind`, the lore at the end
    const { roots, sign, ...head } = out, order = Object.keys(head), at = order.indexOf('kind') + 1;
    const lead = order.slice(0, at), w1 = W1_FIELDS.filter(f => f in head && !lead.includes(f) && !['roots', 'sign'].includes(f)), rest = order.slice(at).filter(f => !w1.includes(f));
    return Object.fromEntries([...lead, ...w1, ...rest].map(f => [f, head[f]]).concat(roots ? [['roots', roots]] : [], sign ? [['sign', sign]] : []));
  });
}
const loreState = r => (r.roots && r.sign ? r.roots.canon : 'to write');

/** The rows as they now are in roster.json, in the order the script builds them: from `realms` once moved, else `additions`. */
const currentRows = (out, roster) => {
  const now = new Map([...roster.realms.filter(drawnSeat), ...(roster.additions ?? [])].map(r => [r.key, r]));
  return out.rows.map(r => now.get(r.key) ?? r);
};

function plan({ rows, decisions, total, tagTotal, tagLimit, moved = new Set() }) {
  const k94 = rows.filter(r => r.source.decision !== 'K96'), drawn = rows.filter(r => r.source.decision === 'K96');
  const pt = p => (p ? `${p[0]}, ${p[1]}` : 'to seat');
  const culture = r => (r.culture ? `${r.culture}${r.cultureSecondary ? ` + ${r.cultureSecondary}` : ''}, ${r.language ?? 'no tongue'}, ${r.faith?.id ?? ''}` : 'W1 to do');
  let md = `# Roster additions (map rebuild M11, K94 and K96)\n\nWritten by \`tools/migrations/roster_additions.mjs\`. The rows are in \`tools/content/data/world/roster.json\` under \`additions\`, not \`realms\`: the builder makes a full country package for every realm, and these have no flag, culture, faith, history or focus tree yet. Each moves to \`realms\` once its content exists, and M11 places it on the map then. Tags avoid vanilla tags and script words, ZIN's own, and every tag of the sibling local mods and installed Workshop mods; names pass the names generator's banned-word filter. Seats are world pixels on the 5,120 x 2,560 frame.\n\nCounts: ${k94.length} realms of K94 and ${drawn.length} of the drawn regions (K96), ${rows.length} in all${moved.size ? `, ${moved.size} of them moved to \`realms\`` : ''}; the roster grows from ${total - rows.length} to ${total} realms, ${tagTotal} tags with the dynamic ones (the engine's limit is ${tagLimit}).\n`;
  md += `\n## K94 realms\n\n| Tag | Name | Kind | Region | Place | Seat | States | Behaviour | Overlord | Culture, tongue, faith (W1) | Roots and sign |\n| --- | --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- |\n`;
  for (const r of k94) md += `| ${r.tag} | ${r.name} | ${r.kind} | ${r.region} | ${(r.subRegion ?? '').replace(/\|/gu, '/')} | ${r.capital.drawnRegion ? `${r.capital.drawnRegion} (${pt(r.capital.point)})` : 'to seat in M11'} | ${r.weight.targetStates} | ${r.behaviour ?? ''} | ${r.overlord ?? ''} | ${culture(r)} | ${loreState(r)} |\n`;
  md += `\n## Realms of the drawn regions (K96)\n\n| Tag | Name | Drawn region | People (holder now) | Culture, tongue, faith (W1) | Roots and sign | Region | Overlord | States | Basis |\n| --- | --- | --- | --- | --- | --- | --- | --- | ---: | --- |\n`;
  for (const r of drawn) md += `| ${r.tag} | ${r.name} | ${r.subRegion} | ${r.people} (${r.source.peopleFrom}) | ${culture(r)} | ${loreState(r)} | ${r.region ?? ''} | ${r.overlord ?? ''} | ${r.weight.targetStates} | ${r.source.basis} |\n`;
  md += `\n## Every named drawn region of ${MIN_REGION_PX} px or more with no realm of its name\n\n| Region | Kind | Sheet | Area px | Holder now | Outcome | Realm | Basis |\n| --- | --- | --- | ---: | --- | --- | --- | --- |\n`;
  for (const d of decisions) md += `| ${d.region} | ${d.kind} | ${d.sheet} | ${d.areaPx} | ${d.holder ?? ''} | ${d.outcome} | ${d.realm ?? ''} | ${d.basis} |\n`;
  md += `\n## Content each new realm still needs (follow-ups)\n\nEvery row above needs all of these before it moves to \`realms\`; the lead schedules them.\n\n1. People and culture: a game people for each new people id (\`GAME_PEOPLE\` in \`tools/content/lib/roster.mjs\`), a culture, a language for its names, a faith and a calendar.\n2. Flag: heraldry and the three generated flags (\`hoi4_imagegen\`, family flag).\n3. Ruler and characters: a leader, a portrait pool for its people, names.\n4. History: the country file, colours (the map-colour rule), the start setup, the order of battle by its kind and behaviour.\n5. Focus tree: the K94 kind's shared tree (creature_realms.md, Kinds) or the region's tree for a realm of men or elves.\n6. AI: the behaviour code (H, R, T, V, X) as an AI strategy plan; the overlord's subject rules for a dominion.\n7. Localisation: name, adjective, the people and kind names, the state and province names of its drawn region.\n8. Map (M11): its drawn region as its land; a K94 realm marked \"to seat\" is placed by its place text.\n`;
  return md;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const out = rosterAdditions();
  const counts = { k94: out.rows.filter(r => r.source.decision !== 'K96').length, drawn: out.rows.filter(r => r.source.decision === 'K96').length, seated: out.rows.filter(r => r.capital.point).length, toSeat: out.rows.filter(r => !r.capital.point).length, tagAlsoInOtherMods: out.rows.filter(r => r.tagAlsoIn).length, decisions: Object.fromEntries(Object.entries(out.decisions.reduce((a, d) => ((a[d.outcome] = (a[d.outcome] ?? 0) + 1), a), {}))), banned: out.problems, total: out.total, tagTotal: out.tagTotal, moved: out.moved.size };
  console.log(JSON.stringify(counts));
  if (process.argv.includes('--apply')) {
    const text = readFileSync(ROSTER, 'utf8'), roster = JSON.parse(text);
    // rows that have moved to `realms` are left where they are
    roster.additions = carryW1(out.rows.filter(r => !out.moved.has(r.key)), roster.additions);
    roster.additionsNote = 'Realms decided (K94, K96) but not yet built: tools/migrations/roster_additions.mjs; their content plan is docs/plans/owner_review_20261105/roster_additions.md. A row moves to realms once its flag, culture, faith, history and tree exist.';
    const indent = /\n( +)"/u.exec(text)?.[1]?.length ?? 1;
    writeFileSync(ROSTER, `${JSON.stringify(roster, null, indent)}\n`);
    writeFileSync(PLAN, plan({ ...out, rows: currentRows(out, roster) }));
  } else if (process.argv.includes('--plan')) {
    // the plan alone, from the rows as they are in roster.json (seats and W1 fields), with the decisions recomputed
    writeFileSync(PLAN, plan({ ...out, rows: currentRows(out, JSON.parse(readFileSync(ROSTER, 'utf8'))) }));
  }
}

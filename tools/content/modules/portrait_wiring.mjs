// Portrait wiring over every staged character (sprites content lane, the assets lead's portrait audit of 27 November 2026).
// buildCharacters (modules/characters.mjs) gives its own characters the sprite of the portrait plan (assignPortraits), but the mechanic writers
// (mech_dark, mech_afrit, the elves, Lerendor and Volgan courts) define characters of their own with hand-written sprite names, and the 210
// generated chiefs of the Council of Captains (lib/inst_war.mjs) were written without a portrait block. This step runs once every writer has
// staged its characters and makes every one of them resolve to a portrait of the plan:
//   1. a character the portrait plan lists wears the plan's sprite in every portrait category of its block (the writer's name is replaced);
//   2. a chief with no portrait block gets one from the pool of his realm's culture, people and sex (the same chooser as the pre-built
//      heirs: the least used member no other character of the realm wears, within the serving cap); a realm whose culture has no pool of
//      that sex, or whose pool has no free member, gives him the least used generic portrait of his people instead (the portrait of the
//      realm database he showed before), listed in the result;
//   3. the whole staged set is checked against the plan (modules/portraits.mjs portraitProblems): no portrait serves more characters than its
//      pool allows and no two characters of one realm share one.
// A character outside the plan that wears its writer's sprite keeps it (the generic portraits of the people and the held new realms).
import { mask, childBlocks, directScalar } from './own_sprites.mjs';
import { loadPortraitPools, assignPortraits, tablePortraits, portraitProblems, spriteName, VARIANTS } from './portraits.mjs';
import { poolChooser, portraitPeople, MILITARY_SLOTS } from './characters.mjs';
import { PEOPLES } from './peoples.mjs';
import { rng } from '../lib/core.mjs';

const text = b => (Buffer.isBuffer(b) ? b.toString('utf8') : String(b));
const ROLE_BLOCKS = ['field_marshal', 'corps_commander', 'navy_leader'];

// Every character of the staged character files: where its block and its portrait sprites sit, so they can be rewritten in place.
export function readCharacters(files) {
  const out = [], fileTexts = new Map();
  for (const [rel, bytes] of [...files].filter(([k]) => /^common\/characters\/[^/]+\.txt$/.test(k)).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))) {
    const src = text(bytes), m = mask(src);
    fileTexts.set(rel, { src, m });
    for (const top of childBlocks(m).filter(b => b.id === 'characters')) for (const c of childBlocks(m, top.open + 1, top.close)) {
      const kids = childBlocks(m, c.open + 1, c.close), portraits = kids.find(b => b.id === 'portraits');
      const larges = portraits ? childBlocks(m, portraits.open + 1, portraits.close).map(cat => ({ category: cat.id, at: directScalar(m, cat.open, cat.close, 'large', src) })).filter(l => l.at) : [];
      const advisor = kids.find(b => b.id === 'advisor'), name = directScalar(m, c.open, c.close, 'name', src);
      out.push({
        id: c.id, rel, hasPortraits: !!portraits, larges, nameAt: name,
        gender: directScalar(m, c.open, c.close, 'gender', src)?.value ?? 'male',
        slot: advisor ? directScalar(m, advisor.open, advisor.close, 'slot', src)?.value ?? null : null,
        commander: kids.some(b => ROLE_BLOCKS.includes(b.id)),
      });
    }
  }
  return { characters: out, fileTexts };
}

const portraitBlock = (role, sprite, nl) => ['\t\tportraits = {', `\t\t\t${role} = {`, `\t\t\t\tlarge = ${sprite}`, '\t\t\t}', '\t\t}'].join(nl);

// chiefs: [{ id, tag, culture, people }] (institutions.chiefPlan). served: the characters buildCharacters defined, [{ id, tag, sprite }].
export function planPortraitWiring(files, { plan = loadPortraitPools(), chiefs = [], served = [] } = {}) {
  const planned = assignPortraits(plan), tables = tablePortraits(plan);
  const { characters, fileTexts } = readCharacters(files);
  const byId = new Map(characters.map(c => [c.id, c]));
  const edits = new Map(), overridden = [], assigned = [];
  const edit = (rel, e) => (edits.get(rel) ?? edits.set(rel, []).get(rel)).push(e);
  const nlOf = rel => (fileTexts.get(rel).src.includes('\r\n') ? '\r\n' : '\n');
  const roleOf = c => (c.commander || (c.slot && MILITARY_SLOTS.has(c.slot)) ? 'army' : 'civilian');

  // 1. The plan's sprite for every character the plan lists.
  const tagOf = new Map(plan.pools.flatMap(p => p.characters.map(c => [c.id, c.tag])));
  for (const c of characters) {
    const want = planned.get(c.id);
    if (!want) continue;
    if (!c.hasPortraits) { if (!c.nameAt) throw new Error(`portrait wiring: ${c.id} has no name line to put its portrait after`); edit(c.rel, { at: c.nameAt.end, insert: `${nlOf(c.rel)}${portraitBlock(roleOf(c), want, nlOf(c.rel))}` }); overridden.push({ id: c.id, from: null, to: want }); continue; }
    for (const l of c.larges) if (l.at.value !== want) { edit(c.rel, { start: l.at.start, end: l.at.end, insert: want }); overridden.push({ id: c.id, from: l.at.value, to: want }); }
  }

  // 2. The chiefs without a portrait block.
  const seated = served.filter(s => !planned.has(s.id)).map(s => ({ tag: s.tag, sprite: s.sprite }));
  const choosePool = poolChooser(plan, planned, seated);
  const legacyUse = new Map();
  // The asset check counts a character once per portrait, however many roles show it, and leaves the bridge characters of the base game out.
  for (const c of characters.filter(x => !/\/zz_/.test(x.rel))) for (const sprite of new Set(c.larges.map(l => l.at.value))) legacyUse.set(sprite, (legacyUse.get(sprite) ?? 0) + 1);
  // A generic portrait: the variant of his people and sex that fewer characters wear (the asset check's balancing cap keeps the two variants even),
  // and, between equals, one no other chief of his realm wears.
  const realmGeneric = new Map();
  const legacy = (c, female, people, tag) => {
    const kit = portraitPeople(people);
    if (!PEOPLES[kit]) throw new Error(`portrait wiring: ${c.id} has the people ${people}, which has no generic portraits (${kit})`);
    const first = Math.floor(rng(`portrait:${c.id}`)() * VARIANTS), mine = realmGeneric.get(tag) ?? realmGeneric.set(tag, new Set()).get(tag);
    const options = Array.from({ length: VARIANTS }, (_, i) => spriteName(kit, female, 1 + ((first + i) % VARIANTS)));
    const rank = s => [legacyUse.get(s) ?? 0, mine.has(s) ? 1 : 0];
    const pick = options.reduce((best, s) => { const a = rank(s), b = rank(best); return a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]) ? s : best; }, options[0]);
    legacyUse.set(pick, (legacyUse.get(pick) ?? 0) + 1); mine.add(pick);
    return pick;
  };
  const chiefRows = [];
  for (const p of chiefs) {
    const c = byId.get(p.id);
    if (!c) throw new Error(`portrait wiring: chief ${p.id} is not in the staged character files`);
    if (c.hasPortraits) continue;
    if (!c.nameAt) throw new Error(`portrait wiring: chief ${p.id} has no name line to put his portrait after`);
    const female = c.gender === 'female';
    const pool = choosePool({ people: p.people, gender: female ? 'female' : 'male' }, p.tag, p.culture);
    const sprite = pool ?? legacy(c, female, p.people, p.tag);
    edit(c.rel, { at: c.nameAt.end, insert: `${nlOf(c.rel)}${portraitBlock(roleOf(c), sprite, nlOf(c.rel))}` });
    chiefRows.push({ id: p.id, tag: p.tag, culture: p.culture, people: p.people, sex: female ? 'female' : 'male', sprite, pool: !!pool });
    assigned.push({ id: p.id, tag: p.tag, sprite });
  }

  // 3. The check of the whole staged set against the plan.
  const final = new Map();
  for (const s of served) final.set(s.id, { id: s.id, tag: s.tag, sprite: s.sprite });
  for (const [id, sprite] of planned) { const tag = tagOf.get(id); if (tag) final.set(id, { id, tag, sprite }); }
  for (const a of assigned) final.set(a.id, a);
  const problems = portraitProblems(plan, [...final.values()].filter(s => tables.has(s.sprite)));
  return { edits, overridden, chiefs: chiefRows, problems, fileTexts, characters: characters.length, withoutPortrait: characters.filter(c => !c.hasPortraits && !planned.has(c.id) && !chiefRows.some(r => r.id === c.id)).map(c => c.id) };
}

// Rewrites the staged character files. Throws on a plan violation, like buildCharacters does.
export function applyPortraitWiring(staged, opts = {}) {
  const r = planPortraitWiring(staged.files, opts);
  if (r.problems.length) throw new Error(`Portrait wiring breaks the portrait plan (${r.problems.length}):\n  ${r.problems.slice(0, 40).join('\n  ')}`);
  for (const [rel, list] of r.edits) {
    let src = r.fileTexts.get(rel).src;
    for (const e of [...list].sort((a, b) => (b.start ?? b.at) - (a.start ?? a.at))) src = e.insert !== undefined && e.at !== undefined ? src.slice(0, e.at) + e.insert + src.slice(e.at) : src.slice(0, e.start) + e.insert + src.slice(e.end);
    staged.files.set(rel, Buffer.from(src, 'utf8'));
  }
  const fromPool = r.chiefs.filter(c => c.pool).length;
  return { overridden: r.overridden, chiefs: r.chiefs.length, chiefsFromPool: fromPool, chiefsGeneric: r.chiefs.length - fromPool, genericChiefs: r.chiefs.filter(c => !c.pool), withoutPortrait: r.withoutPortrait, characters: r.characters };
}

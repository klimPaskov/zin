// Portrait jobs for the court characters of the older peoples that the main pools could not serve (lead, 10 November 2026).
//   node tools/content/art/portrait-oldpeople-jobs.mjs    writes docs/plans/owner_review_20261105/portrait_jobs_old.json
// 22 new members of culture pools: three more for river_kings.men.male, one for spring_warrens.goblins.male, and the whole pools of three
// cultures whose courts have no pool yet (devil_bound men, gektor_household men, sun_rim_march demons: one picture per character of the
// court, in the order portrait-oldpeople-wire.mjs lists them). Each brief is the pool brief of portrait-redraw-jobs.mjs plus the court's
// own portrait line. Tranches C01 to C04 (receipts portrait_receipts/C*.json), keys or20261105-<id>-a.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PARTS } from './portrait-redraw-jobs.mjs';

const YETI_LOOK = { path: 'art/source/portraits/v5/references/yeti_look.png', role: 'subject_anchor' };

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(here, '../../..');
const DATA = path.join(here, '../data/world');
const read = f => JSON.parse(readFileSync(path.join(DATA, f), 'utf8'));
const { pick, AGE_MEN, FACE, NOSE, MARK, BEARD, EXPRESSION, ANGLE, LIGHT, STATION, BUILD, SKIN, PEOPLE_AXES, AGE_PEOPLE, NOUN, SCALE, PLAIN_PEOPLE, BARE, LONG_LIVED, styleFor, cap, anatomy, PLAIN } = PARTS;
export const OUT = path.join(ROOT, 'docs/plans/owner_review_20261105/portrait_jobs_old.json');
// The courts: the region files after the move, characters/additions/ before it (and the move worktree through ZIN_COURTS).
const courtDirs = [process.env.ZIN_COURTS, path.join(DATA, 'characters'), path.join(DATA, 'characters/additions')].filter(Boolean);
export const courts = courtDirs.filter(existsSync).flatMap(d => readdirSync(d).filter(f => f.endsWith('.json')).flatMap(f => JSON.parse(readFileSync(path.join(d, f), 'utf8'))));
const roster = read('roster.json');
const regionOf = tag => [...roster.realms, ...(roster.additions ?? [])].find(r => r.tag === tag)?.region ?? 'middle_lands';
// The characters of a court in the order the wearers are listed (heir, commanders, advisors, figures).
export const courtOrder = tag => { const c = courts.find(x => x.tag === tag); return [c.heir, ...(c.commanders ?? []), ...(c.advisors ?? []), ...(c.figures ?? [])].filter(x => x?.id); };
const lineOf = x => (typeof x.portrait === 'string' ? x.portrait : x.portrait?.appearance ?? '');

const STERN = ['a stern stare', 'a cold flat stare', 'a grim set mouth', 'a proud raised chin', 'a suspicious squint', 'a heavy-lidded, watchful look'];
export const GROUPS = [
  { tranche: 'C01', pool: 'river_kings.men.male', culture: 'river_kings', people: 'men', from: 8, count: 3, tag: 'LIO', cname: 'River-Kings', look: 'painted eyes and gold collars' },
  { tranche: 'C01', pool: 'spring_warrens.goblins.male', culture: 'spring_warrens', people: 'goblins', from: 6, count: 1, tag: 'GLM', cname: 'Warrens of the Warm Springs', look: 'small goblins wrapped in lamp-oil furs' },
  { tranche: 'C02', pool: 'devil_bound.men.male', culture: 'devil_bound', people: 'men', from: 1, count: 6, tag: 'ERG', court: true, cname: 'thralls of Ergos', look: 'grey-faced, soot-stained, scorched and burned men who serve a devil; nothing of the devil itself is painted' },
  { tranche: 'C03', pool: 'gektor_household.men.male', culture: 'gektor_household', people: 'men', from: 1, count: 6, tag: 'SMP', court: true, cname: 'household of Sempos', look: 'highland scribes, keepers and captains in browns and green' },
  { tranche: 'C04', pool: 'sun_rim_march.demons.male', culture: 'sun_rim_march', people: 'demons', from: 1, count: 6, tag: 'SHC', court: true, cname: 'Shachihata of the Sun Rim March', look: 'huge horned demons, few and terrible' },
];

// The held court characters (portrait_pools.json held entry older_peoples_new_pictures): pool sheets informed by another country's owner
// drawing cannot serve them (PORTRAIT_DRAWING_REACH), so each gets a picture drawn without any owner drawing, worn as a shared picture
// (an emblem entry) by one character of each court of the group. Tranche C05: six pictures per group, two for the hobgoblins.
export const EMBLEM_GROUPS = [
  { pool: 'troll_tribes.trolls.male', culture: 'troll_tribes', people: 'trolls', tags: ['HLL', 'MGG'], cname: 'trolls of the Olsuaon and Great Bog tribes' },
  { pool: 'yeti_clans.yeti.male', culture: 'yeti_clans', people: 'yeti', tags: ['NUH', 'PLH'], cname: 'yeti clans' },
  { pool: 'holt_gnomes.gnomes.male', culture: 'holt_gnomes', people: 'gnomes', tags: ['SRR', 'DLD'], cname: 'holt gnomes' },
  { pool: 'wall_delvers.dwarves.male', culture: 'wall_delvers', people: 'dwarves', tags: ['BEK'], cname: 'wall delvers' },
  { pool: 'road_warrens.dwarf_goblins.male', culture: 'road_warrens', people: 'dwarf_goblins', tags: ['MDK'], cname: 'road warrens' },
  { pool: 'spring_warrens.hobgoblins.male', culture: 'spring_warrens', people: 'hobgoblins', tags: ['BUD'], cname: 'Warrens of the Warm Springs' },
];
export function buildEmblemJobs() {
  const plan = JSON.parse(readFileSync(path.join(DATA, 'portrait_pools.json'), 'utf8'));
  const held = new Set((plan.held.find(h => h.id === 'older_peoples_new_pictures')?.characters ?? []).map(c => c.id));
  const cultures = read('cultures.json').cultures;
  const jobs = [];
  for (const g of EMBLEM_GROUPS) {
    const per = g.tags.map(t => courtOrder(t).filter(x => held.has(x.id) && x.people === g.people));
    const count = Math.max(0, ...per.map(l => l.length)), region = regionOf(g.tags[0]);
    const look = cultures[g.culture]?.heraldry_and_look?.portrait;
    for (let n = 1; n <= count; n++) {
      const i = n + 20, id = `${g.people}_${g.culture}_add_${n}`, row = k => pick(k[1], g.pool, i, k[0]);
      const a = anatomy.peoples[g.people] ?? anatomy.peoples.unknown, axes = PEOPLE_AXES[g.people] ?? PEOPLE_AXES.unknown;
      const lines = [`${cap(NOUN[g.people] ?? NOUN.unknown)} of Aoaz, a non-human being: ${a.features}${PLAIN_PEOPLE[g.people] ? `; ${PLAIN_PEOPLE[g.people]}` : ''}.`, `Not ${a.reject.join(', not ')}; ${anatomy.clause}.`];
      const own = [...axes.map((ax, j) => pick(ax, g.pool, i, `ax${j}`)), ...(BARE.has(g.people) || LONG_LIVED.has(g.people) ? [] : [row(['age', AGE_PEOPLE]), row(['mark', MARK])])];
      lines.push(`This individual: ${own.join(', ')}; ${row(['expr', EXPRESSION])}, ${row(['angle', ANGLE])}.`);
      lines.push(`Culture: the ${g.cname}${look ? `: ${look.replace(/\.+$/, '')}` : ''}. ${BARE.has(g.people) ? '' : `Dressed ${row(['station', STATION])}.`} It must look clearly different from the other pictures of its people.`);
      if (SCALE[g.people]) lines.push(SCALE[g.people]);
      lines.push(`Close head-and-shoulders portrait: the whole head (with ears, horns, tusks, crown or helm) inside the frame with a clear band of plain background above its highest point (hair, crown, helm, crest or plume), about a tenth of the height, eyes at about 38% of the height, shoulders running off the sides and bottom. ${cap(row(['light', LIGHT]))}. Painterly oil portrait with visible brushwork. No cross, cross-shaped or four-armed ornament, no church vestments, no embroidered bands or panels on robes (K26). No text, no frame, no second figure${SCALE[g.people] ? ' except the scale cue' : ''}. Not resembling anyone from books, films or games.`);
      jobs.push({ id, sprite: `GFX_zin_portrait_${id}`, pool: g.pool, people: g.people, culture: g.culture, sex: 'male', tranche: 'C05', member: n, emblem: true, tags: g.tags,
        wearers: per.map((l, k) => l[n - 1] && { id: l[n - 1].id, tag: g.tags[k] }).filter(Boolean),
        out: `art/source/portraits/v5/${g.people}/${id}.png`, file: `gfx/leaders/zin/pools/${id}.dds`, references: g.people === 'yeti' ? [YETI_LOOK] : [], style_refs: styleFor(region),
        idempotency_key: `or20261105-${id}-a`, brief: lines.join(' ').replace(/\s+/g, ' ').trim() });
    }
  }
  return jobs;
}

export function buildOldJobs() {
  const jobs = [];
  for (const g of GROUPS) {
    const order = g.court ? courtOrder(g.tag) : [];
    const region = regionOf(g.tag), nonHuman = g.people !== 'men';
    for (let n = g.from; n < g.from + g.count; n++) {
      const i = n - 1, id = `${g.people}_${g.culture}_male_${n}`, row = k => pick(k[1], g.pool, i, k[0]);
      const who = g.court ? lineOf(order[n - 1]) : '';
      const lines = [];
      if (nonHuman) {
        const a = anatomy.peoples[g.people], axes = PEOPLE_AXES[g.people];
        lines.push(`${cap(NOUN[g.people])} of Aoaz, a non-human being: ${a.features}${PLAIN_PEOPLE[g.people] ? `; ${PLAIN_PEOPLE[g.people]}` : ''}.`);
        lines.push(`Not ${a.reject.join(', not ')}; ${anatomy.clause}.`);
        // A court demon is described by its court line (horns, skin, teeth): the pool's random horn and skin axes would contradict it.
        const own = g.court ? [] : [...axes.map((ax, j) => pick(ax, g.pool, i, `ax${j}`)), ...(BARE.has(g.people) || LONG_LIVED.has(g.people) ? [] : [row(['age', AGE_PEOPLE]), row(['mark', MARK])])];
        lines.push(`This individual: ${own.length ? `${own.join(', ')}; ` : ''}${g.court ? row(['expr', STERN]) : row(['expr', EXPRESSION])}, ${row(['angle', ANGLE])}.`);
        if (who) lines.push(`This demon of the ${g.cname}, as its court describes it: ${who} Keep these features; give it no other horns or wings than that line states.`);
      } else {
        lines.push(`A man of Aoaz, ${row(['age', AGE_MEN])}, ${row(['build', BUILD])}, with ${row(['face', FACE])}, ${row(['nose', NOSE])}, ${g.culture === 'devil_bound' ? 'ash-grey, soot-stained skin' : row(['skin', SKIN[region] ?? SKIN.middle_lands])}, ${row(['beard', BEARD])}, ${row(['mark', MARK])}.`);
        lines.push(`Expression: ${row(['expr', EXPRESSION])}; ${row(['angle', ANGLE])}. A real, imperfect, individual face, not a model face: ${row(['plain', PLAIN])}; clearly a man.`);
        if (g.court) lines.push(`Culture: the ${g.cname}, ${g.look}. His office, shown by one plain attribute: ${who} Keep this attribute and this dress.`);
        else lines.push(`Culture: the ${g.cname} of the East of Alerhia, Erco, Plutondo: ${g.look}. Dressed ${row(['station', STATION])}. It must look clearly different from the other river-kings of this pool: another head shape, age and dress.`);
      }
      if (g.people === 'goblins') {
        lines.length = 0;
        const a = anatomy.peoples.goblins, axes = PEOPLE_AXES.goblins;
        lines.push(`${cap(NOUN.goblins)} of Aoaz, a non-human being: ${a.features}${PLAIN_PEOPLE.goblins ? `; ${PLAIN_PEOPLE.goblins}` : ''}.`);
        lines.push(`Not ${a.reject.join(', not ')}; ${anatomy.clause}.`);
        const own = [...axes.map((ax, j) => pick(ax, g.pool, i, `ax${j}`)), ...(BARE.has('goblins') || LONG_LIVED.has('goblins') ? [] : [row(['age', AGE_PEOPLE]), row(['mark', MARK])])];
        lines.push(`This individual: ${own.join(', ')}; ${row(['expr', EXPRESSION])}, ${row(['angle', ANGLE])}.`);
        lines.push(`Culture: the ${g.cname}, ${g.look}. Dressed ${row(['station', STATION])}. It must look clearly different from the other five goblins of this warren.`);
      }
      if (SCALE[g.people]) lines.push(SCALE[g.people]);
      lines.push(`Close head-and-shoulders portrait: the whole head${nonHuman ? ' (with ears, horns, tusks, crown or helm)' : ''} inside the frame with a clear band of plain background above its highest point (hair, crown, helm, crest or plume), about a tenth of the height, eyes at about 38% of the height, shoulders running off the sides and bottom. ${cap(row(['light', LIGHT]))}. Painterly oil portrait with visible brushwork. No cross, cross-shaped or four-armed ornament, no church vestments, no embroidered bands or panels on robes (K26). No text, no frame, no second figure${SCALE[g.people] ? ' except the scale cue' : ''}. Not resembling anyone from books, films or games.`);
      jobs.push({ id, sprite: `GFX_zin_portrait_${id}`, pool: g.pool, people: g.people, culture: g.culture, sex: 'male', tranche: g.tranche, member: n, character: g.court ? order[n - 1].id : null, tags: [g.tag],
        out: `art/source/portraits/v5/${g.people}/${id}.png`, file: `gfx/leaders/zin/pools/${id}.dds`, references: [], style_refs: styleFor(region),
        idempotency_key: `or20261105-${id}-a`, brief: lines.join(' ').replace(/\s+/g, ' ').trim() });
    }
  }
  for (const j of jobs) if (j.brief.length > 4000) throw new Error(`${j.id}: brief is ${j.brief.length} characters (the limit is 4000)`);
  return jobs;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const jobs = [...buildOldJobs(), ...buildEmblemJobs()];
  writeFileSync(OUT, JSON.stringify({ schema: 'zin-portrait-old-jobs/1', generator: 'tools/content/art/portrait-oldpeople-jobs.mjs', family: 'leader_portrait', provider: 'chatgpt_login', model: 'gpt-6-luna', feature_slug: 'owner_review_portraits', jobs }, null, 1) + '\n');
  console.log(JSON.stringify({ jobs: jobs.length, tranches: Object.fromEntries(['C01', 'C02', 'C03', 'C04', 'C05'].map(t => [t, jobs.filter(j => j.tranche === t).length])) }));
}

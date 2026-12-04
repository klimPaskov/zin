// Manpower and starting situations (docs/specs/04_mechanics/manpower_and_forces.md; data/forces_situations.json). The one place that
// knows the land company's size, the mobilisation shares, each realm's levy basis and overlays, and how many men a realm can keep.
//
//   soldiers(n)                 a number of soldiers written for a 1,000-man battalion, scaled to the 200-man company (world.battalionScale).
//                               Use it for every add_manpower, cost or threshold that means soldiers; leave numbers that mean people plain.
//   lawShare(key)               the recruitable share of a mobilisation law
//   situationOf(c)              { basis, law, overlays, hired?, order?, crisis?, evidence, ...the basis and overlay parameters } of a roster
//                               row { tag, name } (the data is keyed by tag)
//   startingLaw(c)              the mobilisation law a realm starts on
//   recruitableFactor(people)   1 + the people's recruitable_population_factor (modules/peoples.mjs)
//   poolOf(pop, law, people)    the men a realm may recruit at a law
//   keepFactor(c)               1 + a year of replacement: the wartime rate for a side of the first wars, the peacetime rate otherwise
//   isLevyOnly(pop, c)          under the floor and not on its own mechanic: no standing division, the graded levy
import { readFileSync } from 'node:fs';
import { PEOPLES } from '../modules/peoples.mjs';

const DATA = new URL('../data/forces_situations.json', import.meta.url);
const WARS = new URL('../data/first_wars.json', import.meta.url);
export const SITUATIONS = JSON.parse(readFileSync(DATA, 'utf8'));
const W = SITUATIONS.world;
export const BATTALION_SCALE = W.battalionScale;
export const FLOOR_PEOPLE = W.floorPeople;
const atWarDayOne = new Set(JSON.parse(readFileSync(WARS, 'utf8')).wars.flatMap(w => [...w.sideA, ...w.sideB]));

export const soldiers = n => (n > 0 ? Math.max(1, Math.round(n * BATTALION_SCALE)) : Math.round(n * BATTALION_SCALE));
export const soldierRate = x => Math.round(x * BATTALION_SCALE * 1000) / 1000;
// A copy of a mechanic's constants with the soldier counts scaled: every key the test names (by default those ending in manpower or _men),
// nested objects included. A module applies it where it loads its numbers, so its effects, triggers and texts all read the scaled count.
// The rule: a number that stands for companies (a grant, a cost, the reserve that gates it) scales; a measure of a realm's size
// (a faction leader's pool) and a state's population (state-scope add_manpower) do not.
export function withSoldiers(obj, test = k => /(^|_)manpower$|_men$|^men$|Manpower$/.test(k)) {
  if (Array.isArray(obj)) return obj.map(v => withSoldiers(v, test));
  if (!obj || typeof obj !== 'object') return obj;
  return Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, typeof v === 'number' && test(k) ? soldiers(v) : withSoldiers(v, test)]));
}

export function lawShare(key) {
  const l = SITUATIONS.laws[key];
  if (!l) throw new Error(`manpower: ${key} is not a mobilisation law of data/forces_situations.json`);
  return l.share;
}

export function situationOf(c) {
  const name = c.name, row = SITUATIONS.realms[c.tag] ?? {};
  const basis = row.basis ?? 'lords_levy';
  const b = SITUATIONS.bases[basis];
  if (!b) throw new Error(`manpower: ${name} has the unknown basis ${basis}`);
  const overlays = row.overlays ?? [];
  const merged = { ...b };
  for (const o of overlays) {
    const p = SITUATIONS.overlays[o];
    if (!p) throw new Error(`manpower: ${name} has the unknown overlay ${o}`);
    for (const [k, v] of Object.entries(p)) {
      if (k === 'spirit') continue;
      // the larger garrison share and the larger experience shift win when a basis and an overlay both set one
      merged[k] = k === 'garrisonShare' || k === 'xp' ? Math.max(merged[k] ?? -Infinity, v) : v;
    }
  }
  return { ...merged, wardens: row.wardens ?? merged.wardens, basis, law: row.law ?? b.law, overlays, hired: row.hired, order: row.order, crisis: row.crisis, trim: SITUATIONS.trims[c.tag], evidence: row.evidence ?? [], atWar: atWarDayOne.has(name) };
}
export const startingLaw = c => situationOf(c).law;

export function recruitableFactor(people) {
  const p = PEOPLES[people];
  if (!p) throw new Error(`manpower: unknown people ${people}`);
  return 1 + (p.modifier.recruitable_population_factor ?? 0);
}
export const poolOf = (pop, law, people) => pop * lawShare(law) * recruitableFactor(people);
// the sides of the opening wars are named in data/first_wars.json
export const keepFactor = c => 1 + (atWarDayOne.has(c.name) ? W.reinforce.war : W.reinforce.peace);
export const isLevyOnly = (pop, c) => pop < FLOOR_PEOPLE && !situationOf(c).exempt;

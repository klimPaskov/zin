// Gives the pool pictures of the roster additions their wearers from the courts of the addition rows (lib/addition_rows.mjs): in
// data/world/characters/additions/<region>.json while a row waits in roster.json `additions`, in data/world/characters/<region>.json once
// tools/migrations/promote_additions.mjs has moved it into `realms`.
//   node tools/content/art/portrait-additions-wearers.mjs [--check]
// A character of a people that has pool pictures in data/world/portrait_additions.json and wears none yet takes one: heirs first, then
// commanders, then advisors and figures, each in the order of the court files. A picture is worn by at most CAP characters, never twice by
// one realm, and only by characters of its sex (a sexless people takes any). Within the candidates the least worn picture wins, ties go to
// the lowest number, so the wearers of one court spread over different pictures. A ruler keeps its own ruler picture. Existing wearer lists
// are kept as they are; the script only adds. It reports the characters no picture can serve.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { additionRowsOf } from '../lib/addition_rows.mjs';
import { loadCharacterData } from '../modules/characters.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const WORLD = path.join(here, '../data/world');
const TABLE = path.join(WORLD, 'portrait_additions.json');
export const CAP = 5;
const check = process.argv.includes('--check');
const table = JSON.parse(readFileSync(TABLE, 'utf8'));
const dir = path.join(WORLD, 'characters/additions');
const keys = new Set(additionRowsOf(JSON.parse(readFileSync(path.join(WORLD, 'roster.json'), 'utf8'))).map(r => r.key));
const pending = existsSync(dir) ? readdirSync(dir).filter(f => f.endsWith('.json')).sort().flatMap(f => JSON.parse(readFileSync(path.join(dir, f), 'utf8'))) : [];
const courts = [...loadCharacterData(path.join(WORLD, 'characters'), null).filter(c => keys.has(c.key)), ...pending];
const RANK = { heir: 0, commander: 1, advisor: 2, figure: 3 };
const people = [];
for (const c of courts) {
  const add = (role, x) => x?.id && people.push({ id: x.id, tag: c.tag, role, gender: x.gender ?? 'male', people: x.people });
  add('heir', c.heir);
  for (const x of c.commanders ?? []) add('commander', x);
  for (const x of c.advisors ?? []) add('advisor', x);
  for (const x of c.figures ?? []) add('figure', x);
}
const worn = new Set(table.pools.flatMap(p => p.characters.map(w => w.id)));
const byPeople = new Map();
for (const p of table.pools) (byPeople.get(p.people) ?? byPeople.set(p.people, []).get(p.people)).push(p);
const num = p => Number(p.id.split('_').pop());
for (const list of byPeople.values()) list.sort((a, b) => num(a) - num(b));
const todo = people.filter(c => !worn.has(c.id) && byPeople.has(c.people)).sort((a, b) => RANK[a.role] - RANK[b.role]);
const unserved = [];
let added = 0;
for (const c of todo) {
  const fits = byPeople.get(c.people).filter(p => p.characters.length < CAP && !p.characters.some(w => w.tag === c.tag)
    && (p.sex === 'none' || (c.gender === 'female' ? p.sex === 'female' : p.sex !== 'female')));
  if (!fits.length) { unserved.push(c); continue; }
  fits.sort((a, b) => a.characters.length - b.characters.length || num(a) - num(b));
  fits[0].characters.push({ id: c.id, tag: c.tag }); added++;
}
const noPool = people.filter(c => !worn.has(c.id) && !byPeople.has(c.people));
const need = {};
for (const c of unserved) need[`${c.people}/${c.gender}`] = (need[`${c.people}/${c.gender}`] ?? 0) + 1;
if (!check && added) writeFileSync(TABLE, JSON.stringify(table, null, 1) + '\n');
console.log(JSON.stringify({ added, unserved: unserved.length, need, peoplesWithoutAdditionPools: [...new Set(noPool.map(c => c.people))], check }));

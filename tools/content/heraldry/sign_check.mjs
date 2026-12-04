// Sign fidelity of the realm flags (K126: "each flag follows its realm's K68 sign over the old blazon"; canon-art audit, findings 4.3
// and 10). Deterministic word checks, no judgement:
//   signRowProblems()            every content word of each SIGN_ROWS charge name occurs in that realm's sign (device, origin, meaning)
//   signFidelity(heraldry)       for every realm with a sign: does its primary charge share a content word with the sign ("sign"), only
//                                with its roots ("roots", the K68 rule that a relic not the realm's direct identity yields to a roots
//                                emblem), or with neither ("none")
//   node tools/content/heraldry/sign_check.mjs    prints the realms whose flag is not drawn from their sign
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SIGN_ROWS, signOf, HISTORY_DIR } from './sign_designs.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const STOP = new Set(('a an the of on in with and its his her their one two three four five set drawn bold cut cloth emblem upright down up alone ' +
  'field no shape backing inverted from by to at over under side each plain flat solid straight edges tall low great small it is as').split(' '));
// Words are compared by their first five letters, so "circlet" meets "circlets" and "upward" meets "upwards".
export const words = (s) => new Set((s.toLowerCase().match(/[a-z]+/g) ?? []).filter((w) => w.length > 2 && !STOP.has(w)).map((w) => w.slice(0, 5)));

export function signRowProblems(rows = SIGN_ROWS) {
  const out = [];
  for (const [key, name] of rows) {
    const s = signOf(key);
    if (!s) { out.push(`${key}: no sign in the regional histories`); continue; }
    const have = words(`${s.device} ${s.origin ?? ''} ${s.meaning ?? ''}`);
    const missing = [...words(name)].filter((w) => !have.has(w));
    if (missing.length) out.push(`${key}: "${name}" uses ${missing.join(', ')}, which the sign does not`);
  }
  return out;
}

export function signFidelity(heraldry) {
  const histories = new Map();
  for (const f of readdirSync(HISTORY_DIR).filter((x) => x.endsWith('.json'))) for (const c of JSON.parse(readFileSync(path.join(HISTORY_DIR, f), 'utf8')).countries) histories.set(c.name, c);
  const out = [];
  for (const d of heraldry.countries) {
    const h = histories.get(d.name);
    if (!h?.sign) continue;
    const cw = words(d.primary_charge.name);
    const overlap = (t) => [...cw].some((w) => words(t).has(w));
    const status = overlap(h.sign.device) ? 'sign' : overlap(`${h.roots?.story ?? ''} ${h.sign.origin ?? ''}`) ? 'roots' : 'none';
    out.push({ tag: d.tag, key: d.key, status, charge: d.primary_charge.name, sign: h.sign.device });
  }
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(here, 'sign_check.mjs')) {
  const heraldry = JSON.parse(readFileSync(path.join(here, '../data/world/heraldry.json'), 'utf8'));
  const rows = signRowProblems();
  for (const p of rows) console.log(`row: ${p}`);
  for (const r of signFidelity(heraldry).filter((x) => x.status !== 'sign')) console.log(`${r.status.padEnd(5)} ${r.tag} ${r.charge} | sign: ${r.sign}`);
  process.exitCode = rows.length ? 1 : 0;
}

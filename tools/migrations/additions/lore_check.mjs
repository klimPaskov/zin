// Checks the roots and signs of the roster additions (wave W1, owner decision K67) written in
// tools/migrations/additions/lore/<region>.json as { "<roster key>": { roots: { story, canon }, sign: { device, origin, meaning, canon } } }.
//
//   node tools/migrations/additions/lore_check.mjs [region ...]
//
// Rules: every addition of the region has an entry and no other key does; the lengths of the history schema (roots 500+,
// sign origin 250+); canon `proposed`; Windows-1252 text without bible labels; no banned word of data/banned_words.json; no
// name of a being given an age; no device shared by two realms of the additions or of the existing regional histories.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBanned, compileBanned, findBanned } from '../../content/lib/banned.mjs';
import { nonCp1252 } from '../../content/lib/loc_parse.mjs';
import { ROOTS_MIN, SIGN_MIN } from '../../content/lib/history_schema.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
export const LORE_DIR = path.join(here, 'lore');
const WORLD = path.join(here, '../../content/data/world');
const roster = JSON.parse(readFileSync(path.join(WORLD, 'roster.json'), 'utf8'));
const BIBLE_TAG = /\[(?:E|P|O|W|V\d*|secret)[\s,\]]|\(P\)|\(E\)|\(O\)/;
const AGE = /\b(\d[\d,]*)\s+years?\s+old\b|\baged?\s+\d/i;
const SECRET = /Afrit|Einar|Einendil|Hidden Council|birth rolls?|hearth-names?/i;
// map and design words that do not belong inside a story or a sign
const META = /\bdrawn (?:land|label|region|patch|name)s?\b|\bthe drawing\b|\b(?:focus tree|roster|K9\d|K8\d|K6\d|wave W\d)\b|\brepainted\b|\bvaries with\b/i;

export function loadLore(regions = null) {
  const out = {};
  if (!existsSync(LORE_DIR)) return out;
  for (const f of readdirSync(LORE_DIR).filter(n => n.endsWith('.json')).sort()) {
    const region = f.replace(/\.json$/, '');
    if (regions?.length && !regions.includes(region)) continue;
    out[region] = JSON.parse(readFileSync(path.join(LORE_DIR, f), 'utf8'));
  }
  return out;
}

export async function checkLore(regions = []) {
  const banned = compileBanned(await loadBanned()), problems = [], lore = loadLore(regions);
  const devices = new Map();
  for (const f of readdirSync(path.join(WORLD, 'history')).filter(n => n.endsWith('.json'))) for (const c of JSON.parse(readFileSync(path.join(WORLD, 'history', f), 'utf8')).countries ?? []) if (c.sign?.device) devices.set(c.sign.device.toLowerCase(), c.name);
  for (const [region, entries] of Object.entries(lore)) {
    const want = roster.additions.filter(a => a.region === region).map(a => a.key);
    for (const k of want) if (!entries[k]) problems.push(`${region}: ${k} has no roots and sign yet`);
    for (const [key, e] of Object.entries(entries)) {
      const w = `${region}.${key}`;
      if (!want.includes(key)) { problems.push(`${w}: not an addition of ${region}`); continue; }
      const story = e.roots?.story ?? '', sign = e.sign ?? {};
      if (story.length < ROOTS_MIN) problems.push(`${w}: roots.story is ${story.length} characters, at least ${ROOTS_MIN}`);
      if ((sign.origin ?? '').length < SIGN_MIN) problems.push(`${w}: sign.origin is ${(sign.origin ?? '').length} characters, at least ${SIGN_MIN}`);
      if (!sign.device || !sign.meaning) problems.push(`${w}: sign needs device and meaning`);
      if (e.roots?.canon !== 'proposed' || sign.canon !== 'proposed') problems.push(`${w}: roots and sign are canon "proposed"`);
      for (const [field, text] of [['roots', story], ['device', sign.device ?? ''], ['origin', sign.origin ?? ''], ['meaning', sign.meaning ?? '']]) {
        for (const ch of new Set(nonCp1252(text))) problems.push(`${w}.${field}: character ${ch} is outside Windows-1252`);
        if (BIBLE_TAG.test(text)) problems.push(`${w}.${field}: carries a bible label`);
        if (AGE.test(text)) problems.push(`${w}.${field}: gives an age (${text.match(AGE)[0]})`);
        if (SECRET.test(text)) problems.push(`${w}.${field}: names "${text.match(SECRET)[0]}", which must not show before the reveals`);
        if (META.test(text)) problems.push(`${w}.${field}: "${text.match(META)[0]}" is a map or design word, or makes the sign change; write the land and a fixed device`);
        for (const h of findBanned(text, banned)) if (h.severity === 'error') problems.push(`${w}.${field}: banned "${h.word}" (${h.id})`); else problems.push(`${w}.${field}: review "${h.word}" (${h.id}), reword or justify`);
      }
      const d = (sign.device ?? '').toLowerCase();
      if (d && devices.has(d)) problems.push(`${w}: the device repeats ${devices.get(d)}'s`);
      if (d) devices.set(d, key);
    }
  }
  return { problems, count: Object.values(lore).reduce((n, e) => n + Object.keys(e).length, 0) };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const { problems, count } = await checkLore(process.argv.slice(2));
  console.log(problems.length ? problems.join('\n') : `OK: ${count} realms`);
  if (problems.length) process.exitCode = 1;
}

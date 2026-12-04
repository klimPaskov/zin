// ZIN is English only (owner decision K136, 14 November 2026): every other language folder carries ZIN's English text, so a player whose game
// runs in another language sees the same words as an English player and no vanilla wording. The step runs at the end of the build, after the
// text scan (checks/text_scan.mjs), and writes into localisation/replace/ so its keys win over the installed language files:
//   localisation/replace/00_zin_en_<name>_l_<lang>.yml   one copy of each English file that has no copy of its own: the same bytes with the
//                                                      header l_<lang>; <name> is the English file's path below localisation/ without the
//                                                      language folder and suffix (english/zin_air -> zin_air, replace/world -> replace_world)
//   localisation/replace/00_zin_vanilla_en_l_<lang>.yml  the installed English value of every vanilla key the game can still show that ZIN does
//                                                      not define (the scan's reachable set), in place of that language's vanilla value
// An English file that already has its copies (the sweep families and the calendar write their own) is left to its writer. The English
// sources are the staged English files and the English files the map generator owns (.hoi4-agent-world.json), which the build does not stage.
// One copy per source file keeps a text change to the copies of the files that changed.
//
//   copyName(rel)                                     -> the copy's name stem, or null for a file that is not an English localisation file
//   languageCopy(bytes, lang)                         -> the bytes with the l_english header replaced (throws without exactly one header)
//   buildLanguageCopies(staged, { scan, languages })  -> { sources, copies, vanilla, skipped }
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { ZIN } from '../lib/paths.mjs';
import { LANGUAGES, parseLocText, headerOf } from '../lib/loc_parse.mjs';
import { yml, replaceFile } from '../lib/core.mjs';

export const OTHER_LANGUAGES = LANGUAGES.filter(l => l !== 'english');
const ENGLISH = /^localisation\/(.+?)_l_english\.yml$/;

export function copyName(rel) {
  const m = ENGLISH.exec(rel);
  if (!m) return null;
  return m[1].split('/').filter(p => p !== 'english').join('_');
}

export function languageCopy(bytes, lang) {
  const text = Buffer.from(bytes).toString('utf8');
  const headers = text.match(/^﻿?[ \t]*l_english:/gm) ?? [];
  if (headers.length !== 1) throw new Error(`language copies: ${headers.length} l_english headers where one is expected`);
  const out = text.replace(/^(﻿?[ \t]*)l_english:/m, `$1l_${lang}:`);
  return Buffer.from(out.startsWith('﻿') ? out : '﻿' + out, 'utf8');
}

// The English files the map generator owns: tracked in the checkout, never staged by this builder.
export function worldEnglishFiles(root = ZIN) {
  const file = path.join(root, '.hoi4-agent-world.json');
  if (!existsSync(file)) return [];
  const found = new Set();
  const walk = o => { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') Object.entries(o).forEach(([k, v]) => { walk(k); walk(v); }); else if (typeof o === 'string' && ENGLISH.test(o)) found.add(o); };
  walk(JSON.parse(readFileSync(file, 'utf8')));
  return [...found].sort();
}

export function buildLanguageCopies(staged, { scan, languages = OTHER_LANGUAGES, root = ZIN, world = worldEnglishFiles(root) } = {}) {
  const sources = new Map();
  for (const [rel, bytes] of staged.files) if (ENGLISH.test(rel)) sources.set(rel, bytes);
  for (const rel of world) if (!sources.has(rel) && existsSync(path.join(root, rel))) sources.set(rel, readFileSync(path.join(root, rel)));
  const has = rel => staged.files.has(rel);
  let copies = 0;
  const skipped = [];
  for (const [rel, bytes] of [...sources].sort(([a], [b]) => a.localeCompare(b, 'en'))) {
    // a file whose writer already gave it its language copies (the sweep families, the calendar)
    if (languages.every(l => has(rel.replace(/_l_english\.yml$/, `_l_${l}.yml`).replace('/english/', `/${l}/`)))) { skipped.push(rel); continue; }
    const name = copyName(rel);
    for (const lang of languages) { staged.add(replaceFile(`en_${name}`, lang), languageCopy(bytes, lang)); copies++; }
  }
  // a key any English source defines (the map generator's names included, which the scan does not read) is ZIN's, not vanilla's
  const defined = new Set();
  for (const bytes of sources.values()) for (const e of parseLocText(Buffer.from(bytes).toString('utf8'))) defined.add(e.key);
  const vanilla = new Map([...(scan?.reachableVanilla ?? new Map())].filter(([k]) => !defined.has(k)));
  for (const lang of languages) staged.add(replaceFile('vanilla_en', lang), yml(Object.fromEntries(vanilla), lang));
  return { sources: sources.size - skipped.length, copies, vanilla: vanilla.size, skipped, sourceFiles: sources };
}

// X13 for the copies (the text scan's X13 checks the sweep's own copies; these are written after it). Every English source has a copy in every
// language with its header and exactly its keys and values; no copy lacks a source; the vanilla file holds only reachable vanilla keys ZIN does
// not define, so a key rewritten in Aoaz's words leaves it at the next build. Returns findings in the scan's shape.
export function checkLanguageCopies(staged, { result, scan, languages = OTHER_LANGUAGES }) {
  const out = [], add = (key, file, detail) => out.push({ check: 'X13', severity: 'error', family: 'languages', key, file, detail });
  const entries = bytes => new Map(parseLocText(Buffer.from(bytes).toString('utf8')).map(e => [e.key, e.value]));
  const expected = new Set();
  const zinKeys = new Set();
  for (const [rel, bytes] of result.sourceFiles) {
    const eng = entries(bytes);
    for (const k of eng.keys()) zinKeys.add(k);
    if (result.skipped.includes(rel)) continue;
    for (const lang of languages) {
      const copy = replaceFile(`en_${copyName(rel)}`, lang);
      expected.add(copy);
      const b = staged.files.get(copy);
      if (!b) { add('', copy, `the ${lang} copy of ${rel} is missing`); continue; }
      if (headerOf(b.toString('utf8')) !== `l_${lang}`) add('', copy, `the header is not l_${lang}`);
      const got = entries(b);
      if (got.size !== eng.size) add('', copy, `${got.size} keys where ${rel} has ${eng.size}`);
      for (const [k, v] of eng) if (got.get(k) !== v) { add(k, copy, `differs from ${rel}`); break; }
    }
  }
  for (const rel of staged.files.keys()) if (/^localisation\/replace\/00_zin_en_.+_l_[a-z_]+\.yml$/.test(rel) && !expected.has(rel)) add('', rel, 'a copy with no English source');
  const reach = scan?.reachableVanilla ?? new Map();
  for (const lang of languages) {
    const rel = replaceFile('vanilla_en', lang), b = staged.files.get(rel);
    if (!b) { add('', rel, 'missing'); continue; }
    for (const [k, v] of entries(b)) {
      if (zinKeys.has(k)) { add(k, rel, 'ZIN defines this key, so the vanilla value must not stand beside it'); break; }
      if (reach.get(k) !== v) { add(k, rel, 'not a reachable vanilla key with its installed English value'); break; }
    }
  }
  return out;
}

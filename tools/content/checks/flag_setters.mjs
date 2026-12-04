// No flag is read that nothing sets (the lead's ruling of 28 November 2026, with the lore lane's report on the majors' reworks: a rework
// that drops the focus setting a flag another system reads cuts that story thread silently). Over the staged build this check collects
// every flag a trigger reads (has_country_flag, has_global_flag, has_state_flag, has_character_flag, in either the short or the
// `{ flag = ... }` form, inside meta_trigger text too) in common/, events/ and interface/, and every flag an effect sets
// (set_*_flag and modify_*_flag of the same four kinds) anywhere in the build. A read with no setter is an error.
//
// Dynamic names: a read whose name carries @ or [ is built at run time and is not checked. A setter whose name carries @ or [ sets a
// family: it covers every read that starts with its fixed part (set_country_flag = zin_x_@PREV covers has_country_flag = zin_x_AEN).
// The reviewed allowlist (data/flag_setters.json `allow`) holds only flags the engine sets or a name built in a way this scan cannot
// follow, each with its reason; an entry may be a whole name or a prefix ending in `*`. The `open` list holds known gaps the lead has
// accepted for now, each with its owner and reason: they are reported by name on every build and do not fail it.
//
//   checkFlagSetters(files, { allow, open }) -> { reads, sets, errors: [{ flag, kind, readers: ["file:line", ...] }], allowed, open }
//   assertFlagSetters(r)               throws on any error, listing each flag with up to four readers
//   loadFlagAllow(file)                the allowlist of the data file
//
// The same holds for focuses (the lore lane, 28 November 2026: a rework that cuts or renames a focus leaves the triggers and
// achievements that test it pointing at nothing). checkFocusRefs collects every focus a script names (has_completed_focus,
// focus_progress, has_shine_effect_on_focus, activate_/deactivate_shine_on_focus, complete_/unlock_national_focus, and the focus of
// uncomplete_national_focus and reduce_focus_completion_cost) in common/, events/ and interface/, and every focus or shared_focus id
// the national focus files define. A reference to an id no tree defines is an error; ids with @ or [ are built at run time.
//   checkFocusRefs(files)  -> { refs, defined, errors: [{ focus, readers }] }    assertFocusRefs(r) throws on any error
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
export const DATA_FILE = path.join(here, '..', 'data', 'flag_setters.json');
const KINDS = 'country|global|state|character';
const READ = new RegExp(`\\bhas_(${KINDS})_flag\\s*=\\s*(?:\\{[^{}]*?\\bflag\\s*=\\s*)?([A-Za-z0-9_@.\\[\\]:?|]+)`, 'g');
const SET = new RegExp(`\\b(?:set|modify)_(${KINDS})_flag\\s*=\\s*(?:\\{[^{}]*?\\bflag\\s*=\\s*)?([A-Za-z0-9_@.\\[\\]:?|]+)`, 'g');
const READERS = /^(common\/|events\/|interface\/)[^]*\.(txt|gui)$/;
const SCRIPT = /\.(txt|gui)$/;
const text = v => (typeof v === 'string' ? v : Buffer.isBuffer(v) ? v.toString('latin1') : String(v));
const strip = s => s.replace(/#[^\n]*/g, '');
const dynamic = n => /[@[\]]/.test(n);
const fixedPart = n => n.split(/[@[]/)[0];

const loadData = file => (existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {});
export function loadFlagAllow(file = DATA_FILE) { return loadData(file).allow ?? []; }
export function loadFlagOpen(file = DATA_FILE) { return loadData(file).open ?? []; }

export function checkFlagSetters(files, { allow = loadFlagAllow(), open = loadFlagOpen() } = {}) {
  const reads = new Map(), sets = new Set(), families = new Set();
  for (const [rel, v] of files) {
    if (!SCRIPT.test(rel)) continue;
    const t = strip(text(v));
    for (const m of t.matchAll(SET)) { const n = m[2]; if (dynamic(n)) { const f = fixedPart(n); if (f.length > 3) families.add(f); } else sets.add(n); }
    if (!READERS.test(rel)) continue;
    for (const m of t.matchAll(READ)) {
      const n = m[2];
      if (dynamic(n) || n === 'yes' || n === 'no') continue;
      const line = t.slice(0, m.index).split('\n').length;
      if (!reads.has(n)) reads.set(n, { kind: m[1], readers: [] });
      reads.get(n).readers.push(`${rel}:${line}`);
    }
  }
  const allowed = [], opened = [], errors = [];
  const matches = list => n => list.some(a => (a.flag.endsWith('*') ? n.startsWith(a.flag.slice(0, -1)) : a.flag === n));
  const inAllow = matches(allow), inOpen = matches(open);
  const family = [...families];
  for (const [n, r] of [...reads].sort(([a], [b]) => a.localeCompare(b))) {
    if (sets.has(n) || family.some(f => n.startsWith(f))) continue;
    if (inAllow(n)) { allowed.push(n); continue; }
    if (inOpen(n)) { opened.push(n); continue; }
    errors.push({ flag: n, kind: r.kind, readers: r.readers });
  }
  return { reads: reads.size, sets: sets.size, families: families.size, allowed, open: opened, errors };
}

export function assertFlagSetters(r) {
  if (!r.errors.length) return;
  const lines = r.errors.map(e => `${e.kind} flag ${e.flag} is read but never set: ${e.readers.slice(0, 4).join(', ')}${e.readers.length > 4 ? `, and ${e.readers.length - 4} more` : ''}`);
  throw new Error(`Flags read with no setter (${r.errors.length}; checks/flag_setters.mjs):\n  ${lines.join('\n  ')}`);
}

const FOCUS_REF = /\b(?:has_completed_focus|has_shine_effect_on_focus|activate_shine_on_focus|deactivate_shine_on_focus|complete_national_focus|unlock_national_focus)\s*=\s*([A-Za-z0-9_@.[\]]+)|\b(?:focus_progress|uncomplete_national_focus|reduce_focus_completion_cost|complete_national_focus|unlock_national_focus)\s*=\s*\{[^{}]*?\bfocus\s*=\s*(\{[^{}]*\}|[A-Za-z0-9_@.[\]]+)/g;
const FOCUS_DEF = /\b(?:focus|shared_focus)\s*=\s*\{\s*(?:#[^\n]*\n\s*)*id\s*=\s*([A-Za-z0-9_]+)/g;

export function checkFocusRefs(files) {
  const defined = new Set(), refs = new Map();
  for (const [rel, v] of files) {
    if (!SCRIPT.test(rel)) continue;
    const t = strip(text(v));
    if (/^common\/national_focus\//.test(rel)) for (const m of t.matchAll(FOCUS_DEF)) defined.add(m[1]);
    if (!READERS.test(rel)) continue;
    for (const m of t.matchAll(FOCUS_REF)) {
      const raw = m[1] ?? m[2];
      const names = raw.startsWith('{') ? raw.slice(1, -1).trim().split(/\s+/).filter(Boolean) : [raw];
      const line = t.slice(0, m.index).split('\n').length;
      for (const n of names) {
        if (dynamic(n) || n === 'yes' || n === 'no') continue;
        if (!refs.has(n)) refs.set(n, []);
        refs.get(n).push(`${rel}:${line}`);
      }
    }
  }
  const errors = [...refs].filter(([n]) => !defined.has(n)).sort(([a], [b]) => a.localeCompare(b)).map(([focus, readers]) => ({ focus, readers }));
  return { refs: refs.size, defined: defined.size, errors };
}

export function assertFocusRefs(r) {
  if (!r.errors.length) return;
  const lines = r.errors.map(e => `focus ${e.focus} is named but no tree defines it: ${e.readers.slice(0, 4).join(', ')}${e.readers.length > 4 ? `, and ${e.readers.length - 4} more` : ''}`);
  throw new Error(`Focuses named that no tree defines (${r.errors.length}; checks/flag_setters.mjs):\n  ${lines.join('\n  ')}`);
}

// Repeatable events must not interrupt without purpose (owner ruling of 21 November 2026: "Events should be meaningful and should not
// repeatedly interrupt gameplay without purpose"). Over the staged events/ files, this check fails on a visible event that fires by its
// own mean time (mean_time_to_happen) and has none of:
//   fire_only_once = yes
//   a seen flag or a rest: a flag its trigger requires to be absent (has_country_flag or has_global_flag under a NOT or NOR) that the
//   event itself sets (set_country_flag = X, set_country_flag = { flag = X ... }, set_global_flag) in its immediate or in every option
// Hidden events (pulses) and triggered-only events are outside this check: a pulse that fires visible events is covered by the module
// that writes it (the Aenor court session, for example).
const clean = buf => (typeof buf === 'string' ? buf : buf.toString('utf8')).replace(/^﻿/, '').replace(/#[^\n]*/g, '');

// The named blocks directly inside `src` (depth 1 of src): [{ name, body, line }].
function blocks(src) {
  const out = [];
  let depth = 0, start = -1, line = 1, startLine = 1, name = null;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (c === '\n') line++;
    if (c === '{') {
      if (depth === 0) { const m = /([A-Za-z0-9_.:@]+)\s*=\s*$/.exec(src.slice(Math.max(0, i - 80), i)); name = m?.[1] ?? null; start = i; startLine = line; }
      depth++;
    } else if (c === '}') { depth--; if (depth === 0 && start >= 0) { out.push({ name, body: src.slice(start + 1, i), line: startLine }); start = -1; } }
  }
  return out;
}
// The text of a block body with its nested blocks removed (its own scalar lines).
const own = body => { let d = 0, out = ''; for (const c of body) { if (c === '{') d++; else if (c === '}') d--; else if (d === 0) out += c; } return out; };
const setFlags = s => new Set([...s.matchAll(/set_(?:country|global)_flag\s*=\s*(?:\{[^}]*?flag\s*=\s*)?([A-Za-z0-9_@.]+)/g)].map(m => m[1]));
// Flags a trigger requires to be absent: has_country_flag or has_global_flag anywhere under a NOT or NOR.
function absentFlags(body, negated = false, out = new Set()) {
  if (negated) for (const m of own(body).matchAll(/has_(?:country|global)_flag\s*=\s*([A-Za-z0-9_@.]+)/g)) out.add(m[1]);
  for (const b of blocks(body)) absentFlags(b.body, negated || b.name === 'NOT' || b.name === 'NOR', out);
  return out;
}

export function checkEventGuards(files) {
  const errors = [];
  let repeatable = 0, guarded = 0;
  for (const [rel, buf] of files) {
    if (!/^events\/.*\.txt$/.test(rel)) continue;
    for (const ev of blocks(clean(buf))) {
      if (!/^(country_event|news_event|state_event|unit_leader_event|operative_leader_event)$/.test(ev.name ?? '')) continue;
      const parts = blocks(ev.body), scalars = own(ev.body);
      if (!parts.some(p => p.name === 'mean_time_to_happen')) continue;
      if (/\bhidden\s*=\s*yes/.test(scalars)) continue;
      const id = /\bid\s*=\s*([A-Za-z0-9_.]+)/.exec(scalars)?.[1] ?? '?';
      repeatable++;
      if (/\bfire_only_once\s*=\s*yes/.test(scalars)) { guarded++; continue; }
      const absent = new Set(parts.filter(p => p.name === 'trigger').flatMap(p => [...absentFlags(p.body)]));
      const immediate = new Set(parts.filter(p => p.name === 'immediate').flatMap(p => [...setFlags(p.body)]));
      const options = parts.filter(p => p.name === 'option').map(p => setFlags(p.body));
      const set = f => immediate.has(f) || (options.length > 0 && options.every(o => o.has(f)));
      if ([...absent].some(set)) { guarded++; continue; }
      errors.push({ rel, line: ev.line, id, message: `${id} fires by its mean time with no fire_only_once, seen flag or rest` });
    }
  }
  return { errors, repeatable, guarded };
}

export function assertEventGuards(result) {
  if (!result.errors.length) return;
  throw new Error(`Repeatable events without a guard: ${result.errors.length}\n  ${result.errors.slice(0, 30).map(e => `${e.rel}:${e.line} ${e.message}`).join('\n  ')}`);
}

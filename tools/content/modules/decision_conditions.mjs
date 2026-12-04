// Decision requirements the player can read (CLAUDE.md section 2 rule 7; the owner's ruling of 21 November 2026 that an unavailable
// choice says why, carried from focuses to decisions and missions by the interface audit's fault 2, docs/plans/audit_20261121/interface.md).
//
// The game lists a decision's `available` block in its tooltip. A has_country_flag or has_global_flag whose flag has no localisation key,
// a check_variable or has_variable, and a call of a ZIN scripted trigger show the player an identifier. Eighteen modules write decision
// files as text, so this pass runs once over every staged common/decisions/ file after all of them: each such condition of an `available`
// block is wrapped as custom_trigger_tooltip = { tooltip = zin_dcond_<kind>_<name>[_not] <the condition as written> }, with its sentence
// from data/decision_conditions.json, else from data/focus_conditions.json (the focus compiler's table: one sentence per flag, trigger
// and variable across the mod). AND, OR and NOT keep their shape around wrapped children; a NOT round one condition takes the negated
// sentence. Conditions the engine words itself are left as they are, and so is anything already under custom_trigger_tooltip or
// hidden_trigger. A condition with no sentence stops the build with the list (`missing`).
//   applyDecisionConditions(staged, { tables }) -> { files, wrapped, keys, missing }
import { readFileSync } from 'node:fs';

const readJson = name => JSON.parse(readFileSync(new URL(`../data/${name}`, import.meta.url), 'utf8'));
export const DECISION_TEXT = readJson('decision_conditions.json');
export const FOCUS_TEXT = readJson('focus_conditions.json');
export const LOC_FILE = 'localisation/english/zin_decision_conditions_l_english.yml';
const SHIELDS = new Set(['custom_trigger_tooltip', 'hidden_trigger']);
const LOGIC = new Set(['AND', 'OR', 'NOT']);

// ------------------------------------------------------------------------------------------------ a small statement reader
// Statements of a block body as spans [start, end) of the source, with key, operator and value (a token, or the body of a { } block).
export function statements(src, from = 0, to = src.length) {
  const out = [];
  let i = from;
  const ws = () => { while (i < to) { if (/\s/.test(src[i])) i++; else if (src[i] === '#') { while (i < to && src[i] !== '\n') i++; } else break; } };
  const token = () => { const s = i; if (src[i] === '"') { i++; while (i < to && src[i] !== '"') i++; i++; return src.slice(s, i); } while (i < to && !/[\s{}=<>#]/.test(src[i])) i++; return src.slice(s, i); };
  for (;;) {
    ws();
    if (i >= to) break;
    const start = i;
    if (src[i] === '{' || src[i] === '}') throw new Error(`decision conditions: a stray brace at ${i}: ${src.slice(Math.max(0, i - 40), i + 40)}`);
    const key = token();
    ws();
    let op = null;
    if (src[i] === '=' || src[i] === '<' || src[i] === '>') { op = src[i]; i++; ws(); }
    if (op === null) { out.push({ start, end: i, key, op: null, value: null }); continue; }
    if (src[i] === '{') {
      let depth = 0; const open = i;
      for (; i < to; i++) { if (src[i] === '#') { while (i < to && src[i] !== '\n') i++; } if (src[i] === '{') depth++; else if (src[i] === '}') { depth--; if (depth === 0) { i++; break; } } }
      out.push({ start, end: i, key, op, block: [open + 1, i - 1] });
    } else { const value = token(); out.push({ start, end: i, key, op, value }); }
  }
  return out;
}
const norm = s => s.replace(/#[^\n]*/g, '').replace(/\s+/g, ' ').trim();
const slug = x => String(x).replace(/[^A-Za-z0-9]+/g, '_').replace(/^_+|_+$/g, '').toLowerCase();
const fmt = n => { const v = Number(n); return Number.isFinite(v) ? String(Math.round(v * 100) / 100) : String(n); };

// A scripted trigger whose whole body is custom_trigger_tooltip or hidden_trigger already speaks for itself.
export function scriptedTriggers(files) {
  const all = new Set(), worded = new Set();
  for (const [rel, buf] of files) {
    if (!/^common\/scripted_triggers\/.*\.txt$/.test(rel)) continue;
    const src = buf.toString('utf8').replace(/^﻿/, '');
    for (const s of statements(src)) {
      if (!s.block) continue;
      all.add(s.key);
      const inner = statements(src, ...s.block);
      if (inner.length && inner.every(x => SHIELDS.has(x.key))) worded.add(s.key);
    }
  }
  return { all, worded };
}
export function locKeys(files) {
  const keys = new Set();
  for (const [rel, buf] of files) if (/^localisation\/english\/.*\.yml$/.test(rel)) for (const m of buf.toString('utf8').matchAll(/^\s*([A-Za-z0-9_.\-]+):\d*\s/gm)) keys.add(m[1]);
  return keys;
}

// ------------------------------------------------------------------------------------------------ sentences
const VERB = {
  '>': ['is above', 'is not above'], '<': ['is below', 'is not below'], '=': ['is', 'is not'],
  greater_than: ['is above', 'is not above'], less_than: ['is below', 'is not below'], equals: ['is', 'is not'], not_equals: ['is not', 'is'],
  greater_than_or_equals: ['is at least', 'is below'], less_than_or_equals: ['is at most', 'is above'],
};
// A threshold written a hair under or over a whole number (19.99, 5.01) reads as the whole number it means.
function threshold(op, n) {
  const v = Number(n);
  if (!Number.isFinite(v)) return null;
  const frac = Math.abs(v - Math.round(v));
  if (frac > 0 && frac < 0.02) {
    if (op === '>' || op === 'greater_than') return ['greater_than_or_equals', Math.round(v)];
    if (op === '<' || op === 'less_than') return ['less_than_or_equals', Math.round(v)];
  }
  return [op, v];
}
function variableParts(blockText) {
  const t = norm(blockText);
  let m = /^var = (\S+) value = (\S+) compare = (\S+)$/.exec(t) ?? /^var = (\S+) value = (\S+)$/.exec(t);
  if (m) return { name: m[1], op: m[3] ?? 'greater_than_or_equals', value: m[2] };
  m = /^(\S+) ([<>=]) (\S+)$/.exec(t);
  if (m) return { name: m[1], op: m[2], value: m[3] };
  return null;
}

export function sentenceTables(extra = {}) {
  const pick = kind => ({ ...(FOCUS_TEXT[kind] ?? {}), ...(DECISION_TEXT[kind] ?? {}), ...(extra[kind] ?? {}) });
  return { flags: pick('flags'), global: pick('global'), checks: pick('checks'), variables: pick('variables'), plural: new Set([...(FOCUS_TEXT.plural ?? []), ...(DECISION_TEXT.plural ?? []), ...(extra.plural ?? [])]), raw: Object.fromEntries(Object.entries({ ...(DECISION_TEXT.raw ?? {}), ...(extra.raw ?? {}) }).map(([k, v]) => [norm(k), v])) };
}

// [key, sentence] for one statement that needs a tooltip, or null when the statement is engine-worded.
function needs(s, src, ctx) {
  const { triggers, known } = ctx;
  if (s.key === 'has_country_flag' || s.key === 'has_global_flag') {
    const flag = s.value ?? /flag\s*=\s*([A-Za-z0-9_@.]+)/.exec(src.slice(...s.block))?.[1];
    if (!flag || known.has(flag)) return null;
    // a character's in-play flag (modules/late_characters.mjs: has_character = X becomes AND = { has_character = X has_global_flag =
    // zin_in_play_<x> }) is an implementation check beside the engine's own words for the character: it is hidden, not worded
    if (/^zin_in_play_/.test(flag)) return { kind: 'hidden' };
    return { kind: s.key === 'has_global_flag' ? 'global' : 'flags', name: flag };
  }
  if (s.key === 'check_variable' || s.key === 'has_variable') return { kind: 'variable', text: s.block ? src.slice(...s.block) : s.value, has: s.key === 'has_variable' };
  if (s.value && /^(yes|no)$/.test(s.value) && triggers.all.has(s.key) && !triggers.worded.has(s.key)) return { kind: 'checks', name: s.key, no: s.value === 'no' };
  return null;
}
function sentence(n, stmtText, neg, T, missing, where) {
  const raw = T.raw[norm(stmtText)];
  if (raw) { const t = raw[neg ? 1 : 0]; if (t) return [`zin_dcond_raw_${slug(norm(stmtText)).slice(0, 80)}${neg ? '_not' : ''}`, t]; }
  if (n.kind === 'variable') {
    if (n.has) { missing.add(`${where}: has_variable ${norm(n.text)} needs a raw sentence in data/decision_conditions.json`); return null; }
    const p = variableParts(n.text);
    const noun = p && (T.variables[p.name] ?? T.variables[p.name.replace(/^global\./, '')]);
    const th = p && threshold(p.op, p.value);
    if (!p || !noun || !th || !VERB[th[0]]) { missing.add(`${where}: check_variable { ${norm(n.text)} } needs a noun for ${p?.name ?? '?'} or a raw sentence`); return null; }
    const base = p.name.replace(/^global\./, ''), plural = T.plural.has(p.name) || T.plural.has(base);
    const verb = plural ? VERB[th[0]][neg ? 1 : 0].replace(/^is\b/, 'are') : VERB[th[0]][neg ? 1 : 0];
    const opName = { '>': 'above', '<': 'below', '=': 'equals' }[th[0]] ?? th[0];
    return [`zin_dcond_var_${slug(p.name)}_${opName}_${slug(fmt(th[1]))}${neg ? '_not' : ''}`, `${noun} ${verb} ${fmt(th[1])}`];
  }
  const e = T[n.kind][n.name];
  const t = e?.[neg ? 1 : 0];
  if (!t) { missing.add(`${where}: ${n.kind === 'checks' ? 'scripted trigger' : n.kind === 'global' ? 'global flag' : 'flag'} ${n.name}${neg ? ' (negated)' : ''} has no sentence`); return null; }
  return [`zin_dcond_${n.kind === 'checks' ? 'check' : n.kind === 'global' ? 'global' : 'flag'}_${slug(n.name)}${neg ? '_not' : ''}`, t];
}

// The rewritten text of one block body, every identifier condition wrapped.
export function rewriteBody(src, range, ctx, where, neg = false) {
  const parts = [];
  let at = range[0];
  for (const s of statements(src, ...range)) {
    parts.push(src.slice(at, s.start));
    at = s.end;
    const text = src.slice(s.start, s.end);
    if (SHIELDS.has(s.key) || !s.block && !s.value) { parts.push(text); continue; }
    if (LOGIC.has(s.key) && s.block) {
      const inner = statements(src, ...s.block);
      if (s.key === 'NOT' && inner.length === 1) {
        const n = needs(inner[0], src, ctx);
        if (n?.kind === 'hidden') { ctx.hidden++; parts.push(`hidden_trigger = { ${norm(text)} }`); continue; }
        if (n) {
          const innerText = src.slice(inner[0].start, inner[0].end);
          const r = sentence(n, innerText, !n.no, ctx.T, ctx.missing, where);
          if (r) { ctx.out.set(r[0], r[1]); ctx.wrapped++; parts.push(`custom_trigger_tooltip = { tooltip = ${r[0]} ${norm(text)} }`); continue; }
          parts.push(text); continue;
        }
      }
      parts.push(src.slice(s.start, s.block[0]) + rewriteBody(src, s.block, ctx, where, s.key === 'NOT' ? !neg : neg) + src.slice(s.block[1], s.end));
      continue;
    }
    const n = needs(s, src, ctx);
    // a scope block (any_country, FROM, a tag, var:...) shows its conditions under its own header: wrap inside it
    if (!n && s.block) { parts.push(src.slice(s.start, s.block[0]) + rewriteBody(src, s.block, ctx, where, neg) + src.slice(s.block[1], s.end)); continue; }
    if (!n) { parts.push(text); continue; }
    if (n.kind === 'hidden') { ctx.hidden++; parts.push(`hidden_trigger = { ${norm(text)} }`); continue; }
    const r = sentence(n, text, !!n.no, ctx.T, ctx.missing, where);
    if (!r) { parts.push(text); continue; }
    ctx.out.set(r[0], r[1]); ctx.wrapped++;
    parts.push(`custom_trigger_tooltip = { tooltip = ${r[0]} ${norm(text)} }`);
  }
  parts.push(src.slice(at, range[1]));
  return parts.join('');
}

// One decision file: category > decision > available.
export function rewriteDecisionFile(src, ctx, rel) {
  const parts = [];
  let at = 0;
  for (const cat of statements(src)) {
    if (!cat.block) continue;
    for (const d of statements(src, ...cat.block)) {
      if (!d.block) continue;
      for (const b of statements(src, ...d.block)) {
        if (b.key !== 'available' || !b.block) continue;
        parts.push(src.slice(at, b.block[0]));
        parts.push(rewriteBody(src, b.block, ctx, `${rel} ${d.key}`));
        at = b.block[1];
      }
    }
  }
  parts.push(src.slice(at));
  return parts.join('');
}

export function applyDecisionConditions(staged, { extra = {} } = {}) {
  const files = staged.files;
  const ctx = { triggers: scriptedTriggers(files), known: locKeys(files), out: new Map(), T: sentenceTables(extra), missing: new Set(), wrapped: 0, hidden: 0 };
  let changed = 0;
  for (const [rel, buf] of [...files]) {
    if (!/^common\/decisions\/[^/]*\.txt$/.test(rel)) continue;
    const src = buf.toString('utf8');
    const bom = src.startsWith('﻿') ? '﻿' : '';
    const body = bom ? src.slice(1) : src;
    const out = rewriteDecisionFile(body, ctx, rel);
    if (out !== body) { files.set(rel, Buffer.from(bom + out, 'utf8')); changed++; }
  }
  return { changed, wrapped: ctx.wrapped, hidden: ctx.hidden, keys: ctx.out, missing: [...ctx.missing].sort() };
}

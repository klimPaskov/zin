// Unavailable focuses and decisions say why (owner ruling of 21 November 2026; CLAUDE.md section 2 rule 7). Over the staged
// common/national_focus/ files (and, by checkDecisionTooltips below, common/decisions/), this check fails on a condition in a focus's available or bypass block that the player would see as an identifier:
//   raw_flag            has_country_flag or has_global_flag of a flag with no localisation key
//   raw_variable        check_variable or has_variable
//   scripted_trigger    a call of a scripted trigger the staged common/scripted_triggers define (the engine shows its insides)
// unless it sits inside custom_trigger_tooltip or hidden_trigger. allow_branch is never shown and is not checked.
const clean = buf => (typeof buf === 'string' ? buf : buf.toString('utf8')).replace(/^﻿/, '').replace(/#[^\n]*/g, '');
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
const own = body => { let d = 0, out = ''; for (const c of body) { if (c === '{') d++; else if (c === '}') d--; else if (d === 0) out += c; } return out; };
const SHIELDS = new Set(['custom_trigger_tooltip', 'hidden_trigger']);

export function scriptedTriggerNames(files) {
  const names = new Set();
  for (const [rel, buf] of files) if (/^common\/scripted_triggers\/.*\.txt$/.test(rel)) for (const b of blocks(clean(buf))) if (b.name) names.add(b.name);
  return names;
}
// key -> displayed value of every English localisation file (the last definition wins, as the scan reads them in order)
export function locTexts(files) {
  const out = new Map();
  for (const [rel, buf] of files) if (/^localisation\/english\/.*\.yml$/.test(rel)) for (const m of String(typeof buf === 'string' ? buf : buf.toString('utf8')).matchAll(/^\s*([A-Za-z0-9_.\-]+):\d*\s+"(.*)"\s*$/gm)) out.set(m[1], m[2]);
  return out;
}
// A tooltip whose text is script: the player reads the identifiers it was meant to hide (run b1, 23 November 2026: the shared trees'
// raw tips wrapped twice showed "custom_trigger_tooltip = { tooltip = ... has_country_flag = ... }").
export const SCRIPT_TEXT = /\b(custom_trigger_tooltip|hidden_trigger|has_country_flag|has_global_flag|check_variable|has_variable)\b|[A-Za-z_]+ = \{/;
export function locKeys(files) {
  const keys = new Set();
  for (const [rel, buf] of files) if (/^localisation\/english\/.*\.yml$/.test(rel)) for (const m of clean(buf).matchAll(/^\s*([A-Za-z0-9_.\-]+):\d*\s/gm)) keys.add(m[1]);
  return keys;
}

// The scan of one visible block: every identifier condition outside custom_trigger_tooltip or hidden_trigger is an error.
function makeScan(errors, triggers, loc, texts = null) {
  const scan = (body, ctx, rel, focus, where) => {
    for (const m of own(body).matchAll(/\b(has_country_flag|has_global_flag)\s*=\s*([A-Za-z0-9_@.]+)/g)) if (!loc.has(m[2])) errors.push({ rule: 'raw_flag', rel, focus, where, message: `${m[1]} = ${m[2]}` });
    for (const m of own(body).matchAll(/\b([A-Za-z0-9_]+)\s*=\s*(yes|no)\b/g)) if (triggers.has(m[1])) errors.push({ rule: 'scripted_trigger', rel, focus, where, message: `${m[1]} = ${m[2]}` });
    for (const b of blocks(body)) {
      if (b.name === 'custom_trigger_tooltip' && texts) {
        const key = /\btooltip\s*=\s*([A-Za-z0-9_.\-]+)/.exec(own(b.body))?.[1], text = key ? texts.get(key) : undefined;
        if (text !== undefined && SCRIPT_TEXT.test(text)) errors.push({ rule: 'script_text', rel, focus, where, message: `${key} reads "${text.slice(0, 80)}"` });
      }
      if (SHIELDS.has(b.name)) continue;
      if (b.name === 'check_variable' || b.name === 'has_variable') { errors.push({ rule: 'raw_variable', rel, focus, where, message: `${b.name} = { ${b.body.trim().replace(/\s+/g, ' ')} }` }); continue; }
      if (b.name === 'has_country_flag' || b.name === 'has_global_flag') { const f = /flag\s*=\s*([A-Za-z0-9_@.]+)/.exec(b.body)?.[1]; if (!loc.has(f)) errors.push({ rule: 'raw_flag', rel, focus, where, message: `${b.name} = { flag = ${f} }` }); continue; }
      scan(b.body, ctx, rel, focus, where);
    }
    for (const m of own(body).matchAll(/\bhas_variable\s*=\s*([A-Za-z0-9_@.:]+)/g)) errors.push({ rule: 'raw_variable', rel, focus, where, message: `has_variable = ${m[1]}` });
  };
  return scan;
}

export function checkFocusTooltips(files, { triggers = scriptedTriggerNames(files), loc = locKeys(files), texts = locTexts(files) } = {}) {
  const errors = [];
  let blocksSeen = 0;
  const scan = makeScan(errors, triggers, loc, texts);
  for (const [rel, buf] of files) {
    if (!/^common\/national_focus\/.*\.txt$/.test(rel)) continue;
    for (const top of blocks(clean(buf))) {
      if (top.name !== 'focus_tree' && top.name !== 'shared_focus' && top.name !== 'joint_focus') continue;
      const focuses = top.name === 'focus_tree' ? blocks(top.body).filter(b => b.name === 'focus') : [top];
      for (const f of focuses) {
        const id = /\bid\s*=\s*([A-Za-z0-9_]+)/.exec(own(f.body))?.[1] ?? '?';
        for (const b of blocks(f.body)) if (b.name === 'available' || b.name === 'bypass') { blocksSeen++; scan(b.body, null, rel, id, b.name); }
      }
    }
  }
  return { errors, blocks: blocksSeen };
}

export function assertFocusTooltips(result) {
  if (!result.errors.length) return;
  const by = {}; for (const e of result.errors) by[e.rule] = (by[e.rule] ?? 0) + 1;
  throw new Error(`Focus conditions the player would see as identifiers: ${result.errors.length} (${Object.entries(by).map(([k, v]) => `${k} ${v}`).join(', ')})\n  ${result.errors.slice(0, 30).map(e => `${e.rel} ${e.focus} ${e.where}: ${e.rule} ${e.message}`).join('\n  ')}`);
}

// Decisions and missions (the interface audit's fault 2 carried past focuses, 23 November 2026): the game lists a decision's `available`
// block, a mission's too, in its tooltip, so the same rule holds there. modules/decision_conditions.mjs wraps them; this gate fails on any
// it missed, whichever module wrote the file. A scripted trigger whose whole body is custom_trigger_tooltip or hidden_trigger speaks for
// itself and passes.
export function selfWordedTriggers(files) {
  const worded = new Set();
  for (const [rel, buf] of files) if (/^common\/scripted_triggers\/.*\.txt$/.test(rel)) for (const b of blocks(clean(buf))) {
    const inner = blocks(b.body);
    if (b.name && inner.length && !own(b.body).replace(/\b(custom_trigger_tooltip|hidden_trigger)\s*=\s*/g, '').trim() && inner.every(x => SHIELDS.has(x.name))) worded.add(b.name);
  }
  return worded;
}
export function checkDecisionTooltips(files, { triggers = scriptedTriggerNames(files), loc = locKeys(files), texts = locTexts(files) } = {}) {
  const errors = [];
  const worded = selfWordedTriggers(files);
  const scan = makeScan(errors, new Set([...triggers].filter(t => !worded.has(t))), loc, texts);
  let blocksSeen = 0;
  for (const [rel, buf] of files) {
    if (!/^common\/decisions\/[^/]*\.txt$/.test(rel)) continue;
    for (const cat of blocks(clean(buf))) for (const d of blocks(cat.body)) for (const b of blocks(d.body)) if (b.name === 'available') { blocksSeen++; scan(b.body, null, rel, d.name, 'available'); }
  }
  return { errors, blocks: blocksSeen };
}
export function assertDecisionTooltips(result) {
  if (!result.errors.length) return;
  const by = {}; for (const e of result.errors) by[e.rule] = (by[e.rule] ?? 0) + 1;
  throw new Error(`Decision conditions the player would see as identifiers: ${result.errors.length} (${Object.entries(by).map(([k, v]) => `${k} ${v}`).join(', ')})\n  ${result.errors.slice(0, 30).map(e => `${e.rel} ${e.focus} ${e.where}: ${e.rule} ${e.message}`).join('\n  ')}`);
}

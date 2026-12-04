// Black powder at the start (owner decision K222, answer 24 of 21 November 2026: nobody holds guns when the game begins; black powder is
// a late, rare discovery). Over the staged tree, this check fails when the starting world holds any powder:
//   history_flag        a country history sets the powder flag zin_gunpowder
//   history_technology  a country history grants a powder technology (one that unlocks powder equipment or sub-units, or that only a
//                       powder realm may see)
//   start_template      a division template of history/units fields a powder sub-unit (one whose need names powder equipment)
//   start_stockpile     history/units puts powder equipment in a stockpile or on a production line
//   focus_handout ...   a focus, decision, event, scripted effect or on_action hands out powder before zin_gunpowder is set (below)
// The powder sets come from the staged files themselves: an equipment archetype is powder when its can_be_produced tests zin_gunpowder,
// so a new powder weapon is covered without editing this file.
import { parse } from '../lib/clausewitz.mjs';

const FLAG = 'zin_gunpowder';
const text = buf => (typeof buf === 'string' ? buf : buf.toString('utf8')).replace(/^﻿/, '');
// Top-level `key = { ... }` blocks of a script text, with the line they start on (comments stripped, braces balanced).
function blocks(src, depthWanted = 1) {
  const out = [];
  const s = src.replace(/#[^\n]*/g, '');
  let depth = 0, start = -1, name = null, line = 1, startLine = 1;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '\n') line++;
    if (c === '{') {
      if (depth === depthWanted - 1) { const m = /([A-Za-z0-9_.@:]+)\s*=\s*$/.exec(s.slice(Math.max(0, i - 120), i)); name = m ? m[1] : null; start = i; startLine = line; }
      depth++;
    } else if (c === '}') {
      depth--;
      if (depth === depthWanted - 1 && start >= 0) { out.push({ name, body: s.slice(start + 1, i), line: startLine }); start = -1; }
    }
  }
  return out;
}

export function powderSets(files) {
  const equipment = new Set(), subunits = new Set(), technologies = new Set();
  for (const [rel, buf] of files) {
    if (!/^common\/units\/equipment\/.*\.txt$/.test(rel)) continue;
    for (const top of blocks(text(buf))) for (const b of blocks(top.body)) {
      if (new RegExp(`can_be_produced\\s*=\\s*\\{[^}]*has_country_flag\\s*=\\s*${FLAG}\\b`).test(b.body)) equipment.add(b.name);
    }
  }
  // An equipment key is powder when it is a powder archetype or one of its variants (archetype = X, or the name X_<n>).
  const isPowderEquipment = key => equipment.has(key) || [...equipment].some(a => key.startsWith(`${a}_`));
  for (const [rel, buf] of files) {
    if (!/^common\/units\/equipment\/.*\.txt$/.test(rel)) continue;
    for (const top of blocks(text(buf))) for (const b of blocks(top.body)) {
      const m = /\barchetype\s*=\s*([A-Za-z0-9_]+)/.exec(b.body);
      if (m && equipment.has(m[1])) equipment.add(b.name);
    }
  }
  for (const [rel, buf] of files) {
    if (!/^common\/units\/[^/]+\.txt$/.test(rel)) continue;
    for (const top of blocks(text(buf))) for (const b of blocks(top.body)) {
      const need = /\bneed\s*=\s*\{([^}]*)\}/.exec(b.body);
      if (need && [...need[1].matchAll(/([A-Za-z0-9_]+)\s*=/g)].some(x => isPowderEquipment(x[1]))) subunits.add(b.name);
    }
  }
  for (const [rel, buf] of files) {
    if (!/^common\/technologies\/.*\.txt$/.test(rel)) continue;
    for (const top of blocks(text(buf))) for (const b of blocks(top.body)) {
      const eq = /enable_equipments\s*=\s*\{([^}]*)\}/.exec(b.body), su = /enable_subunits\s*=\s*\{([^}]*)\}/.exec(b.body);
      const names = [...(eq?.[1] ?? '').split(/\s+/), ...(su?.[1] ?? '').split(/\s+/)].filter(Boolean);
      const branch = /allow_branch\s*=\s*\{[\s\S]*?\n\t\t\}/.exec(b.body)?.[0] ?? '';
      if (names.some(n => isPowderEquipment(n) || subunits.has(n)) || branch.includes(FLAG)) technologies.add(b.name);
    }
  }
  return { equipment, subunits, technologies, isPowderEquipment };
}

export function checkStartPowder(files) {
  const sets = powderSets(files), errors = [];
  const at = (rel, src, idx) => src.slice(0, idx).split('\n').length;
  for (const [rel, buf] of files) {
    if (/^history\/countries\/.*\.txt$/.test(rel)) {
      const src = text(buf).replace(/#[^\n]*/g, '');
      for (const m of src.matchAll(new RegExp(`set_country_flag\\s*=\\s*${FLAG}\\b`, 'g'))) errors.push({ rule: 'history_flag', rel, line: at(rel, src, m.index), message: `sets ${FLAG}` });
      for (const b of blocks(src).filter(x => x.name === 'set_technology')) {
        for (const m of b.body.matchAll(/([A-Za-z0-9_]+)\s*=\s*1/g)) if (sets.technologies.has(m[1])) errors.push({ rule: 'history_technology', rel, line: b.line, message: `grants ${m[1]}` });
      }
    } else if (/^history\/units\/.*\.txt$/.test(rel)) {
      const src = text(buf).replace(/#[^\n]*/g, '');
      for (const t of blocks(src).filter(x => x.name === 'division_template')) {
        for (const m of t.body.matchAll(/([A-Za-z0-9_]+)\s*=\s*\{\s*x\s*=/g)) if (sets.subunits.has(m[1])) errors.push({ rule: 'start_template', rel, line: t.line, message: `template fields ${m[1]}` });
      }
      for (const m of src.matchAll(/(?:add_equipment_to_stockpile|add_equipment_production)\s*=\s*\{[\s\S]*?type\s*=\s*([A-Za-z0-9_]+)/g)) if (sets.isPowderEquipment(m[1])) errors.push({ rule: 'start_stockpile', rel, line: at(rel, src, m.index), message: `holds ${m[1]}` });
    }
  }
  errors.push(...checkHandouts(files, sets));
  return { errors, sets: { equipment: [...sets.equipment].sort(), subunits: [...sets.subunits].sort(), technologies: [...sets.technologies].sort() } };
}

// ------------------------------------------------------------------------------------------------- hand-outs during the game
// Nothing hands out powder before zin_gunpowder is set. A hand-out is the flag itself, a powder technology given by set_technology,
// powder equipment (type = ...), or a powder sub-unit in a division template, in an effect of a focus, decision, event, scripted effect
// or on_action. Each must sit under a powder guard: has_tech of a powder technology, has_country_flag = zin_gunpowder, or
// has_completed_focus of a guarded focus, at the top level (or under AND, custom_trigger_tooltip, hidden_trigger; never OR or NOT) of
// a focus's available, a decision's visible, available or allowed, an event's or option's trigger, or the limit of an enclosing if.
// A focus is also guarded when every alternative of one of its prerequisite groups is. An event is guarded when its trigger is, or
// when it is fired and every place that fires it is guarded. Scripted effects and on_actions must hold no hand-out at all.
//   focus_handout | decision_handout | event_handout | effect_handout
const EVENT_KEYS = ['country_event', 'news_event', 'state_event', 'unit_leader_event', 'operative_leader_event'];
const list = v => (Array.isArray(v) ? v : []);
const val = (entries, k) => list(entries).find(e => e.k === k)?.v;
const setsFlag = e => e.k === 'set_country_flag' && (e.v === FLAG || val(e.v, 'flag') === FLAG);

function checkHandouts(files, sets) {
  const kindOf = rel => (/^common\/national_focus\/.*\.txt$/.test(rel) ? 'focus' : /^common\/decisions\/[^/]+\.txt$/.test(rel) ? 'decision'
    : /^events\/.*\.txt$/.test(rel) ? 'event' : /^common\/(scripted_effects|on_actions)\/.*\.txt$/.test(rel) ? 'effect' : null);
  const parsed = [...files].filter(([rel]) => kindOf(rel)).map(([rel, buf]) => ({ rel, kind: kindOf(rel), top: parse(text(buf)) }));
  const focuses = new Map();
  for (const f of parsed.filter(x => x.kind === 'focus')) for (const e of f.top) {
    for (const x of e.k === 'focus_tree' ? list(e.v).filter(y => y.k === 'focus') : e.k === 'shared_focus' ? [e] : []) focuses.set(val(x.v, 'id'), { ...x, rel: f.rel });
  }
  const memo = new Map();
  const isGuard = entries => list(entries).some(e => (e.k === 'has_tech' && sets.technologies.has(e.v)) || (e.k === 'has_country_flag' && (e.v === FLAG || val(e.v, 'flag') === FLAG))
    || (e.k === 'has_completed_focus' && focusGuarded(e.v)) || (['AND', 'and', 'custom_trigger_tooltip', 'hidden_trigger'].includes(e.k) && isGuard(e.v)));
  function focusGuarded(id) {
    if (memo.has(id)) return memo.get(id);
    memo.set(id, false);
    const f = focuses.get(id);
    const ok = !!f && (isGuard(val(f.v, 'available')) || list(f.v).filter(x => x.k === 'prerequisite').some(p => {
      const alts = list(p.v).filter(x => x.k === 'focus').map(x => x.v);
      return alts.length > 0 && alts.every(focusGuarded);
    }));
    memo.set(id, ok);
    return ok;
  }
  const handouts = [], fires = [];
  // `guarded` is a function: an event's guard is known only once every place that fires it has been seen
  const walk = (entries, guarded, at) => {
    for (const e of list(entries)) {
      const what = setsFlag(e) ? `sets ${FLAG}`
        : e.k === 'set_technology' && list(e.v).some(x => sets.technologies.has(x.k)) ? 'grants a powder technology'
        : e.k === 'type' && sets.isPowderEquipment(e.v) ? `gives ${e.v}`
        : sets.subunits.has(e.k) ? `fields ${e.k}` : null;
      if (what) handouts.push({ ...at, line: e.line, what, guarded });
      if (EVENT_KEYS.includes(e.k)) { const id = Array.isArray(e.v) ? val(e.v, 'id') : e.v; if (id) fires.push({ id, guarded }); continue; }
      if (!Array.isArray(e.v) || ['limit', 'trigger', 'available', 'visible', 'allowed', 'ai_will_do', 'ai_chance'].includes(e.k)) continue;
      const own = (e.k === 'if' || e.k === 'else_if') && isGuard(val(e.v, 'limit'));
      walk(e.v, own ? () => true : guarded, at);
    }
  };
  for (const [id, f] of focuses) for (const k of ['completion_reward', 'select_effect']) walk(val(f.v, k), () => focusGuarded(id), { rule: 'focus_handout', rel: f.rel, owner: `focus ${id}` });
  for (const f of parsed.filter(x => x.kind === 'decision')) for (const cat of f.top) for (const d of list(cat.v).filter(x => Array.isArray(x.v))) {
    const g = isGuard(val(d.v, 'visible')) || isGuard(val(d.v, 'available')) || isGuard(val(d.v, 'allowed'));
    for (const k of ['complete_effect', 'remove_effect', 'timeout_effect']) walk(val(d.v, k), () => g, { rule: 'decision_handout', rel: f.rel, owner: `decision ${d.k}` });
  }
  const events = new Map();
  for (const f of parsed.filter(x => x.kind === 'event')) for (const e of f.top.filter(x => EVENT_KEYS.includes(x.k))) events.set(val(e.v, 'id'), { ...e, rel: f.rel });
  const eventGuarded = new Map([...events.keys()].map(id => [id, false]));
  for (const [id, ev] of events) {
    const own = () => isGuard(val(ev.v, 'trigger')) || eventGuarded.get(id);
    const at = { rule: 'event_handout', rel: ev.rel, owner: `event ${id}` };
    walk(val(ev.v, 'immediate'), own, at);
    for (const o of list(ev.v).filter(x => x.k === 'option')) { const og = isGuard(val(o.v, 'trigger')); walk(o.v, () => og || own(), at); }
  }
  for (const f of parsed.filter(x => x.kind === 'effect')) walk(f.top, () => false, { rule: 'effect_handout', rel: f.rel, owner: 'a scripted effect or on_action' });
  // events fire events: settle each event's guard to a fixed point
  for (let changed = true; changed;) {
    changed = false;
    for (const id of events.keys()) {
      const sites = fires.filter(s => s.id === id);
      const g = sites.length > 0 && sites.every(s => s.guarded());
      if (g !== eventGuarded.get(id)) { eventGuarded.set(id, g); changed = true; }
    }
  }
  return handouts.filter(h => !h.guarded()).map(h => ({ rule: h.rule, rel: h.rel, line: h.line, message: `${h.owner} ${h.what} without a powder guard` }));
}

export function assertStartPowder(result) {
  if (!result.errors.length) return;
  throw new Error(`Black powder at the start (K222): ${result.errors.length} problems\n  ${result.errors.slice(0, 20).map(e => `${e.rule} ${e.rel}:${e.line} ${e.message}`).join('\n  ')}`);
}

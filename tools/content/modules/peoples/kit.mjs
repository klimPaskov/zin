// The kit of the peoples' systems (docs/specs/04_mechanics/peoples/00_framework.md): one People object per people collects its constants,
// values, state values, ties, triggers, effects, decisions, missions, events, ideas, opinions and text; modules/peoples_systems.mjs writes
// them. Scope conventions of the generated script:
//   pulse      country scope THIS = the realm, ROOT = the world runner; event_target:zin_pp_self is the realm (saved by zin_pp_pulse)
//   decisions  ROOT = the realm; FROM = the target (a country, or a state for state_target decisions)
//   effects    each names its scope in its first comment line; arguments are temporary zin_arg_<name> (decision E1)
// Names: everything of a people is zin_pp_<key>_<name>; constants are constant:zin_pp.<key>_<name>; events are zin_pp_<key>.<n>.
import { blk, list, num } from '../../lib/mech_court_lib.mjs';

export const ge = (v, n) => `check_variable = { var = ${v} value = ${n} compare = greater_than_or_equals }`;
export const lt = (v, n) => `check_variable = { ${v} < ${n} }`;
export const gt = (v, n) => `check_variable = { ${v} > ${n} }`;
export const ifb = (cond, ...body) => `if = {\nlimit = {\n${cond}\n}\n${list(body)}\n}`;
export const not = c => `NOT = { ${c} }`;
export const OR = (...c) => `OR = {\n${list(c)}\n}`;
export const tip = key => `custom_effect_tooltip = ${key}`;
export const hidden = (...b) => `hidden_effect = {\n${list(b)}\n}`;
export const callv = (effect, value) => `set_temp_variable = { zin_arg_value = ${value} }\n${effect} = yes`;

export class People {
  constructor(key, { name, spec, folks }) {
    this.key = key; this.name = name; this.spec = spec; this.folks = folks ?? [key];
    this.constants = {}; this.values = []; this.stateValues = []; this.ties = [];
    this.triggers = {}; this.effects = {}; this.decisions = []; this.events = [];
    this.ideas = {}; this.opinions = {}; this.dynamic = {}; this.loc = {};
    this.pulseLines = []; this.startupLines = []; this.tickLines = []; this.hooks = []; this.tiedLines = []; this.startLate = [];
    this.cat = null; this.answers = null;
  }
  K(name) { return `zin_pp_${this.key}_${name}`; }
  c(name) { if (!(name in this.constants)) throw new Error(`${this.key}: constant ${name} is not defined`); return `constant:zin_pp.${this.key}_${name}`; }
  ev(n) { return `zin_pp_${this.key}.${n}`; }
  // A threshold of a value as a script constant (category zin_pp), so every tier and mark is tuned in common/script_constants/zin_pp.txt.
  tune(name, value) { if (!(name in this.constants)) this.constants[name] = value; return `constant:zin_pp.${this.key}_${name}`; }
  const(obj) { for (const [k, v] of Object.entries(obj)) { if (k in this.constants) throw new Error(`${this.key}: constant ${k} twice`); this.constants[k] = v; } return this; }
  text(obj) { Object.assign(this.loc, obj); return this; }
  trigger(name, body) { const n = this.K(name); if (this.triggers[n]) throw new Error(`${n} twice`); this.triggers[n] = body; return n; }
  effect(name, body) { const n = this.K(name); if (this.effects[n]) throw new Error(`${n} twice`); this.effects[n] = body; return n; }
  pulse(...lines) { this.pulseLines.push(...lines); return this; }
  startup(...lines) { this.startupLines.push(...lines); return this; }
  tick(...lines) { this.tickLines.push(...lines); return this; }
  hook(...names) { this.hooks.push(...names); return this; }
  // Lines run in the pulse of every realm (of any people) that carries this people's tie: THIS = the tied realm, var:<tie>_by its holder.
  onTied(tie, ...lines) { this.tiedLines.push({ tie: tie.var, lines }); return this; }

  // A country value 0..max with a dynamic modifier whose lines are coef x (value - centre), and tiers that set flags and run effects
  // when crossed upward (up) or downward (down). def: { id, name, desc, icon, start (constant name or number), max, centre, mods: { key: coef }, tiers: [{ at, up, down }] }
  value(def) {
    const v = this.K(def.id), mod = v;
    const max = def.max ?? 100;
    const mods = Object.entries(def.mods ?? {});
    this.values.push({ ...def, var: v, max, mods });
    this.dynamic[mod] = { name: def.name, desc: def.desc, icon: def.icon ?? 'generic', enable: 'always = yes', lines: mods.map(([k], i) => [k, `${v}_m${i + 1}`]) };
    this.effects[`${v}_refresh`] = list(`# Recomputes the modifier of ${def.name} and its tiers. Scope: the realm.`,
      mods.map(([, coef], i) => list(`set_variable = { ${v}_m${i + 1} = ${v} }`, def.centre ? `subtract_from_variable = { ${v}_m${i + 1} = ${num(def.centre)} }` : '', `multiply_variable = { ${v}_m${i + 1} = ${num(coef)} }`)),
      `if = { limit = { NOT = { has_dynamic_modifier = { modifier = ${mod} } } } add_dynamic_modifier = { modifier = ${mod} } }`,
      'force_update_dynamic_modifier = yes',
      (def.tiers ?? []).map(t => {
        const f = `${v}_t${t.at}`, k = this.tune(`${def.id}_tier_${t.at}`, t.at);
        return list('if = {', `limit = { NOT = { check_variable = { ${v} < ${k} } } NOT = { has_country_flag = ${f} } }`, `set_country_flag = ${f}`, t.up ?? '', '}',
          'else_if = {', `limit = { check_variable = { ${v} < ${k} } has_country_flag = ${f} }`, `clr_country_flag = ${f}`, t.down ?? '', '}');
      }));
    this.effects[`zin_pp_${this.key}_add_${def.id}`] = list(`# Adds zin_arg_value to ${def.name} (clamped 0 to ${max}) and refreshes it. Scope: the realm.`,
      `add_to_variable = { ${v} = zin_arg_value }`, `clamp_variable = { var = ${v} min = 0 max = ${max} }`, `${v}_refresh = yes`);
    const init = [`set_variable = { ${v} = ${typeof def.start === 'string' ? this.c(def.start) : num(def.start ?? 0)} }`, `${v}_refresh = yes`];
    if (def.startIf) this.startLate.push(ifb(def.startIf, ...init)); else this.startup(...init);
    this.hook(`zin_pp_${this.key}_add_${def.id}`);
    return { var: v, add: `zin_pp_${this.key}_add_${def.id}`, flag: at => `${v}_t${at}` };
  }

  // A state value 0..100 with a state dynamic modifier (lines coef x value). The add effect works on any state (own or foreign);
  // def: { id, name, desc, icon, mods: { key: coef }, flagAt: [n...] (state flags zin_pp_<k>_<id>_<n> kept in step with the value) }
  stateValue(def) {
    const v = this.K(def.id), mod = `${v}_state`;
    const mods = Object.entries(def.mods ?? {});
    this.stateValues.push({ ...def, var: v, mods });
    this.dynamic[mod] = { name: def.name, desc: def.desc, icon: def.icon ?? 'generic', enable: 'always = yes', lines: mods.map(([k], i) => [k, `${v}_m${i + 1}`]), state: true };
    const flags = (def.flagAt ?? []).map(n => ifb(`NOT = { check_variable = { ${v} < ${this.tune(`${def.id}_mark_${n}`, n)} } }`, `set_state_flag = ${v}_${n}`) + `\nelse = { clr_state_flag = ${v}_${n} }`);
    this.effects[`zin_pp_${this.key}_state_add_${def.id}`] = list(`# Adds zin_arg_value to ${def.name} on THIS state (clamped 0 to 100) and refreshes its modifier. Scope: a state.`,
      `if = { limit = { NOT = { has_variable = ${v} } } set_variable = { ${v} = 0 } }`,
      `add_to_variable = { ${v} = zin_arg_value }`, 'clamp_variable = { var = ' + v + ' min = 0 max = 100 }',
      mods.map(([, coef], i) => list(`set_variable = { ${v}_m${i + 1} = ${v} }`, `multiply_variable = { ${v}_m${i + 1} = ${num(coef)} }`)),
      ifb(`${gt(v, 0)}\nNOT = { has_dynamic_modifier = { modifier = ${mod} } }`, `add_dynamic_modifier = { modifier = ${mod} }`),
      `else_if = {\nlimit = { ${lt(v, 0.01)} has_dynamic_modifier = { modifier = ${mod} } }\nremove_dynamic_modifier = { modifier = ${mod} }\n}`,
      flags, 'force_update_dynamic_modifier = yes');
    this.hook(`zin_pp_${this.key}_state_add_${def.id}`);
    return { var: v, add: `zin_pp_${this.key}_state_add_${def.id}`, flag: n => `${v}_${n}` };
  }

  // A tie on another realm: zin_pp_<k>_<id> (0..100) with the holder zin_pp_<k>_<id>_by. The add effect runs in the holder's scope with
  // the tied realm in event_target:zin_pp_realm; a realm carries one holder per tie (a new holder replaces the old).
  tie(def) {
    const v = this.K(def.id);
    this.ties.push({ ...def, var: v });
    this.effects[`zin_pp_${this.key}_tie_${def.id}`] = list(`# Adds zin_arg_value to ${def.name} on event_target:zin_pp_realm, held by THIS. Scope: the holder.`,
      'event_target:zin_pp_realm = {',
      `if = {\nlimit = {\nOR = {\nNOT = { has_variable = ${v}_by }\nNOT = { var:${v}_by = { tag = PREV.PREV } }\n}\n}\nset_variable = { ${v} = 0 }\nset_variable = { ${v}_by = PREV }\n}`,
      `add_to_variable = { ${v} = zin_arg_value }`, `clamp_variable = { var = ${v} min = 0 max = 100 }`,
      `if = { limit = { ${lt(v, 0.01)} } clear_variable = ${v} clear_variable = ${v}_by }`, '}');
    this.hook(`zin_pp_${this.key}_tie_${def.id}`);
    const held = `has_variable = ${v}_by\nvar:${v}_by = { tag = ROOT }`;
    return { var: v, add: `zin_pp_${this.key}_tie_${def.id}`, heldByRoot: held };
  }

  category(def) { this.cat = def; return this; }
  // A decision of the people's category. Fields as writeDecision, plus targetArray, mission ({ days, timeout, activation }), isGood.
  decision(def) { this.decisions.push({ ...def, id: this.K(def.id) }); return this.K(def.id); }
  event(def) { this.events.push(def); return this.ev(def.id); }
  idea(id, def) { this.ideas[this.K(id)] = def; return this.K(id); }
  opinion(id, def) { this.opinions[this.K(id)] = def; return this.K(id); }
  dyn(id, def) { this.dynamic[this.K(id)] = def; return this.K(id); }
  // The answer the living give (a second category, visible to realms that carry the people's mark on their land).
  answer(def) { this.answers = def; return this; }

  // A border war over event_target:zin_pp_state from event_target:zin_pp_from; the attacker gets this people's events on win, loss and cancel
  // and the defender the common ones (zin_pp_common.30 to .32). Scope: the attacking realm.
  borderWar(name, { modifier, dig = 1, win, lose, cancel, provinces = 4, days = 30 }) {
    return this.effect(name, list(`# A border war of ${this.name} over event_target:zin_pp_state from event_target:zin_pp_from. Scope: the attacker.`,
      `set_country_flag = { flag = zin_pp_bw_attacker days = 400 }`,
      'start_border_war = {', 'change_state_after_war = yes', `combat_width = 60`, `minimum_duration_in_days = ${days}`,
      'attacker = {', 'state = event_target:zin_pp_from', `num_provinces = ${provinces}`, `on_win = ${win}`, `on_lose = ${lose}`, `on_cancel = ${cancel}`,
      `modifier = ${num(modifier)}`, `dig_in_factor = ${num(dig)}`, '}',
      'defender = {', 'state = event_target:zin_pp_state', `num_provinces = ${provinces}`, 'on_win = zin_pp_common.30', 'on_lose = zin_pp_common.31', 'on_cancel = zin_pp_common.32', '}', '}'));
  }
}

// The decision writer of the systems (the shape of lib/mech_court_lib.mjs writeDecision, with target arrays and missions).
export function writePeopleDecision(d, loc, sprites) {
  loc.set(d.id, d.title);
  if (d.desc) loc.set(`${d.id}_desc`, d.desc);
  const out = [];
  const icon = `zin_pp_${d.icon}`;
  out.push(`icon = ${icon}`);
  sprites.use(`GFX_decision_${icon}`, d.icon);
  out.push(blk('allowed', d.allowed ?? 'always = yes'));
  if (d.stateTarget) out.push('state_target = yes');
  if (d.rootTrigger) out.push(blk('target_root_trigger', d.rootTrigger));
  if (d.targetArray) out.push(`target_array = ${/[.]/.test(d.targetArray) || ['controlled_states', 'owned_states', 'core_states'].includes(d.targetArray) ? d.targetArray : `ROOT.${d.targetArray}`}`);
  if (d.targets) out.push(`targets = { ${d.targets.join(' ')} }`);
  if (d.target) out.push(blk('target_trigger', d.target));
  if (d.stateTarget) out.push('on_map_mode = map_and_decisions_view');
  if (d.visible) out.push(blk('visible', d.visible));
  if (d.mission) {
    out.push(blk('activation', d.mission.activation ?? 'always = no'));
    out.push(`days_mission_timeout = ${d.mission.days}`);
    out.push(`is_good = ${d.mission.good ? 'yes' : 'no'}`);
  }
  if (d.available) out.push(blk('available', d.available));
  if (d.cost !== undefined) out.push(`cost = ${typeof d.cost === 'number' ? num(d.cost) : d.cost}`);
  if (d.costTrigger) { out.push(blk('custom_cost_trigger', d.costTrigger)); loc.set(`${d.id}_cost_tt`, d.costText); out.push(`custom_cost_text = ${d.id}_cost_tt`); }
  if (d.days) out.push(`days_remove = ${d.days}`);
  if (d.cooldown) out.push(`days_re_enable = ${d.cooldown}`);
  if (d.once) out.push('fire_only_once = yes');
  if (d.cancel) out.push(blk('cancel_trigger', d.cancel));
  if (d.effect) out.push(blk('complete_effect', d.effect));
  if (d.remove) out.push(blk('remove_effect', d.remove));
  if (d.mission?.timeout) out.push(blk('timeout_effect', d.mission.timeout));
  out.push(d.ai === undefined ? 'ai_will_do = {\n\tbase = 0\n}' : blk('ai_will_do', d.ai));
  return blk(d.id, out.join('\n'));
}

// The conditions of an available block in plain words (CLAUDE.md section 2 rule 7; checks/focus_tooltips.mjs): every raw value check, flag
// and scripted trigger of the systems goes inside one custom_trigger_tooltip whose text says what it asks; the engine's own conditions
// (has_war, num_subjects, is_in_faction, has_manpower and the like) stay outside, worded by the game.
export const FLAG_WORDS = {
  zin_war_of_last_crowns: 'The War of the Last Crowns has begun',
  zin_waking_1: 'The dead of the black north have woken',
  zin_cold_winter_season: 'The deep winter holds the Cold Lands',
  zin_pp_demons_favoured: 'We hold the favour of Ulgoch',
  zin_pp_dwarves_deep_awake: 'Something has woken in the deep',
  zin_pp_dwarves_road_leader: 'We lead the Stone Road',
};
export const FLAG_NOT = {
  zin_pp_dwarves_deep_awake: 'The deep is quiet again',
  zin_war_of_last_crowns: 'The War of the Last Crowns has not begun',
};
export function explainAvailable(text, names, key, loc) {
  const lines = splitTop(text);
  const words = [], kept = [], wrapped = [];
  for (const l of lines) {
    const w = phrase(l, names);
    if (w === null) kept.push(l);
    else { words.push(w); wrapped.push(l); }
  }
  if (!wrapped.length) return text;
  loc.set(key, words.join('; ') + '.');
  return [`custom_trigger_tooltip = {\ntooltip = ${key}\n${wrapped.join('\n')}\n}`, ...kept].join('\n');
}
function splitTop(text) {
  const out = []; let depth = 0, cur = '';
  for (const ch of String(text)) {
    if (ch === '{') depth++;
    if (ch === '}') depth--;
    if (ch === '\n' && depth === 0) { if (cur.trim()) out.push(cur.trim()); cur = ''; continue; }
    cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function phrase(l, names) {
  let m;
  if ((m = /^check_variable = \{ var = ([a-z0-9_]+) value = ([0-9.]+) compare = greater_than_or_equals \}$/.exec(l)) && names[m[1]]) return `${names[m[1]]} is at least ${m[2]}`;
  if ((m = /^check_variable = \{ ([a-z0-9_]+) < ([0-9.]+) \}$/.exec(l)) && names[m[1]]) return `${names[m[1]]} is below ${m[2]}`;
  if ((m = /^check_variable = \{ ([a-z0-9_]+) > ([0-9.]+) \}$/.exec(l)) && names[m[1]]) return `${names[m[1]]} is above ${m[2]}`;
  if ((m = /^has_(?:global|country)_flag = ([a-z0-9_]+)$/.exec(l)) && FLAG_WORDS[m[1]]) return FLAG_WORDS[m[1]];
  if ((m = /^NOT = \{ has_(?:global|country)_flag = ([a-z0-9_]+) \}$/.exec(l)) && FLAG_NOT[m[1]]) return FLAG_NOT[m[1]];
  if (l === 'zin_pp_open_course = yes') return 'The course of the age is free (not the historical path)';
  if ((m = /^OR = \{([\s\S]*)\}$/.exec(l))) {
    const parts = splitTop(m[1]).map(x => phrase(x, names));
    if (parts.length && parts.every(x => x !== null)) return parts.join(', or ');
  }
  return null;
}

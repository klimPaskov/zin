// Unowned states (the lead's ruling of 22 November 2026, for roster v2's wild land): an effect that runs on a state without an owner can
// crash the game or silently misfire (.claude/skills/hoi4-map-states, "a state with no owner"). Over the script files of a tree (common/,
// events/), this check finds the places that can reach an unowned state unguarded:
//   iterator   an effect-scope iterator over states (every_state, random_state, every_neighbor_state, random_neighbor_state). It passes when
//              its limit tests the state's owner or controller (owner = { ... }, controller = { ... }, is_owned_by, is_controlled_by,
//              is_owned_and_controlled_by, is_fully_controlled_by, owner = { exists = yes }; scripted triggers are expanded, tests under NOT do not count),
//              when the limit names fixed states (state = N, or a site or region trigger made of them) and none of them is unowned on the
//              given map, or when the body only keeps book (variables, flags, event targets). Triggers (any_state, all_state) only read.
//   state_id   a state-id effect block (`123 = { ... }`) without an owner test inside, or a state target (transfer_state = 123, set_capital,
//              add_state_core, add_state_claim, ...) aimed at a state the given map leaves unowned.
//   owner_scope  an owner = { ... } or controller = { ... } scope in the limit of a state iterator (effect or trigger) that can reach a
//              state with no owner at run time: a state whose history gives none, or an impassable state (force_link_ownership_to; the
//              Linux run of 22 November 2026 logged "owner: invalid event target" for each of the five impassable far-northwest states and
//              "controller: invalid event target" for each of the 52 impassable Cold Lands ones). Such a scope logs that error on every
//              evaluation, owner = { exists = yes } included, so it must come after a test that rules those states out without opening the
//              scope: impassable = no for impassable states, a positive is_owned_by, is_controlled_by, is_owned_and_controlled_by or
//              is_fully_controlled_by, zin_state_has_owner or zin_state_has_controller (modules/state_owner.mjs) for both kinds (scripted
//              triggers are expanded in order; a test under OR or NOT guards nothing). The limit of a collection's operators
//              (common/collections/) is read the same way, as a filter over states that can reach every state: a named collection of
//              regions logged "controller: invalid event target" 420 times in the Linux run of 22 November 2026.
//   checkUnownedStates(files, unowned, impassable)  files: Map(relative path -> text or Buffer); unowned: Set of state ids without an
//              owner; impassable (optional): Set of impassable state ids (impassableFromHistories)
//   assertUnownedStates(result)         throws when a problem remains
const SCRIPT = /^(common|events)\/.*\.txt$/;
const COLLECTIONS = /^common\/collections\/.*\.txt$/;
const TRIGGER_FILES = /^common\/scripted_triggers\/.*\.txt$/;
const ITERATORS = /^(every_state|random_state|every_neighbor_state|random_neighbor_state)$/;
const GUARD = /\b(owner\s*=\s*\{|controller\s*=\s*\{|owner\s*=\s*[A-Za-z0-9_:.@]+|controller\s*=\s*[A-Za-z0-9_:.@]+|is_owned_by|is_controlled_by|is_owned_and_controlled_by|is_fully_controlled_by|zin_state_has_owner|zin_state_has_controller)/;
// blocks whose body is read as a trigger: an iterator inside them only reads
const TRIGGER_BLOCKS = /^(limit|trigger|allow|available|visible|potential|bypass|cancel_trigger|is_good|complete_effect_trigger|can_be_produced|ai_will_do|modifier|ai_chance|mean_time_to_happen|any_[a-z_]+|all_[a-z_]+|count_triggers|OR|AND|NOT|if_trigger|custom_trigger_tooltip|target_trigger|activation|remove_trigger|cancel_if_not_visible|on_cancel_trigger)$/;
const STATE_TARGETS = /\b(transfer_state|set_capital|add_state_core|remove_state_core|add_state_claim|remove_state_claim|set_state_owner|set_state_controller)\s*=\s*(\d+)\b/g;
// effects that only keep book: they touch no state property the engine resolves through an owner
const BOOK_BLOCKS = /\b(set_variable|add_to_variable|subtract_from_variable|multiply_variable|divide_variable|clamp_variable|set_temp_variable|add_to_temp_variable|subtract_from_temp_variable|multiply_temp_variable|clear_variable|add_to_array|remove_from_array|add_to_temp_array|clear_array)\s*=\s*\{[^{}]*\}/g;
const BOOK_KEYS = /^(set_state_flag|clr_state_flag|set_global_flag|clr_global_flag|save_event_target_as|save_global_event_target_as|clear_variable|if|else|else_if|log)$/;

const text = buf => (typeof buf === 'string' ? buf : buf.toString('utf8')).replace(/^﻿/, '').replace(/#[^\n]*/g, '');

// Walk every `key = { ... }` block with its parents.
function walk(src, visit) {
  const stack = [];
  let line = 1;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (c === '\n') line++;
    else if (c === '{') {
      const m = /([A-Za-z0-9_.@:-]+)\s*=\s*$/.exec(src.slice(Math.max(0, i - 120), i));
      stack.push({ name: m ? m[1] : null, start: i, line });
    } else if (c === '}') {
      const b = stack.pop();
      if (b) visit(b, src.slice(b.start + 1, i), stack);
    }
  }
}

// the top-level items of a body: [{ key, value }] where value is a string or { block: text }
function items(body) {
  const out = [];
  const re = /([A-Za-z0-9_.@:^-]+)\s*(=|<|>)\s*/g;
  let i = 0;
  while (i < body.length) {
    re.lastIndex = i;
    const m = re.exec(body);
    if (!m) break;
    let j = m.index + m[0].length;
    if (body[j] === '{') {
      let d = 0, k = j;
      for (; k < body.length; k++) { if (body[k] === '{') d++; else if (body[k] === '}' && --d === 0) break; }
      out.push({ key: m[1], value: { block: body.slice(j + 1, k) } });
      i = k + 1;
    } else {
      const v = /^("[^"]*"|[^\s{}]+)/.exec(body.slice(j));
      out.push({ key: m[1], value: v ? v[1] : '' });
      i = j + (v ? v[0].length : 1);
    }
  }
  return out;
}

const limitOf = body => items(body).find(x => x.key === 'limit' && typeof x.value === 'object')?.value.block ?? '';

function makeTriggers(files) {
  const bodies = new Map();
  for (const [rel, buf] of files) {
    if (!TRIGGER_FILES.test(rel)) continue;
    for (const it of items(text(buf))) if (typeof it.value === 'object') bodies.set(it.key, it.value.block);
  }
  const guardMemo = new Map(), statesMemo = new Map();
  // does a trigger body test owner or controller outside NOT?
  function guards(body, depth = 0) {
    for (const it of items(body)) {
      if (it.key === 'NOT') continue;
      if (typeof it.value === 'object') {
        if (/^(owner|controller)$/.test(it.key)) return true;
        if (/^(OR|AND|if|else|else_if|hidden_trigger|custom_trigger_tooltip)$/.test(it.key) && guards(it.value.block, depth)) return true;
      } else {
        if (/^(owner|controller|is_owned_by|is_controlled_by|is_owned_and_controlled_by|is_fully_controlled_by)$/.test(it.key)) return true;
        if (OWNER_TRIGGERS.test(it.key) && it.value === 'yes') return true;
        if (it.value === 'yes' && bodies.has(it.key) && depth < 6) {
          if (!guardMemo.has(it.key)) { guardMemo.set(it.key, false); guardMemo.set(it.key, guards(bodies.get(it.key), depth + 1)); }
          if (guardMemo.get(it.key)) return true;
        }
      }
    }
    return false;
  }
  // the fixed states a trigger body allows (a set), or null when it is not made of state = N
  function states(body, mode = 'and', depth = 0) {
    const sets = [];
    for (const it of items(body)) {
      let s = null;
      if (it.key === 'state' && /^\d+$/.test(it.value)) s = new Set([Number(it.value)]);
      else if (it.key === 'OR' && typeof it.value === 'object') s = states(it.value.block, 'or', depth);
      else if (it.key === 'AND' && typeof it.value === 'object') s = states(it.value.block, 'and', depth);
      else if (it.value === 'yes' && bodies.has(it.key) && depth < 6) {
        if (!statesMemo.has(it.key)) { statesMemo.set(it.key, null); statesMemo.set(it.key, states(bodies.get(it.key), 'and', depth + 1)); }
        s = statesMemo.get(it.key);
      }
      if (mode === 'or' && s === null) return null;
      if (s) sets.push(s);
    }
    if (!sets.length) return null;
    if (mode === 'or') return new Set(sets.flatMap(s => [...s]));
    return sets.reduce((a, b) => new Set([...a].filter(x => b.has(x))));
  }
  return { guards, states, bodies };
}

// Logic blocks whose items are read in order as one AND (the flags they set hold after them), and blocks read on their own.
const AND_BLOCKS = /^(AND|hidden_trigger|custom_trigger_tooltip)$/;
const OWN_BLOCKS = /^(OR|NOT|NOR|NAND|if|else|else_if|count_triggers)$/;
const POSITIVE = /^(is_owned_by|is_controlled_by|is_owned_and_controlled_by|is_fully_controlled_by)$/;
// the owner tests of modules/state_owner.mjs: impassable = no, then any_country only on a wild state
const OWNER_TRIGGERS = /^(zin_state_has_owner|zin_state_has_controller)$/;
// The owner or controller scopes a limit opens before the states it can reach are ruled out. reach: { impassable, unowned } (can the
// iterator reach such a state); flags: { impassable, owned } (ruled out so far). Returns the scope names opened too early.
function earlyScopes(body, reach, T, flags = { impassable: false, owned: false }, depth = 0, out = []) {
  for (const it of items(body)) {
    if (typeof it.value === 'object') {
      if (/^(owner|controller)$/.test(it.key)) {
        if ((reach.impassable && !flags.impassable) || (reach.unowned && !flags.owned)) out.push(it.key);
        flags.impassable = flags.owned = true;
      } else if (AND_BLOCKS.test(it.key)) earlyScopes(it.value.block, reach, T, flags, depth, out);
      else if (OWN_BLOCKS.test(it.key)) earlyScopes(it.value.block, reach, T, { ...flags }, depth, out);
    } else if (it.key === 'impassable' && it.value === 'no') flags.impassable = true;
    else if (POSITIVE.test(it.key) || (OWNER_TRIGGERS.test(it.key) && it.value === 'yes')) flags.impassable = flags.owned = true;
    else if (it.value === 'yes' && T.bodies.has(it.key) && depth < 6) earlyScopes(T.bodies.get(it.key), reach, T, flags, depth + 1, out);
  }
  return out;
}
const SCOPE_ITERATORS = /^(every_state|random_state|every_neighbor_state|random_neighbor_state|any_state|all_state|any_neighbor_state|all_neighbor_state)$/;

// the body only keeps book: variables, flags, event targets
function bookOnly(body) {
  let rest = body;
  for (const it of items(body)) if (it.key === 'limit') rest = rest.replace(/\blimit\s*=\s*\{/, 'limit_done = {');
  rest = rest.replace(BOOK_BLOCKS, ' ');
  const strip = b => items(b).every(it => {
    if (it.key === 'limit_done' || it.key === 'limit') return true;
    if (!BOOK_KEYS.test(it.key)) return false;
    return typeof it.value === 'object' ? strip(it.value.block.replace(BOOK_BLOCKS, ' ')) : true;
  });
  return strip(rest);
}

export function checkUnownedStates(files, unowned, impassable = new Set()) {
  const T = makeTriggers(files);
  const problems = [];
  let iterators = 0, guarded = 0, fixed = 0, book = 0, scoped = 0;
  for (const [rel, buf] of files) {
    if (!SCRIPT.test(rel) || TRIGGER_FILES.test(rel)) continue;
    const src = text(buf);
    walk(src, (b, body, parents) => {
      const inTrigger = parents.some(p => p.name && TRIGGER_BLOCKS.test(p.name));
      // a collection's limit filters states that may have no owner or controller (it reaches the whole map)
      if (COLLECTIONS.test(rel) && b.name === 'limit' && parents.length && parents[parents.length - 1].name === 'operators') {
        const reach = { impassable: impassable.size > 0, unowned: unowned.size > 0 };
        const early = (reach.impassable || reach.unowned) ? earlyScopes(body, reach, T) : [];
        if (early.length) {
          scoped++;
          problems.push({ kind: 'owner_scope', file: rel, line: b.line, message: `${rel}:${b.line}: a collection limit opens ${[...new Set(early)].join(' and ')} = { ... } before ruling out the states with no owner or controller (zin_state_has_owner, zin_state_has_controller or a positive is_owned_by or is_controlled_by first)` });
        }
      }
      if (b.name && SCOPE_ITERATORS.test(b.name)) {
        // a trigger iterator's own body is its condition; an effect iterator's condition is its limit
        const cond = /^(any|all)_/.test(b.name) ? body : limitOf(body);
        const named = /neighbor/.test(b.name) ? null : T.states(cond);
        const reach = named ? { impassable: [...named].some(s => impassable.has(s)), unowned: [...named].some(s => unowned.has(s)) } : { impassable: impassable.size > 0, unowned: unowned.size > 0 };
        const early = (reach.impassable || reach.unowned) ? earlyScopes(cond, reach, T) : [];
        if (early.length) {
          scoped++;
          const kinds = [reach.impassable && 'impassable', reach.unowned && 'unowned'].filter(Boolean).join(' and ');
          problems.push({ kind: 'owner_scope', file: rel, line: b.line, message: `${rel}:${b.line}: ${b.name} opens ${[...new Set(early)].join(' and ')} = { ... } before ruling out the ${kinds} states it can reach (impassable = no where only impassable states are reached, else zin_state_has_owner, zin_state_has_controller or a positive is_owned_by or is_controlled_by first)` });
        }
      }
      if (b.name && ITERATORS.test(b.name) && !inTrigger) {
        iterators++;
        const limit = limitOf(body);
        const named = /neighbor/.test(b.name) ? null : T.states(limit);
        if (T.guards(limit)) guarded++;
        else if (bookOnly(body)) book++;
        else if (named) {
          const bad = [...named].filter(s => unowned.has(s)).sort((x, y) => x - y);
          if (!bad.length) fixed++;
          else problems.push({ kind: 'iterator', file: rel, line: b.line, states: bad, message: `${rel}:${b.line}: ${b.name} reaches unowned state${bad.length > 1 ? 's' : ''} ${bad.slice(0, 8).join(', ')}${bad.length > 8 ? ` and ${bad.length - 8} more` : ''} without an owner test` });
        } else problems.push({ kind: 'iterator', file: rel, line: b.line, message: `${rel}:${b.line}: ${b.name} without an owner or controller test in its limit` });
      }
      if (b.name && /^\d+$/.test(b.name) && unowned.has(Number(b.name)) && !inTrigger && parents.length && !GUARD.test(body) && !bookOnly(body)) {
        problems.push({ kind: 'state_id', file: rel, line: b.line, states: [Number(b.name)], message: `${rel}:${b.line}: effects on state ${b.name}, which has no owner` });
      }
    });
    let m; STATE_TARGETS.lastIndex = 0;
    while ((m = STATE_TARGETS.exec(src))) {
      if (unowned.has(Number(m[2]))) { const line = src.slice(0, m.index).split('\n').length; problems.push({ kind: 'state_id', file: rel, line, states: [Number(m[2])], message: `${rel}:${line}: ${m[1]} = ${m[2]}, a state without an owner` }); }
    }
  }
  return { iterators, guarded, fixed, book, scoped, problems };
}

// the ids of the states whose history gives no owner, from files: Map(relative path -> text or Buffer) holding history/states/*.txt
export function unownedFromHistories(files) {
  const ids = new Set();
  for (const [rel, buf] of files) {
    if (!/^history\/states\/.*\.txt$/.test(rel)) continue;
    const s = text(buf);
    const id = /\bid\s*=\s*(\d+)/.exec(s);
    if (id && !/\bowner\s*=/.test(s)) ids.add(Number(id[1]));
  }
  return ids;
}

// the ids of the impassable states (impassable = yes; the engine leaves them without an owner at run time)
export function impassableFromHistories(files) {
  const ids = new Set();
  for (const [rel, buf] of files) {
    if (!/^history\/states\/.*\.txt$/.test(rel)) continue;
    const s = text(buf);
    const id = /\bid\s*=\s*(\d+)/.exec(s);
    if (id && /\bimpassable\s*=\s*yes\b/.test(s)) ids.add(Number(id[1]));
  }
  return ids;
}

export function assertUnownedStates(result) {
  if (!result.problems.length) return;
  throw new Error(`unowned states: ${result.problems.length} places can run effects on a state without an owner:\n  ${result.problems.slice(0, 40).map(p => p.message).join('\n  ')}${result.problems.length > 40 ? `\n  and ${result.problems.length - 40} more` : ''}`);
}

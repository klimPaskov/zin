// One balance of power for a reworked major tree, from data (the K189 reworks: Coldor's Frost-Hall first; the Warden's Council of
// Mirolon has the same shape). Installed documentation: common/bop (vanilla precedent common/bop/SWI.txt), effects set_power_balance
// and add_power_balance_value, trigger power_balance_value and has_power_balance.
//
//   reworkBop(C) -> { bop: text, triggers: [blk], effects: [blk], loc: {} }
//   C = { id, category, start, prefix, push: { tool, focus_small, focus_large, focus_jump },
//         left: { key, id, art, name }, right: { key, id, art, name },
//         ranges: [{ id, key, side: 'left' | 'right' | null, min, max, modifier, name }], name, desc }
// The ranges cover -1 to 1 without gap or overlap; the one with side null is the centre. Written for the BoP's country:
//   triggers  <prefix>_<range key> (that range), <prefix>_<left key> and <prefix>_<right key> (any range of that side), <prefix>_centre
//   effects   <prefix>_open (sets the start value once), <prefix>_<left key>_<size>, <prefix>_<right key>_<size> and
//             <prefix>_centre_<size> for each push size (a centre push moves toward 0 and stops there)
import { blk, list, num } from './mech_court_lib.mjs';

export function reworkBop(C) {
  const rs = [...C.ranges].sort((a, b) => a.min - b.min);
  for (let i = 1; i < rs.length; i++) if (rs[i].min !== rs[i - 1].max) throw new Error(`${C.id}: range ${rs[i].id} does not start where ${rs[i - 1].id} ends`);
  if (rs[0].min !== -1 || rs.at(-1).max !== 1) throw new Error(`${C.id}: the ranges must cover -1 to 1`);
  const centre = rs.filter(r => r.side === null);
  if (centre.length !== 1) throw new Error(`${C.id}: exactly one centre range`);
  const mod = m => blk('modifier', Object.entries(m ?? {}).map(([k, v]) => `${k} = ${num(v)}`).join('\n'));
  const range = r => blk('range', list(`id = ${r.id}`, `min = ${num(r.min)}`, `max = ${num(r.max)}`, mod(r.modifier)));
  const side = s => blk('side', list(`id = ${C[s].id}`, `icon = GFX_idea_zin_${C[s].art}`, ...rs.filter(r => r.side === s).map(range)));
  const bop = blk(C.id, list(`initial_value = ${num(C.start)}`, `left_side = ${C.left.id}`, `right_side = ${C.right.id}`, `decision_category = ${C.category}`,
    range(centre[0]), side('left'), side('right')));

  const triggers = [], effects = [], loc = {};
  const tr = (id, comment, ...body) => triggers.push(blk(id, list(`# ${comment}`, ...body)));
  const fx = (id, comment, ...body) => effects.push(blk(id, list(`# ${comment}`, ...body)));
  const has = `has_power_balance = { id = ${C.id} }`;
  const inRange = r => list(`power_balance_value = { id = ${C.id} value > ${num(r.min - 0.0001)} }`, `power_balance_value = { id = ${C.id} value < ${num(r.max + 0.0001)} }`);
  const anyOf = list => (list.length === 1 ? inRange(list[0]) : blk('OR', list.map(r => blk('AND', inRange(r))).join('\n')));
  for (const r of rs) tr(`${C.prefix}_${r.key}`, `${C.name} stands in ${r.name}.`, has, inRange(r));
  tr(`${C.prefix}_${C.left.key}`, `${C.name} leans to ${C.left.name}.`, has, anyOf(rs.filter(r => r.side === 'left')));
  tr(`${C.prefix}_${C.right.key}`, `${C.name} leans to ${C.right.name}.`, has, anyOf(rs.filter(r => r.side === 'right')));
  tr(`${C.prefix}_centre`, `${C.name} stands in ${centre[0].name}.`, has, inRange(centre[0]));

  fx(`${C.prefix}_open`, `${C.name} opens at ${C.start}.`, blk('if', list(blk('limit', `NOT = { ${has} }`), `set_power_balance = { id = ${C.id} set_value = ${num(C.start)} }`)));
  for (const [size, v] of Object.entries(C.push)) {
    fx(`${C.prefix}_${C.left.key}_${size}`, `A push toward ${C.left.name}.`, blk('if', list(blk('limit', has), `add_power_balance_value = { id = ${C.id} value = ${num(-v)} tooltip_side = ${C.left.id} }`)));
    fx(`${C.prefix}_${C.right.key}_${size}`, `A push toward ${C.right.name}.`, blk('if', list(blk('limit', has), `add_power_balance_value = { id = ${C.id} value = ${num(v)} tooltip_side = ${C.right.id} }`)));
    fx(`${C.prefix}_centre_${size}`, `A push toward ${centre[0].name}, stopping at the centre.`,
      blk('if', list(blk('limit', `power_balance_value = { id = ${C.id} value < ${num(-v)} }`), `add_power_balance_value = { id = ${C.id} value = ${num(v)} }`)),
      blk('else_if', list(blk('limit', `power_balance_value = { id = ${C.id} value > ${num(v)} }`), `add_power_balance_value = { id = ${C.id} value = ${num(-v)} }`)),
      blk('else_if', list(blk('limit', has), `set_power_balance = { id = ${C.id} set_value = 0 }`)));
  }
  Object.assign(loc, { [C.id]: C.name, [`${C.id}_desc`]: C.desc, [C.left.id]: C.left.name, [C.right.id]: C.right.name });
  for (const r of rs) loc[r.id] = r.name;
  return { bop, triggers, effects, loc };
}

// The Waking's invariants (docs/specs/04_mechanics/the_waking.md; owner answers 25 and 49 of 21 November 2026). Over the staged tree,
// this check fails when:
//   thresholds      the stage thresholds of common/script_constants/zin_waking.txt do not rise strictly
//   bound           Umbravel can rise without the Waking (zin_zol_can_rise does not read zin_waking_1), or its start does not forbid war
//   host            Umbravel's order of battle holds fewer divisions than data/mech_waking.json "oob.minDivisions", or a template fields a
//                   sub-unit that is not one of the dead
//   factories       the deathless bonds can be built (the host's equipment never comes from factories)
//   feed            zin_war_feed_deathless is empty or a pending stand-in, or the Zol month does not run the count
//   secret          Umbravel's or the Waking's player text says what the dead are to Zol
// Run inside build.mjs after the slices; the pure function takes the staged files and the Waking's data.
const text = buf => (typeof buf === 'string' ? buf : buf.toString('utf8')).replace(/^﻿/, '');
const strip = s => s.replace(/#[^\n]*/g, '');
// The body of a top-level `name = { ... }` block, or null.
function body(src, name) {
  const s = strip(src);
  const m = new RegExp(`(^|\\n)\\s*${name}\\s*=\\s*\\{`).exec(s);
  if (!m) return null;
  let depth = 1, i = m.index + m[0].length;
  const start = i;
  for (; i < s.length && depth; i++) { if (s[i] === '{') depth++; else if (s[i] === '}') depth--; }
  return s.slice(start, i - 1);
}
export const FEEDING_WORDS = /\b(souls?|worship|sacrifice|blood|prayers?|feeds?|feeding)\b/i;

export function checkWaking(files, data, zolTag) {
  const errors = [];
  const get = rel => (files.has(rel) ? text(files.get(rel)) : null);
  const constants = get('common/script_constants/zin_waking.txt');
  if (!constants) errors.push('thresholds: common/script_constants/zin_waking.txt is missing');
  else {
    const needs = ['need_waking', 'need_servant', 'need_stillness', 'need_silent'].map(k => Number((new RegExp(`\\b${k}\\s*=\\s*([\\d.]+)`).exec(constants) ?? [])[1]));
    if (needs.some(n => !(n > 0))) errors.push(`thresholds: a stage threshold is missing (${needs.join(', ')})`);
    for (let i = 1; i < needs.length; i++) if (!(needs[i] > needs[i - 1])) errors.push(`thresholds: stage ${i + 1} (${needs[i]}) does not rise above stage ${i} (${needs[i - 1]})`);
  }
  const triggers = get('common/scripted_triggers/zin_mistake.txt') ?? '';
  const rise = body(triggers, 'zin_zol_can_rise');
  if (!rise) errors.push('bound: zin_zol_can_rise is not defined');
  else if (!/has_global_flag\s*=\s*zin_waking_1\b/.test(rise)) errors.push('bound: zin_zol_can_rise does not wait for the Waking (zin_waking_1)');
  const effects = get('common/scripted_effects/zin_mistake.txt') ?? '';
  const startup = body(effects, 'zin_zol_startup_values') ?? '';
  if (!/can_not_declare_war\s*=\s*yes/.test(startup)) errors.push('bound: zin_zol_startup_values does not forbid Umbravel to declare war');
  const monthly = body(effects, 'zin_zol_monthly') ?? '';
  if (!/zin_waking_monthly\s*=\s*yes/.test(monthly)) errors.push('feed: zin_zol_monthly does not run the count (zin_waking_monthly)');
  const feed = [...files].filter(([rel]) => rel.startsWith('common/scripted_effects/')).map(([, b]) => body(text(b), 'zin_war_feed_deathless')).filter(b => b !== null);
  if (feed.length !== 1) errors.push(`feed: zin_war_feed_deathless is defined ${feed.length} times`);
  else if (!/add_manpower/.test(feed[0]) || !/zin_deathless_equipment/.test(feed[0])) errors.push('feed: zin_war_feed_deathless gives the hosts no manpower or bonds');
  const oob = zolTag ? get(`history/units/${zolTag}_world.txt`) : null;
  if (!oob) errors.push(`host: history/units/${zolTag}_world.txt is missing`);
  else {
    const divisions = (oob.match(/^\s*division\s*=\s*\{/gm) ?? []).length;
    if (divisions < data.oob.minDivisions) errors.push(`host: Umbravel starts with ${divisions} divisions, fewer than ${data.oob.minDivisions}`);
    const allowed = new Set(data.oob.subunits);
    for (const m of oob.matchAll(/\b(zin_[a-z0-9_]+)\s*=\s*\{\s*x\s*=/g)) if (!allowed.has(m[1])) errors.push(`host: a starting template fields ${m[1]}, which is not one of the dead`);
  }
  for (const [rel, b] of files) {
    if (!/^common\/units\/equipment\/.*\.txt$/.test(rel)) continue;
    const eq = body(text(b), 'equipments');
    const deathless = eq ? body(eq, 'zin_deathless_equipment') : null;
    if (deathless !== null && !/is_buildable\s*=\s*no/.test(deathless)) errors.push(`factories: zin_deathless_equipment can be built (${rel})`);
  }
  for (const rel of ['localisation/english/zin_waking_l_english.yml', 'localisation/english/zin_mistake_l_english.yml']) {
    const loc = get(rel);
    if (!loc) { errors.push(`secret: ${rel} is missing`); continue; }
    for (const line of loc.split('\n')) { const m = /^\s*([\w.]+):\s*"(.*)"/.exec(line); if (m && FEEDING_WORDS.test(m[2])) errors.push(`secret: ${m[1]} says what the dead are to Zol (${m[2].match(FEEDING_WORDS)[0]})`); }
  }
  return { errors };
}
export function assertWaking(r) {
  if (r.errors.length) throw new Error(`The Waking's invariants (checks/waking.mjs): ${r.errors.length} problems\n  ${r.errors.slice(0, 20).join('\n  ')}`);
}

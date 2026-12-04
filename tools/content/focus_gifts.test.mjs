// Equipment gifts of the focus trees match what the realm can hold (faults L4 and L7 of the long runs, 22 and 23 November 2026).
// An archetype gift (add_equipment_to_stockpile with an archetype such as zin_arms_equipment) lands only when the realm holds a technology
// that enables one of the archetype's variants; otherwise the engine logs "adding an archetype equipment without equipment existing in
// country" and gives nothing (the Zhavesh tree's arms to the wraith holds in the t2-hist run). For every tree of docs/design/focus*, this
// walks each gift with what guards it: the people and has_tech conditions of the if blocks around it (then and else), and the has_tech
// that the focus or every route of prerequisites to it requires in `available`. A realm of the tree (the roster's focusTree) that passes
// those guards must start with a technology for the gifted archetype, or reach the gift only through a focus that requires one.
//   node --test tools/content/focus_gifts.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { ZIN } from './lib/paths.mjs';
import { countryTable } from './lib/roster.mjs';

const read = rel => readFileSync(path.join(ZIN, rel), 'utf8').replace(/^﻿/, '');
// archetype -> the technologies that enable one of its variants (the applied common/ files)
const variantsOf = new Map();
for (const f of readdirSync(path.join(ZIN, 'common/units/equipment')).filter(n => n.endsWith('.txt'))) {
  // each equipment block on its own (an archetype's block has no archetype key and must not reach into its first variant's)
  for (const m of read(`common/units/equipment/${f}`).matchAll(/^\t([a-z0-9_]+) = \{([^]*?)^\t\}/gm)) {
    const a = m[2].match(/^\t\tarchetype = ([a-z0-9_]+)/m)?.[1];
    if (!a) continue;
    if (!variantsOf.has(a)) variantsOf.set(a, new Set());
    variantsOf.get(a).add(m[1]);
  }
}
const techsFor = new Map();
for (const f of readdirSync(path.join(ZIN, 'common/technologies')).filter(n => n.endsWith('.txt'))) {
  for (const m of read(`common/technologies/${f}`).matchAll(/^\t([a-z0-9_]+) = \{([^]*?)^\t\}/gm)) {
    for (const e of m[2].matchAll(/enable_equipments = \{([^}]*)\}/g)) for (const v of e[1].trim().split(/\s+/)) {
      if (!techsFor.has(v)) techsFor.set(v, new Set());
      techsFor.get(v).add(m[1]);
    }
  }
}
const archetypeTechs = a => new Set([...(variantsOf.get(a) ?? [])].flatMap(v => [...(techsFor.get(v) ?? [])]));
const historyFiles = readdirSync(path.join(ZIN, 'history/countries'));
const startTechs = tag => {
  const f = historyFiles.find(n => n.startsWith(`${tag} `) || n === `${tag}.txt`);
  return f ? new Set([...read(`history/countries/${f}`).matchAll(/^\s*([a-z0-9_]+) = 1\s*$/gm)].map(m => m[1])) : new Set();
};
const rows = countryTable();

function trees() {
  const out = [];
  for (const dir of readdirSync(path.join(ZIN, 'docs/design')).filter(d => /^focus/.test(d))) {
    let files = [];
    try { files = readdirSync(path.join(ZIN, 'docs/design', dir)).filter(n => n.endsWith('.json')); } catch { continue; }
    for (const f of files) {
      let t; try { t = JSON.parse(read(`docs/design/${dir}/${f}`)); } catch { continue; }
      if (Array.isArray(t?.focuses)) out.push({ file: `docs/design/${dir}/${f}`, tree: t });
    }
  }
  return out;
}

// the has_tech a condition list requires (raw "has_tech = X" at its top level)
const techsIn = conds => (conds ?? []).flatMap(c => (typeof c?.raw === 'string' ? [...c.raw.matchAll(/^\s*has_tech = ([a-z0-9_]+)\s*$/g)].map(m => m[1]) : []));
// three-valued: does the realm pass this condition? (people, has_tech, or, not, the tree's own scripted triggers; anything else unknown = null).
// T: the tree's scripted_triggers, whose conditions a check of the tree resolves to.
function passes(c, realm, T = {}) {
  if (c.people) return realm.people === c.people;  // the game people (gamePeople): the flag zin_people_<people> the peoples module sets
  if (c.country) return realm.name === c.country;
  if (c.kind) return realm.kind === c.kind;
  // the people checks of the shared trees: zin_people_includes_<people> holds when the realm counts that people among its own
  const inc = typeof c.check === 'string' && c.check.match(/^zin_people_includes_([a-z_]+)$/);
  if (inc) return Object.hasOwn(realm.peoples ?? {}, inc[1]) || realm.people === inc[1];
  if (typeof c.check === 'string' && T[c.check]?.conditions) return all(T[c.check].conditions, realm, T);
  // story state (flags, variables, dates, global flags) can come true in a game: such a guard does not rule a realm out
  if (c.flag || c.global_flag || c.variable || c.after || c.before || c.focus_done || c.exists) return true;
  if (typeof c.raw === 'string' && /^\s*has_tech = [a-z0-9_]+\s*$/.test(c.raw)) return realm.techs.has(c.raw.trim().split(' = ')[1]);
  if (c.or) { const v = c.or.map(x => passes(x, realm, T)); return v.includes(true) ? true : v.includes(null) ? null : false; }
  if (c.and) return all(c.and, realm, T);
  if (c.not) { const v = c.not.map(x => passes(x, realm, T)); return v.includes(true) ? false : v.includes(null) ? null : true; }
  return null;
}
function all(conds, realm, T = {}) { const v = (conds ?? []).map(c => passes(c, realm, T)); return v.includes(false) ? false : v.includes(null) ? null : true; }

export function giftProblems(file, tree) {
  const id = tree.id ?? path.basename(file, '.json');
  const realms = rows.filter(r => r.focusTree === id).map(r => ({ tag: r.tag, name: r.name, kind: r.kind, people: r.gamePeople ?? r.people, peoples: r.peoples, techs: startTechs(r.tag) }));
  const byKey = new Map(tree.focuses.map(f => [f.key, f]));
  const memo = new Map();
  // the techs every route to the focus requires: its own available, and for each prerequisite group the techs all its alternatives share
  const required = key => {
    if (memo.has(key)) return memo.get(key);
    memo.set(key, new Set());
    const f = byKey.get(key);
    const own = new Set([...techsIn(f?.available), ...(f?.available ?? []).flatMap(c => (typeof c.check === 'string' ? techsIn(tree.scripted_triggers?.[c.check]?.conditions) : []))]);
    for (const group of f?.prerequisite ?? []) {
      const sets = group.map(k => required(k));
      const common = sets.length ? sets.reduce((a, b) => new Set([...a].filter(x => b.has(x)))) : new Set();
      for (const t of common) own.add(t);
    }
    memo.set(key, own);
    return own;
  };
  const problems = [];
  const walk = (effects, guards, focus) => {
    for (const e of effects ?? []) {
      if (e.equipment && variantsOf.has(e.equipment.type)) {
        const need = archetypeTechs(e.equipment.type);
        for (const r of realms) {
          // a guard that rules the realm out, or one the check cannot read (a story flag, a scripted check): only certain failures count
          if (guards.some(g => { const v = all(g.conds, r, tree.scripted_triggers ?? {}); return v === null || v === (g.negate ? true : false); })) continue;
          const holds = new Set([...r.techs, ...required(focus)]);
          if (![...need].some(t => holds.has(t))) problems.push(`${id}.${focus}: ${e.equipment.type} for ${r.tag} (${r.people}), which starts with no technology for it`);
        }
      }
      if (e.if) {
        walk(e.if.then, [...guards, { conds: e.if.limit }], focus);
        walk(e.if.else, [...guards, { conds: e.if.limit, negate: true }], focus);
      }
    }
  };
  // the focus's own available and allow_branch guard every gift it gives
  for (const f of tree.focuses) walk(f.effects, [{ conds: [...(f.available ?? []), ...(f.allow_branch ?? [])] }], f.key);
  return problems;
}

test('Every equipment gift of the focus trees can land on every realm that can take it', () => {
  const problems = trees().flatMap(({ file, tree }) => giftProblems(file, tree));
  assert.deepEqual(problems, []);
});

test('The check finds the old forms: arms for the wraith holds, ogre gear for orcs without the ogre pacts', () => {
  const zhavesh = JSON.parse(read('docs/design/focus_kinds_b/shared_zhavesh.json'));
  const old = structuredClone(zhavesh);
  old.focuses.find(f => (f.effects ?? []).some(e => e.equipment)).effects.find(e => e.equipment).equipment.type = 'zin_arms_equipment';
  assert(giftProblems('docs/design/focus_kinds_b/shared_zhavesh.json', old).some(p => /zin_arms_equipment for (SKU|ZHA)/.test(p)));
  const orcs = JSON.parse(read('docs/design/focus/shared_orc_warbands.json'));
  const bare = structuredClone(orcs);
  const f = bare.focuses.find(x => x.key === 'iron_for_the_big_folk');
  f.effects = f.effects.map(e => (e.if?.then?.[0]?.equipment ? e.if.then[0] : e));
  assert(giftProblems('docs/design/focus/shared_orc_warbands.json', bare).some(p => /iron_for_the_big_folk: zin_ogre_gear_equipment/.test(p)));
});

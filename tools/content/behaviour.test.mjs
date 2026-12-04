// Tests for the behaviour layer of the creature realms (docs/zin_creature_behaviour.md): modules/behaviour.mjs and data/behaviour.json.
// Run: node --test tools/content/behaviour.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Staged } from './lib/core.mjs';
import { parse, scriptText } from './lib/clausewitz.mjs';
import { GAME } from './lib/paths.mjs';
import { countryTable } from './lib/roster.mjs';
import { additionRowsOf, isAdditionRow } from './lib/addition_rows.mjs';
import { buildBehaviour, loadBehaviourData, loadRosterRows, checkData, resolveAll, resolveRealm, kindKeyOf, flagOf, ideaOf } from './modules/behaviour.mjs';

const D = await loadBehaviourData();
const ROSTER = JSON.parse(readFileSync(new URL('./data/world/roster.json', import.meta.url), 'utf8'));
// The additions of 8 November (K94, K96) stand in `realms` once promote_additions.mjs has moved them; lib/addition_rows.mjs reads them in
// either place, and the first realms are the rest.
const realmRows = ROSTER.realms.filter(r => !isAdditionRow(r)), additions = additionRowsOf(ROSTER);
// The fixture: every realm and every addition built, as when the waves W1 to W5 are done and all rows have moved.
const allRows = [...realmRows, ...additions];
const allTags = new Map(allRows.map(r => [r.key, r.tag]));
const stagedAll = new Staged();
const builtAll = await buildBehaviour(stagedAll, { countries: allRows.map(r => ({ key: r.key, tag: r.tag })), rows: allRows });
const text = (s, rel) => { assert(s.files.has(rel), `${rel} is staged`); return s.files.get(rel).toString('utf8'); };
const blocks = (s, rel) => parse(scriptText(s.files.get(rel)));
const child = (n, k) => n.v.find(x => x.k === k);
const tokens = [...readFileSync(`${GAME}/common/ai_strategy/_documentation.md`, 'utf8').split('## List of available strategy tokens')[1].split('### Related to fronts')[0].matchAll(/^- `([a-z_]+)`/gm)].map(m => m[1])
  .concat([...readFileSync(`${GAME}/common/ai_strategy/_documentation.md`, 'utf8').matchAll(/^- `([a-z_]+)`/gm)].map(m => m[1]));

test('The data is consistent: every kind has a code, its timings and chain exist, diplomacy values stay at 100 or below', () => {
  assert.deepEqual(checkData(D), []);
  const bad = structuredClone(D); bad.kinds.trolls.timing = ['dusk']; bad.diplomacy.court[0].value = 150;
  const problems = checkData(bad);
  assert(problems.some(p => /timing dusk/.test(p)) && problems.some(p => /above 100/.test(p)));
});

test('Every roster row resolves: its kind is known and its behaviour code parses', () => {
  const codes = new Set();
  for (const r of additions) { assert(kindKeyOf(r, D) !== undefined, r.key); if (r.behaviour) codes.add(r.behaviour); }
  const { problems, realms } = resolveAll(allRows, D, allTags);
  assert.deepEqual(problems, []);
  assert(codes.size >= 10 && realms.length > 100);
});

test('A realm\'s code: the roster code, else its subject type, else its kind; X is held to H or V; V names its overlord', () => {
  const by = Object.fromEntries(resolveAll(allRows, D, allTags).realms.map(r => [r.key, r]));
  assert.equal(by.sorrolo.code, 'T'); assert.equal(by.sorrolo.patron, 'aenor');
  assert.equal(by.rhavoth.code, 'H'); assert.equal(by.moggrum.code, 'R');
  // K143: Brekund and Talsel are free members of Aenor's faction, not its subjects: their kinds decide
  assert.equal(by.brekund.code, 'T'); assert.equal(by.brekund.patron, 'aenor');
  assert.equal(by.nurathis.code, 'H'); assert(by.nurathis.x);
  assert.equal(by.talsel.code, 'H'); assert(by.talsel.x);
  assert.equal(by.noquis.patron, 'puvulan');
  // an overlord and a subject type make a V realm without a code (Aenor's chartered dominions, the tributary Volcano Clans)
  assert.equal(by.arcedor.code, 'V'); assert.equal(by.arcedor.patron, 'aenor');
  assert.equal(by.brakurg.code, 'V'); assert.equal(by.brakurg.patron, 'goldoroth');
  assert.equal(by.teste.code, 'V'); assert.equal(by.teste.patron, 'herrodon');
  // the sworn realms keep the Southern Dominion's own mechanic unless a V code is explicit
  assert.equal(by.khorvrath, undefined); assert.equal(by.zhavokh.code, 'V');
  // every V row's code names its overlord's tag
  for (const r of additions.filter(r => /^V /.test(r.behaviour ?? ''))) assert.equal(r.behaviour.slice(2, 5), allTags.get(r.overlord), r.key);
  // a realm with no code, no subject type and no kind has no behaviour
  assert.equal(by.aenor, undefined);
  for (const r of allRows.filter(r => !r.behaviour && !r.kind && !(r.overlord && D.subjectTypes[r.subjectType]?.auto))) assert.equal(by[r.key], undefined, r.key);
  // a kind W1 gives a drawn realm brings its code and timing with it (Tinton took the Koldrok: a winter raider)
  if (by.tinton) assert.deepEqual([by.tinton.code, by.tinton.timings], ['R', ['winter']]);
});

test('Timing variants come from the kind: trolls night, Koldrok winter, Ulvkarn full moon, Rudthel covert, Kuthar homebound', () => {
  const by = Object.fromEntries(resolveAll(allRows, D, allTags).realms.map(r => [r.key, r]));
  assert.deepEqual(by.moggrum.timings, ['night']); assert.deepEqual(by.vestmurt.timings, ['winter']);
  assert.deepEqual(by.ulvark.timings, ['full_moon']); assert.deepEqual(by.kaurnolk.timings, ['covert']);
  assert(by.rhavoth.homebound && !by.moggrum.homebound);
  const start = text(stagedAll, 'common/on_actions/zin_behaviour.txt');
  assert(text(stagedAll, 'common/scripted_effects/zin_behaviour.txt').includes('add_ideas = zin_behaviour_idea_covert'));
  const line = tag => new RegExp(`\\n\\t\\t\\t${tag} = \\{[^}]*\\}`).exec(start)[0];
  assert(line(allTags.get('moggrum')).includes('zin_behaviour_give_timing_night') && line(allTags.get('kaurnolk')).includes('zin_behaviour_give_timing_covert') && line(allTags.get('rhavoth')).includes('zin_behaviour_give_homebound'));
  const raid = text(stagedAll, 'common/scripted_triggers/zin_behaviour.txt');
  for (const w of ['zin_moon_is_dark', 'zin_moon_is_full', 'zin_season_is_winter']) assert(raid.includes(w), w);
});

test('An X realm wakes through one effect: it leaves H or V, takes the X idea and a cap of states', () => {
  const e = text(stagedAll, 'common/scripted_effects/zin_behaviour.txt');
  const awaken = e.slice(e.indexOf('zin_behaviour_x_awaken = {'), e.indexOf('zin_hab_seat_'));
  for (const s of ['set_country_flag = zin_behaviour_x_awake', `clr_country_flag = ${flagOf('H')}`, `clr_country_flag = ${flagOf('V')}`, `add_ideas = ${ideaOf('X')}`, 'constant:zin_behaviour.x_cap_extra']) assert(awaken.includes(s), s);
  const by = Object.fromEntries(resolveAll(allRows, D, allTags).realms.map(r => [r.key, r]));
  assert.deepEqual(by.nurathis.kin.map(k => k.key), ['nuurkhaar', 'ashnuur', 'hailasang', 'rongayaso']);
  assert.deepEqual(by.nurathis.kin.map(k => k.value), [60, 30, 30, 30]);
  assert.deepEqual(by.noquis.kin.map(k => k.key), ['talsel']);
});

test('Plans: one per code, chosen by a flag, H and V drop out when an X realm wakes; no plan or strategy tests a tag', () => {
  const p = blocks(stagedAll, 'common/ai_strategy_plans/zin_behaviour.txt');
  assert.deepEqual(p.map(b => b.k), ['H', 'R', 'T', 'V', 'X'].map(c => `zin_behaviour_plan_${c.toLowerCase()}`));
  for (const b of p) {
    assert(child(b, 'allowed') && child(b, 'enable') && child(b, 'abort') && child(b, 'weight'), b.k);
    assert(child(b, 'enable').v.some(x => /^has_country_flag$/.test(x.k)), b.k);
  }
  assert(JSON.stringify(child(p[0], 'abort')).includes('zin_behaviour_x_awake') && JSON.stringify(child(p[3], 'abort')).includes('zin_behaviour_x_awake'));
  assert(JSON.stringify(child(p[4], 'enable')).includes('zin_behaviour_x_awake'));
  for (const rel of ['common/ai_strategy_plans/zin_behaviour.txt', 'common/ai_strategy/zin_behaviour.txt', 'common/scripted_triggers/zin_behaviour.txt']) {
    const t = text(stagedAll, rel);
    assert(!/\b(original_tag|tag)\s*=\s*[A-Z0-9]{3}\b/.test(t), `${rel} tests a tag`);
  }
});

test('Strategies: every block has allowed, enable and abort_when_not_enabled; types are engine tokens; ids are the patrons and kin of built realms; diplomacy stays at 100', () => {
  const S = blocks(stagedAll, 'common/ai_strategy/zin_behaviour.txt');
  const tags = new Set(allTags.values());
  assert(S.length >= 10);
  for (const b of S) {
    assert(child(b, 'allowed') && child(b, 'enable'), b.k);
    assert.equal(child(b, 'abort_when_not_enabled')?.v, 'yes', b.k);
    for (const s of b.v.filter(x => x.k === 'ai_strategy')) {
      const type = child(s, 'type').v, id = child(s, 'id')?.v, value = Number(child(s, 'value').v);
      assert(tokens.includes(type), `${b.k}: ${type} is not an engine token`);
      if (id) assert(tags.has(id), `${b.k}: ${id} is not a realm tag`);
      if (['befriend', 'conquer', 'diplo_action_desire', 'diplo_action_acceptance', 'dont_defend_ally_borders'].includes(type)) assert(Math.abs(value) <= 100, `${b.k}: ${type} ${value}`);
    }
  }
  const names = S.map(b => b.k);
  for (const n of ['zin_behaviour_raid_closed', 'zin_behaviour_covert', 'zin_behaviour_homebound', 'zin_behaviour_x_cap', 'zin_behaviour_court_aenor', 'zin_behaviour_bond_aenor', 'zin_behaviour_x_chain_nurathis']) assert(names.includes(n), n);
  const court = S.find(b => b.k === 'zin_behaviour_court_aenor');
  assert(JSON.stringify(court).includes('zin_patron_aenor') && JSON.stringify(court).includes('"AEN"') || text(stagedAll, 'common/ai_strategy/zin_behaviour.txt').includes('id = AEN'));
  const bond = text(stagedAll, 'common/ai_strategy/zin_behaviour.txt');
  assert(bond.includes('type = dont_defend_ally_borders'));
});

test('Every trigger the layer writes is an engine trigger or one it defines; every flag it tests is set at start or by its own effects', () => {
  const ENGINE = new Set(['has_country_flag', 'has_global_flag', 'check_variable', 'country_exists', 'controller', 'always', 'NOT', 'OR', 'AND', 'zin_ai_era_peace']);
  const defined = new Set(blocks(stagedAll, 'common/scripted_triggers/zin_behaviour.txt').map(b => b.k));
  const names = (nodes, out = []) => { for (const n of nodes) { if (n.k) out.push(n.k); if (Array.isArray(n.v)) names(n.v, out); } return out; };
  const scan = (rel, keys) => {
    for (const b of blocks(stagedAll, rel)) for (const block of b.v.filter(x => keys.includes(x.k))) for (const k of names(block.v)) assert(ENGINE.has(k) || defined.has(k) || k === 'var' || k === 'value' || k === 'compare', `${rel}: ${b.k} uses ${k}`);
  };
  scan('common/ai_strategy/zin_behaviour.txt', ['enable']);
  scan('common/ai_strategy_plans/zin_behaviour.txt', ['enable', 'abort']);
  scan('common/dynamic_modifiers/zin_behaviour.txt', ['enable']);
  const flags = new Set([...text(stagedAll, 'common/on_actions/zin_behaviour.txt').matchAll(/set_country_flag = ([a-z0-9_]+)/g)].map(m => m[1]));
  for (const m of text(stagedAll, 'common/scripted_effects/zin_behaviour.txt').matchAll(/set_country_flag = ([a-z0-9_]+)/g)) flags.add(m[1]);
  const tested = new Set();
  for (const rel of ['common/ai_strategy/zin_behaviour.txt', 'common/ai_strategy_plans/zin_behaviour.txt', 'common/scripted_triggers/zin_behaviour.txt', 'common/dynamic_modifiers/zin_behaviour.txt', 'common/scripted_effects/zin_behaviour.txt'])
    for (const m of text(stagedAll, rel).matchAll(/has_country_flag = ([a-z0-9_]+)/g)) tested.add(m[1]);
  for (const f of tested) assert(flags.has(f) || /^zin_(kind|patron|chain)_/.test(f) && [...flags].some(x => x.startsWith(f.split('_').slice(0, 2).join('_') + '_')), `flag ${f} is never set`);
  for (const f of ['zin_behaviour_h', 'zin_behaviour_r', 'zin_behaviour_t', 'zin_behaviour_v', 'zin_behaviour_x', 'zin_behaviour_x_awake', 'zin_timing_night', 'zin_timing_winter', 'zin_timing_full_moon', 'zin_timing_covert', 'zin_homebound']) assert(flags.has(f), `${f} is set`);
});

test('The raider brake: a raider outside its window has avoid_starting_wars below the story\'s conquer, which a focus climbs over', () => {
  const t = text(stagedAll, 'common/ai_strategy/zin_behaviour.txt');
  assert(/zin_behaviour_raid_closed = \{[\s\S]*?type = avoid_starting_wars\s*value = -200/.test(t));
  assert(D.brakes.raidClosed.value > -1000 && D.codes.H.strategies[0].value === -120);
  // a story or focus conquer of 150 or more beats the H brake (-120); the covert and homebound brakes are meant to hold
  assert(150 + D.codes.H.strategies[0].value > 0 && 150 + D.brakes.covert.value + D.codes.H.strategies[0].value < 0 && 800 + D.brakes.homebound[0].value + D.codes.H.strategies[0].value < 0);
});

test('Hidden ideas carry only modifiers of the category ai; habitat effects read constants that exist', () => {
  const ideas = blocks(stagedAll, 'common/ideas/zin_behaviour.txt')[0].v[0].v;
  assert.deepEqual(ideas.map(i => i.k), ['H', 'R', 'T', 'V', 'X'].map(c => ideaOf(c)).concat('zin_behaviour_idea_covert'));
  for (const i of ideas) for (const m of child(i, 'modifier').v) assert(/^ai_/.test(m.k), `${i.k}: ${m.k}`);
  const consts = text(stagedAll, 'common/script_constants/zin_behaviour.txt'), eff = text(stagedAll, 'common/scripted_effects/zin_behaviour.txt');
  for (const m of eff.matchAll(/constant:(zin_behaviour(?:_hab)?)\.([a-z_]+)/g)) assert(new RegExp(`\\n\\t${m[2]} = [0-9.]+`).test(consts), `${m[0]} is defined`);
  for (const k of Object.keys(D.kinds)) { assert(eff.includes(`zin_hab_seat_${k} = {`) && eff.includes(`zin_hab_seat_realm_${k} = {`), k); }
  assert(/\tkuthar_out_attr = 0\.4\n/.test(consts) && /\tmoon_full = 2\n/.test(consts));
  const dyn = text(stagedAll, 'common/dynamic_modifiers/zin_behaviour.txt');
  assert(dyn.includes('zin_hab_outside = {') && dyn.includes('attrition = zin_hab_out_attr') && dyn.includes('zin_hab_home_kuthar = {') && dyn.includes('controller = { has_country_flag = zin_kind_kuthar }'));
  // the relief of the home ground is negated by multiplication, never by a unary minus on a variable
  assert(eff.includes('multiply_variable = { zin_hab_relief = -1 }') && !/= -zin_/.test(eff));
});

test('Every realm of a kind seats its habitat; the startup runs in country scopes only', () => {
  const start = text(stagedAll, 'common/on_actions/zin_behaviour.txt');
  const lines = [...start.matchAll(/\n\t\t\t([A-Z0-9]{3}) = \{([^}]*)\}/g)];
  const withKind = allRows.filter(r => resolveAll(allRows, D, allTags).realms.find(x => x.key === r.key && x.kind));
  assert.equal(lines.length, builtAll.realms);
  for (const r of withKind) assert(start.includes(`zin_hab_seat_realm_${kindKeyOf(r, D)} = yes`), r.key);
  assert(/on_startup = \{\n\t\teffect = \{\n\t\t\t[A-Z0-9]{3} = \{/.test(start));
});

test('Negative cases: a bad code, an unknown kind, an overlord that is not built, a code naming another realm\'s tag', () => {
  const ctx = { byKey: new Map([['aenor', 'AEN'], ['x', 'XXX']]), built: new Set(['x']) };
  assert(resolveRealm({ key: 'x', tag: 'XXX', behaviour: 'Q' }, D, ctx).problems.length === 1);
  assert.throws(() => kindKeyOf({ key: 'x', kind: 'moon dragons' }, D), /does not know/);
  assert(resolveRealm({ key: 'x', tag: 'XXX', behaviour: 'V AEN', overlord: 'nowhere' }, D, ctx).problems.some(p => /not a built realm/.test(p)));
  assert(resolveRealm({ key: 'x', tag: 'XXX', behaviour: 'V LER', overlord: 'aenor' }, D, ctx).problems.some(p => /not its overlord/.test(p)));
  assert(resolveRealm({ key: 'x', tag: 'XXX', behaviour: 'V AEN' }, D, ctx).problems.some(p => /no overlord/.test(p)));
  assert.equal(resolveRealm({ key: 'x', tag: 'XXX' }, D, ctx).realm, null);
});

test('The real build: the realms built today (Aenor\'s dominions, the tributary, the protectorates) take the V rule, Kingson courts Aenor (T), and nothing else changes', async () => {
  // the first realms of the roster; the additions' kinds give them codes of their own (the tests above)
  const countries = countryTable().filter(c => !c.addition);
  const s = new Staged();
  const built = await buildBehaviour(s, { countries });
  // answer 154 and the lead's ruling of 22 November 2026: Kingson, free in the Oath, is a T realm that courts Aenor (behaviour.json court.override)
  assert.equal(built.byCode.T, 1);
  assert.equal(built.byCode.V + built.byCode.T, built.realms);
  assert(text(s, 'common/on_actions/zin_behaviour.txt').includes('zin_behaviour_give_t = yes'), 'Kingson takes the trader code');
  // answers 12 and 154 (21 and 22 November 2026): nine Oath realms are free, Kingson among them, so Aenor's dominions with land are the Klungori Guard, Aenoro and Corogon
  assert(built.realms >= 7, `${built.realms} V and T realms`);
  const start = text(s, 'common/on_actions/zin_behaviour.txt');
  assert(start.includes('set_country_flag = zin_patron_aenor') && start.includes('set_country_flag = zin_patron_goldoroth'));
  assert(!/zin_hab_seat_realm_/.test(start), 'the old realms have no kind');
  const S = blocks(s, 'common/ai_strategy/zin_behaviour.txt').map(b => b.k);
  assert.deepEqual(S.filter(n => /court|chain/.test(n)), ['zin_behaviour_court_aenor'], 'the one courting realm is Kingson, and it courts Aenor');
  assert(S.includes('zin_behaviour_bond_aenor'));
});

test('Two builds give identical bytes; every script parses with balanced braces, no <= or >=; the localisation keeps its BOM', async () => {
  const again = new Staged();
  await buildBehaviour(again, { countries: allRows.map(r => ({ key: r.key, tag: r.tag })), rows: allRows });
  for (const [rel, bytes] of stagedAll.files) assert(Buffer.compare(bytes, again.files.get(rel)) === 0, rel);
  for (const [rel, bytes] of stagedAll.files) {
    if (rel.endsWith('.yml')) { assert(bytes.toString('utf8').startsWith('﻿'), rel); continue; }
    const t = bytes.toString('utf8').replace(/#.*$/gm, '').replace(/"[^"]*"/g, '""');
    assert.equal((t.match(/\{/g) ?? []).length, (t.match(/\}/g) ?? []).length, rel);
    assert(!/<=|>=/.test(t), rel);
    assert.doesNotThrow(() => parse(scriptText(bytes)), rel);
  }
  const loc = text(stagedAll, 'localisation/english/zin_behaviour_l_english.yml');
  for (const k of Object.keys(D.kinds)) assert(loc.includes(` zin_hab_home_${k}:`) && loc.includes(` zin_hab_home_${k}_desc:`), k);
});

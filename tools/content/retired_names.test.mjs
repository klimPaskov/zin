// checks/retired_names.mjs: retired names fail the build in player text and pass as identifiers, keys and comments.
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkRetiredNames, assertRetiredNames, isRetiredName, RETIRED } from './checks/retired_names.mjs';

const BOM = '﻿';
const loc = lines => Buffer.from(`${BOM}l_english:\n${lines.map(l => ` ${l}`).join('\n')}\n`);
const run = files => checkRetiredNames(new Map(Object.entries(files)));

test('Every rule names its replacement and its owner source', () => {
  for (const r of RETIRED) assert(r.id && r.re instanceof RegExp && r.use && r.source, r.id);
});

test('Wonderland is a kept name, not a retired one (answer 294)', () => {
  assert.equal(isRetiredName('Wonderland'), false);
  assert.deepEqual(run({ 'localisation/english/x_l_english.yml': loc(['a: "The whalers of Wonderland"']) }).errors, []);
});

test('A retired name in a localisation value fails, one problem per value, with its rule', () => {
  const r = run({ 'localisation/english/x_l_english.yml': loc([
    'a: "The walls of Isengard stand."', 'b: "Lands of the Triton\'s Islands"', 'c: "The Lost Cause rides."', 'd: "No chronicle gives his own name."',
    'e: "He was hailed as the New God of Men."', 'f: "The Windwaith Regatta"', 'g: "In 4A 1741 the Golden King founded the Golden Cause."', 'h: "Pilgrims to Heaven"',
    'i: "Ostoroth keeps the Reckoning of the Twelve."', 'j: "A magical catastrophe broke over the land; the Deliverer shielded the people from it."',
  ]) });
  assert.deepEqual(r.errors.map(e => e.rule), ['isengard', 'triton', 'lost_cause', 'king_unnamed', 'aurevan_new_god', 'waith', 'cause_founder', 'heaven', 'reckoning_calendar', 'elzon_catastrophe']);
  assert.throws(() => assertRetiredNames(r), /Retired names in player text/);
});

test('Keys, scripted references, icons, nested keys and identifiers are not text', () => {
  const r = run({
    'localisation/english/x_l_english.yml': loc(['zin_regional_isengard_walls: "The Walls of Melkgard [zin_gunwaith_name] £GFX_focus_gunwaith£ $zin_lost_cause_desc$"', 'zin_lname_tritonic: "Margic"']),
    'common/national_focus/zin_gunwaith.txt': Buffer.from('focus_tree = {\n\tid = zin_gunwaith\n\ticon = "GFX_focus_gunwaith__clan_halls"\n\t# Gunwaith once\n}\n'),
    'common/ai_strategy_plans/x.txt': Buffer.from('x = { name = "zin_gunwaith_plausible" }\n'),
  });
  assert.deepEqual(r.errors, []);
});

test('A ship or host name in a script string fails; the allow list passes the cantata credit', () => {
  const r = run({
    'common/units/names_ships/zin_names_ships.txt': Buffer.from('X = {\n\tunique = {\n\t\t"Selewaith" "Hiloronuumo" "Tiranonuumo"\n\t}\n}\n'),
    'localisation/english/zin_super_events_l_english.yml': loc(['zin_se_afrit_dead_music: "Cantata BWV 147: Jesus bleibet meine Freude"', 'zin_other: "Jesus wept"']),
  });
  assert.deepEqual(r.errors.map(e => `${e.rule}:${e.text}`).sort(), ['hiloron:Hiloronuumo', 'real_religion:Jesus wept', 'waith:Selewaith']);
});

test('The demon king without a name and the plain word Shires pass', () => {
  const r = run({ 'localisation/english/x_l_english.yml': loc(['a: "A King of Demons holds his seat. No chronicle gives his name."', 'b: "Keep Order in the Shires"', 'c: "Heavenly light"']) });
  assert.deepEqual(r.errors, []);
});

test('Generated names: the warfare filter refuses a retired ending or stem', () => {
  assert(isRetiredName('Tolimewaith') && isRetiredName('Hiloronuumo'));
  assert(!isRetiredName('Seleon') && !isRetiredName('Tiranonuumo'));
});

// The Company of the heir (mech_einar_company.mjs; K133 addendum, tranche C1).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Staged } from './lib/core.mjs';
import { render } from './lib/mech_journey_lib.mjs';
import { buildEinarCompany, companyScripts } from './modules/mech_einar_company.mjs';
import { checkEngineForms } from './checks/engine_forms.mjs';

const read = rel => JSON.parse(readFileSync(new URL(rel, import.meta.url), 'utf8'));
const DATA = read('./data/mech_company.json'), WATCH = read('./data/mech_watch.json');
const S = companyScripts({ data: DATA, watch: WATCH });
const body = name => render([...S.effects, ...S.triggers].find(d => d.name === name).body);
const events = () => ['1', '2', '3'].flatMap(n => read(`./data/events_world_einar_${n}.json`).events);
const effectsOf = (e, name) => JSON.stringify(e.options.find(o => o.name === name).effects);

test('the roster: ids 1 to n in join order, unique keys, every part has a Ward constant', () => {
  assert.deepEqual(DATA.roster.map(e => e.id), DATA.roster.map((_, i) => i + 1));
  assert.equal(new Set(DATA.roster.map(e => e.key)).size, DATA.roster.length);
  for (const e of DATA.roster) if (e.part !== 'token') assert.ok(DATA.parts[e.part] in DATA.constants, e.key);
  // K134: partings name stops by key, so a growing stop list never moves them
  for (const e of DATA.roster) for (const s of [e.partsAt, e.waitsFor?.stop].filter(Boolean)) assert.ok(WATCH.stops.some(x => x.key === s), `${e.key}: ${s}`);
});

test('the files build, and the engine-forms check finds nothing', async () => {
  const staged = new Staged();
  const r = await buildEinarCompany(staged, { companyData: DATA, watchData: WATCH });
  for (const f of ['common/script_constants/zin_company.txt', 'common/scripted_effects/zin_company.txt', 'common/scripted_triggers/zin_company.txt']) assert.ok(r.files.includes(f), f);
  const files = new Map([...staged.files].filter(([rel]) => rel.endsWith('.txt')));
  const res = checkEngineForms(files);
  // recruit_character during play is turned into a set_nationality move by the build's late step (modules/late_characters.mjs)
  assert.deepEqual((Array.isArray(res) ? res : (res.findings ?? res.errors ?? [])).filter(e => e.rule !== 'recruit_in_game'), []);
  for (const e of DATA.roster) assert.ok(r.localisation[`zin_co_${e.key}`] && r.localisation[`zin_co_${e.key}_desc`], e.key);
});

test('a companion joins once, and only from no state; parting, falling and going missing move it behind', () => {
  assert.match(body('zin_company_join'), /NOT = \{ has_global_flag = zin_co_alorid_with \} NOT = \{ has_global_flag = zin_co_alorid_parted \} NOT = \{ has_global_flag = zin_co_alorid_fallen \} NOT = \{ has_global_flag = zin_co_alorid_missing \}/);
  for (const act of ['part', 'fall', 'missing']) assert.match(body(`zin_company_${act}`), /remove_from_array = \{ array = global\.zin_company value = zin_arg_co \}\s*add_to_array = \{ array = global\.zin_company_behind value = zin_arg_co \}/, act);
  assert.match(body('zin_company_return'), /has_global_flag = zin_co_golbran_missing/);
  // Ward by part: a blade guards more than a guide, the wizard most; the dragon is a token
  assert.match(body('zin_company_join'), /zin_co_werorn_with[\s\S]*add_to_variable = \{ global\.zin_company_ward = constant:zin_company\.ward_blade \}/);
  assert.match(body('zin_company_join'), /zin_co_varner_with[\s\S]*constant:zin_company\.ward_wizard/);
  const t3 = readFileSync(new URL('./modules/mech_einar_watch_t3.mjs', import.meta.url), 'utf8');
  assert.ok(t3.includes("'add_to_variable = { global.zin_watch_ward = global.zin_company_ward }'"), 'the watch reads Ward by part');
  assert.ok(!('ward_companion' in WATCH.constants), 'the flat Ward per companion is gone');
});

test('a strike never takes Varner before stage 9, Golbran and Luisa before stage 11, or the dragon; with no one to take, it wounds him', () => {
  const safe = body('zin_company_safe_from_strike');
  for (const [key, st] of [['varner', 9], ['golbran', 11], ['luisa', 11], ['dragon', 99]]) {
    const id = DATA.roster.find(e => e.key === key).id;
    assert.match(safe, new RegExp(`check_variable = \\{ zin_co_v = ${id} \\}\\s*check_variable = \\{ global\\.zin_einar_stage < ${st} \\}`), key);
  }
  assert.match(body('zin_company_strike_victim'), /for_each_loop = \{\s*array = global\.zin_company\s*value = zin_co_v[\s\S]*NOT = \{ zin_company_safe_from_strike = yes \}/);
  const t4 = readFileSync(new URL('./modules/mech_einar_watch_t4.mjs', import.meta.url), 'utf8');
  assert.match(t4, /'zin_company_strike_victim = yes'[\s\S]*zin_company_fall = yes[\s\S]*res\('wounded'\), 'zin_watch_wound_him = yes'/);
});

test('the canon ambush: the journey\'s result is the only rule', () => {
  const fate = body('zin_company_crew_fate');
  assert.match(fate, /global\.zin_einar_ambush_result = 1[\s\S]*zin_company_fall = yes[\s\S]*zin_company_envoys_fall = yes/);
  assert.match(fate, /global\.zin_einar_ambush_result = 2[\s\S]*zin_co_werorn_with[\s\S]*zin_co_panyo_with[\s\S]*zin_co_live\^num < constant:zin_company\.crew_survivors/);
  const t4 = readFileSync(new URL('./modules/mech_einar_watch_t4.mjs', import.meta.url), 'utf8');
  assert.ok(!/zin_watch_ships } check_variable = \{ global\.zin_watch_escorts = 0/.test(t4), 'ships and escorts no longer spare the crew in the watch');
  const journey = readFileSync(new URL('./modules/mech_einar_scripts.mjs', import.meta.url), 'utf8');
  assert.match(journey, /global\.zin_einar_ambush_strength < \$\{K\('ambush_all_fall'\)\}[\s\S]*ambush_result = 1[\s\S]*ambush_two_live[\s\S]*ambush_result = 2[\s\S]*ambush_result = 3[\s\S]*'zin_watch_canon_ambush = yes'/, 'the result is set before the watch reads it');
  const e71 = events().find(e => e.id === 71);
  assert.ok(!JSON.stringify(e71.immediate).includes('set_variable = { global.zin_einar_ambush_result'), '.71 reads the result, it does not set it');
});

test('the joins hang on events that already fire, in the roster\'s order of the road', () => {
  const ev = events(), by = id => ev.find(e => e.id === id);
  const J = k => `zin_company_join_${k} = yes`;
  for (const [id, name, key] of [[12, 'Give him furs and provisions.', 'alorid'], [152, 'Let him pass.', 'oslic'], [21, 'Hold the ford open for them.', 'werorn'], [34, 'Release him with honour.', 'werorn'],
    [22, 'Try him fairly.', 'garid'], [22, 'Pardon him.', 'garid'], [159, 'Lend him the guide.', 'panyo'], [45, 'Fair winds.', 'panyo'], [54, 'Equip him generously.', 'lisiano'],
    [61, 'Resupply the ship.', 'hesios'], [87, 'The wizard is welcome.', 'varner'], [87, 'The wizard is welcome.', 'golbran'], [81, 'Shelter him in secret.', 'luisa']])
    assert.ok(effectsOf(by(id), name).includes(J(key)), `${id} ${key}`);
  assert.ok(effectsOf(by(97), 'The wizard is gone.').includes('zin_company_fall_varner = yes') && effectsOf(by(97), 'The wizard is gone.').includes('zin_company_missing_golbran = yes'));
  assert.ok(effectsOf(by(125), 'Remember him.').includes('zin_company_fall_golbran = yes'));
  // Hendok waits for him below the hall, so the canon walk alone through the snow holds
  assert.ok(effectsOf(by(72), 'Send the shepherd after him.').includes('@gflag zin_co_hendok_promised'));
  assert.match(body('zin_company_check_partings'), /has_global_flag = zin_co_hendok_promised check_variable = \{ global\.zin_watch_stop_order > \d+ \}[\s\S]*zin_company_join_hendok = yes/);
  const journey = readFileSync(new URL('./modules/mech_einar_scripts.mjs', import.meta.url), 'utf8');
  assert.ok(journey.includes("'zin_company_join_dragon = yes'") && journey.includes("'zin_company_return_golbran = yes'"));
});

test('partings follow the stops, checked whenever he moves', () => {
  const parts = body('zin_company_check_partings');
  for (const e of DATA.roster.filter(x => x.partsAt)) {
    const id = WATCH.stops.find(s => s.key === e.partsAt).order;
    assert.ok(parts.includes(`limit = { has_global_flag = zin_co_${e.key}_with check_variable = { global.zin_watch_stop_order > ${id - 1} } }`) && parts.includes(`zin_company_part_${e.key} = yes`), e.key);
  }
  const watch = readFileSync(new URL('./modules/mech_einar_watch.mjs', import.meta.url), 'utf8');
  assert.ok(watch.includes("'zin_watch_set_stop = yes', 'zin_company_check_partings = yes'"));
});

// ---------------------------------------------------------------------------------------------------- C2: deeds and the byname ladder
test('C2: every new deed fires to its host from an event that already fires, and gives a real effect', () => {
  const ev = events(), by = id => ev.find(e => e.id === id);
  for (const [from, opt, id] of [[10, null, 200], [152, 'Let him pass.', 201], [41, 'Shelter the castaways.', 202], [87, 'The wizard is welcome.', 203], [87, 'The wizard is welcome.', 204]]) {
    const src = by(from), opts = opt ? [src.options.find(o => o.name === opt)] : src.options;
    for (const o of opts) assert.ok(JSON.stringify(o.effects).includes(`@fire zin_einar.${id}`), `${from} fires ${id}`);
    const hist = by(id).options.find(o => o.hist);
    assert.ok(hist && hist.effects.length > 0, `${id} has a historical option with effects`);
    assert.notEqual(by(id).picture, src.picture, `${from} and ${id} are one step apart and need different pictures`);
  }
  assert.ok(effectsOf(by(61), 'Resupply the ship.').includes('zin_einar_ship_mended'));
  const witness = by(171).options.find(o => o.hist);
  assert.ok(JSON.stringify(witness.effects).includes('zin_mirolon_add_proof = yes') && JSON.stringify(witness.effects).includes('zin_company_join_hadric = yes'));
  // conflict 6 (K133): before the naming no one tells the Council of him
  assert.ok(!JSON.stringify(by(41)).includes('zin_glo.5'), 'the stage 4 sale no longer reaches the Council');
});

test('C2: the byname ladder: the Name for holders first, the Impostor for denouncers, then the personal and the public bynames', async () => {
  const { Staged } = await import('./lib/core.mjs');
  const { countryTable } = await import('./lib/roster.mjs');
  const { buildEinarWatch } = await import('./modules/mech_einar_watch.mjs');
  const s = new Staged(); const r = await buildEinarWatch(s, { countries: countryTable() });
  const sl = s.files.get('common/scripted_localisation/zin_watch.txt').toString('utf8');
  // The ladder is written in three forms (mid-sentence, sentence start, title), each with the same order of rungs.
  const forms = ['', '_start', '_title'], at = f => sl.indexOf(`name = zin_loc_einar${f}\n`);
  const ladder = ['zin_loc_einar_named', 'zin_loc_einar_impostor', 'zin_loc_einar_herd', 'zin_loc_einar_water', 'zin_loc_einar_sea_hush', 'zin_loc_einar_bearer', 'zin_loc_einar_war_king', 'zin_loc_einar_stranger'];
  forms.forEach((f, i) => {
    const block = sl.slice(at(f), i + 1 < forms.length ? at(forms[i + 1]) : sl.indexOf('name = zin_watch_clarity_text'));
    const order = [...block.matchAll(/localization_key = (\w+)/g)].map(m => m[1]);
    assert.deepEqual(order, ladder.map(k => k + f), `the ${f || 'mid-sentence'} form`);
    for (const k of order) assert.ok(r.localisation[k], k);
  });
  assert.equal(r.localisation.zin_loc_einar_war_king, 'the King Without a House');
  const ev = events(), by = id => ev.find(e => e.id === id);
  assert.ok(effectsOf(by(154), 'Let the name stand.').includes('zin_einar_stood_in_water') && effectsOf(by(83), 'Denounce him.').includes('zin_einar_denounced_him'));
});

// ---------------------------------------------------------------------------------------------------- C4: the Following
test('C4: bands pledge from deeds, at most band_cap, and are lost by delay, captivity, a blow in their land or the cliff', () => {
  const add = body('zin_following_add_band');
  assert.match(add, /check_variable = \{ global\.zin_following_bands\^num < constant:zin_company\.band_cap \}[\s\S]*add_to_array = \{ array = global\.zin_following_homes value = THIS \}/);
  const pulse = body('zin_following_pulse');
  assert.match(pulse, /constant:zin_company\.band_delay_step[\s\S]*zin_following_lose_oldest = yes/);
  assert.match(pulse, /has_global_flag = zin_watch_captive[\s\S]*constant:zin_company\.band_held_days[\s\S]*zin_following_lose_newest = yes/);
  assert.match(pulse, /zin_einar_regard < constant:zin_company\.sworn_regard \} has_country_flag = zin_watch_exposed[\s\S]*clr_country_flag = zin_following_sworn/);
  const lose = body('zin_following_lose_at');
  assert.match(lose, /remove_from_array = \{ array = global\.zin_following_bands index = zin_arg_index \}\s*remove_from_array = \{ array = global\.zin_following_homes index = zin_arg_index \}/, 'the parallel arrays stay aligned');
  const t4 = readFileSync(new URL('./modules/mech_einar_watch_t4.mjs', import.meta.url), 'utf8');
  for (const r of ['wounded', 'companion', 'taken']) assert.ok(t4.includes(`res('${r}'), 'zin_following_strike_breaks = yes'`), r);
  const ev = events(), by = id => ev.find(e => e.id === id);
  for (const [id, name, band] of [[10, 'Nurse the stranger.', 'sledge_riders'], [153, 'Remember the stranger.', 'bread_sharers'], [154, 'Let the name stand.', 'well_village'], [156, 'Send our captains.', 'ford_captains'],
    [42, 'The sea went silent.', 'reef_fishers'], [171, 'Send Hadric north with him.', 'pass_watchers'], [167, 'Let them listen.', 'turned_cloaks'], [200, 'Let them go back to their ice.', 'rime_shell']])
    assert.ok(effectsOf(by(id), name).includes(`zin_following_add_${band} = yes`), band);
  assert.ok(effectsOf(by(111), 'Mourn him.').includes('zin_following_lose_newest = yes'));
});

test('C4: bands at home on his road open doors (Ward) and watch for strikers (exposure); a realm can promise him spears', async () => {
  const t3 = readFileSync(new URL('./modules/mech_einar_watch_t3.mjs', import.meta.url), 'utf8');
  assert.ok(t3.includes("'zin_following_road_count = yes', 'multiply_temp_variable = { zin_fo_road = constant:zin_company.band_ward }'"));
  const t4 = readFileSync(new URL('./modules/mech_einar_watch_t4.mjs', import.meta.url), 'utf8');
  assert.ok(t4.includes("'zin_following_road_count = yes', 'multiply_temp_variable = { zin_fo_road = constant:zin_company.band_exposure }'"));
  const staged = new Staged();
  await buildEinarCompany(staged, { companyData: DATA, watchData: WATCH });
  const dec = staged.files.get('common/decisions/zin_company.txt').toString('utf8');
  assert.match(dec, /zin_watch_aid = \{\s*zin_following_promise_spears = \{/);
  assert.match(dec, /custom_cost_trigger[\s\S]*has_country_flag = zin_einar_heeded[\s\S]*has_political_power > 12\.49/);
  assert.match(dec, /zin_following_swear = yes/);
  assert.ok(staged.files.get('interface/zin_company.gfx').toString('utf8').includes('"GFX_decision_zin_following_promise_spears"'));
  const journey = readFileSync(new URL('./modules/mech_einar_scripts.mjs', import.meta.url), 'utf8');
  assert.ok(journey.includes("'zin_following_swear = yes'"), 'the stronger oath counts as sworn');
  const watch = readFileSync(new URL('./modules/mech_einar_watch.mjs', import.meta.url), 'utf8');
  assert.ok(watch.includes("'zin_following_pulse = yes'"));
});

// ---------------------------------------------------------------------------------------------------- C5: the Return and the crown
test('C5: the bands muster as divisions beside the Host in both paths; sworn realms keep or break their promise', () => {
  const muster = body('zin_following_muster');
  for (const b of DATA.following.bands) assert.ok(muster.includes(`has_global_flag = zin_band_${b.key}`) && muster.includes(`${b.unit} = { x = 0 y = 0 }`), b.key);
  assert.match(muster, /for_loop_effect = \{\s*end = zin_fo_n[\s\S]*create_unit/);
  const journey = readFileSync(new URL('./modules/mech_einar_scripts.mjs', import.meta.url), 'utf8');
  assert.equal((journey.match(/'zin_following_muster = yes'/g) || []).length, 2, 'the sworn Host and the dynamic Host');
  assert.ok(journey.includes("'zin_company_pick_survivors = yes', 'zin_company_reward = yes'"));
  assert.match(body('zin_following_break_promise'), /constant:zin_company\.promise_broken_regard[\s\S]*zin_watch_oath_marks = 0[\s\S]*modifier = zin_following_promise_broken/);
  assert.match(body('zin_following_keep_promise'), /zin_einar_join_coalition = yes[\s\S]*zin_arg_manpower = zin_following_promise[\s\S]*zin_einar_aid_host = yes/);
  const e94 = events().find(e => e.id === 94);
  assert.equal(e94.options[0].name, 'Our envoy rides with him.', 'the senders of living envoys answer first');
  const keep = e94.options.find(o => o.name === 'Keep our promise.'); assert.deepEqual(keep.if, ['has_country_flag = zin_following_sworn']);
  assert.ok(JSON.stringify(e94.options.find(o => o.name === 'We fight our own war.').effects).includes('zin_following_break_promise = yes'));
});

test('C5: at the crown the companions who lived are named and their home realms paid', () => {
  const reward = body('zin_company_reward');
  assert.match(reward, /var:global\.zin_co_home_werorn[\s\S]*zin_co_werorn_with[\s\S]*constant:zin_company\.oath_lived[\s\S]*zin_co_werorn_fallen[\s\S]*constant:zin_company\.oath_fell[\s\S]*constant:zin_company\.fell_regard/);
  assert.match(body('zin_company_join'), /set_variable = \{ global\.zin_co_home_alorid = THIS \}/, 'the home realm is the realm whose choice brought the companion');
  assert.match(body('zin_company_pick_survivors'), /global\.zin_company_survivors\^num < constant:zin_company\.survivors_named/);
  const e130 = events().find(e => e.id === 130);
  assert.ok(e130.desc.endsWith('[zin_company_survivors_line]'));
});

// ---------------------------------------------------------------------------------------------------- K134 K1: the stage 8 road
test('K1: the stage 8 road: legs as data, every stop known, the hall to Selen in the novel\'s 421 days, the floor moved', async () => {
  const ROAD = read('./data/mech_journey_road.json'), J = read('./data/mech_journey_einar.json');
  for (const l of ROAD.legs) assert.ok(WATCH.stops.some(s => s.key === l.stop), l.stop);
  const toSelen = ROAD.legs.slice(0, ROAD.legs.findIndex(l => l.stop === 'landfall') + 1).reduce((s, l) => s + l.days, 0);
  assert.equal(toSelen, 421, 'from Tannak (1753.2.20) to the Weald of Selen (1754.4.17), over the Wall, as the novel dates it');
  assert.equal(J.stages.find(s => s.n === 8).floor, '1753.2.20', 'stage 8 begins when he leaves Tannak, as the novel dates it');
  for (const k of ['hall_travel_days', 'forest_after_days', 'mirolon_after_days']) assert.ok(!(k in J.constants), `${k} is retired by the road`);
  // the visit order: every stop has one, the route visits every stop, Sonargur and Dragon Mountain twice
  assert.deepEqual(WATCH.stops.map(s => s.order).sort((a, b) => a - b), WATCH.stops.map((_, i) => i + 1));
  assert.deepEqual([...new Set(WATCH.route)].sort(), WATCH.stops.map(s => s.key).sort());
  assert.equal(WATCH.route.filter(k => k === 'sonargur').length, 2); assert.equal(WATCH.route.filter(k => k === 'dragon_mountain').length, 2);
  const { roadScripts } = await import('./modules/mech_einar_road.mjs');
  const TAGS = { lerendor: 'LER', dondor: 'DND', goldoroth: 'GOL', andosEnda: 'ANE', sempos: 'SMP', magicalForest: 'MAG', kingson: 'KIN', hiloron: 'HIR', nurlaeth: 'UNS', alerhia: 'ALR', dun: 'DUN', fotan: 'FOT', mirolon: 'MIR', volgan: 'PUV' };
  const R = roadScripts({ road: ROAD, watch: WATCH, TAG: TAGS, fireVar: (v, id) => [`fire ${v} ${id}`] });
  const rb = name => render(R.effects.find(e => e.name === name).body);
  assert.match(rb('zin_einar_road_runner'), /has_global_flag = zin_einar_road_skip[\s\S]*divide_temp_variable = \{ eind_road_days = 2 \}[\s\S]*multiply_temp_variable = \{ eind_road_days = global\.zin_story_pace \}/, 'skipped legs halve, the story pace scales');
  const step = rb('zin_einar_road_step');
  assert.match(step, /LER = \{ exists = yes has_capitulated = no \}[\s\S]*zin_einar_set_host = yes[\s\S]*set_global_flag = zin_einar_road_skip/, 'a gone host is skipped');
  assert.match(step, /2476 = \{ set_variable = \{ global\.zin_einar_road_place = THIS \} \}/, 'Cowl Strand is the place while the Leren ship hosts him');
  assert.match(step, /set_global_flag = zin_einar_road_at_sea/);
  assert.match(step, /zin_einar_pick_stage8_host = yes[\s\S]*fire zin_einar_stage8_host 80/, 'the Selen landfall is a leg');
  assert.ok(!/every_country/.test(step + rb('zin_einar_road_runner')), 'no world iteration');
  const watch = readFileSync(new URL('./modules/mech_einar_watch.mjs', import.meta.url), 'utf8');
  assert.ok(watch.includes("'set_temp_variable = { zin_arg_stop = global.zin_einar_road_stop }'") && watch.includes('global.zin_einar_road_place'));
});

// ---------------------------------------------------------------------------------------------------- K134 K2: the north
test('K2: the north: arrival events on the road, the Cowl Strand voyage skippable, Eskvar, band 9 and Dondor sworn', async () => {
  const ROAD = read('./data/mech_journey_road.json');
  const { roadScripts } = await import('./modules/mech_einar_road.mjs');
  const R = roadScripts({ road: ROAD, watch: WATCH, TAG: { lerendor: 'LER', dondor: 'DND', goldoroth: 'GOL', andosEnda: 'ANE', sempos: 'SMP', magicalForest: 'MAG', kingson: 'KIN', hiloron: 'HIR', nurlaeth: 'UNS', alerhia: 'ALR', dun: 'DUN', fotan: 'FOT', mirolon: 'MIR', volgan: 'PUV' }, fireVar: (v, id) => [`fire ${v} ${id}`] });
  const step = render(R.effects.find(e => e.name === 'zin_einar_road_step').body);
  for (const id of [210, 211, 213, 214, 215]) assert.ok(step.includes(`country_event = { id = zin_einar.${id} }`), id);
  assert.match(step, /DUN = \{ exists = yes \}[\s\S]*country_event = \{ id = zin_einar\.216 \}/);
  assert.match(step, /has_global_flag = zin_einar_road_skip_cowl[\s\S]*set_global_flag = zin_einar_road_skip/, 'shown the door, he never sails to Cowl Strand');
  const ev = events(), by = id => ev.find(e => e.id === id);
  assert.ok(JSON.stringify(by(211).immediate).includes('zin_einar_wound = yes') && JSON.stringify(by(211).immediate).includes('@fire zin_einar.212'), 'the dead shore costs a wound and tells Umbravel');
  assert.ok(effectsOf(by(212), 'Let the dead remember.').includes('zin_watch_gain_trail = yes'));
  assert.ok(effectsOf(by(210), 'Set him the test.').includes('zin_company_join_eskvar = yes'));
  for (const o of by(213).options) assert.ok(JSON.stringify(o.effects).includes('zin_following_add_grave_watch = yes'), o.name);
  assert.ok(effectsOf(by(214), 'Offer him the Garrison Helm.').includes('zin_following_swear = yes'));
  assert.equal(DATA.constants.band_cap, 10);
  assert.equal(DATA.roster.find(e => e.key === 'eskvar').partsAt, 'notbuton');
  for (const id of [210, 211, 213, 214, 215, 216]) assert.ok(by(id).options.filter(o => o.hist).length === 1, `${id} has one historical option`);
});

// ---------------------------------------------------------------------------------------------------- K134 K3: round the Wall
test('K3: round the Wall: Fotan at the cape, the lake court, the Still Court, Shaedun, and the forest reached from the north', async () => {
  const ROAD = read('./data/mech_journey_road.json');
  const { roadScripts } = await import('./modules/mech_einar_road.mjs');
  const R = roadScripts({ road: ROAD, watch: WATCH, TAG: { lerendor: 'LER', dondor: 'DND', goldoroth: 'GOL', andosEnda: 'ANE', sempos: 'SMP', magicalForest: 'MAG', kingson: 'KIN', hiloron: 'HIR', nurlaeth: 'UNS', alerhia: 'ALR', dun: 'DUN', fotan: 'FOT', mirolon: 'MIR', volgan: 'PUV' }, fireVar: (v, id) => [`fire ${v} ${id}`] });
  const step = render(R.effects.find(e => e.name === 'zin_einar_road_step').body), run = render(R.effects.find(e => e.name === 'zin_einar_road_runner').body);
  assert.match(step, /FOT = \{ exists = yes \}[\s\S]*zin_einar\.217/);
  for (const id of [218, 219]) assert.ok(step.includes(`country_event = { id = zin_einar.${id} }`), id);
  assert.match(step, /has_global_flag = zin_einar_road_skip_fens/, 'sent round the fens, he never reaches the Still Court');
  assert.match(run, /add_to_temp_variable = \{ eind_road_days = global\.zin_einar_road_extra_days \}/, 'and it costs him the twenty days');
  const ev = events(), by = id => ev.find(e => e.id === id);
  assert.ok(effectsOf(by(218), 'Send the boats round the fens.').includes('zin_einar_road_extra_days = 20'));
  assert.ok(effectsOf(by(219), 'Let him pass with a weir-watcher.').includes('zin_company_join_shaedun = yes'));
  assert.ok(JSON.stringify(by(219).options.find(o => !o.hist).effects).includes('tag:Umbravel'), 'held for the Kusger, Umbravel learns where he is');
  assert.ok(Array.isArray(by(86).desc) && by(86).desc[0].if.includes('has_variable = global.zin_einar_road_leg'), 'the forest sees him come out of the north');
  assert.equal(DATA.roster.find(e => e.key === 'shaedun').partsAt, 'magical_lands');
});

// ---------------------------------------------------------------------------------------------------- K134 K4: south and east
test('K4: the dragon on the second visit, the night at Fornia, the testimony at Porrenva, Kersal and band 10', async () => {
  const ROAD = read('./data/mech_journey_road.json');
  const dm = ROAD.legs.filter(l => l.stop === 'dragon_mountain');
  assert.ok(!dm[0].event && dm[1].event === 88, 'the keepers give their word first; the pact is asked on the second visit');
  // the novel's order: the dragon before Alerhia; he leaves Alerhia, the leg after Porrenva, on the eastern proclamation
  const after = ROAD.legs[ROAD.legs.findIndex(l => l.stop === 'porrenva') + 1];
  assert.equal(after.leaveOnFlag, 'zin_afrit_king_of_east');
  assert.equal(ROAD.legs.find(l => l.stop === 'porrenva').event, 221);
  const { roadScripts } = await import('./modules/mech_einar_road.mjs');
  const R = roadScripts({ road: ROAD, watch: WATCH, TAG: { lerendor: 'LER', dondor: 'DND', goldoroth: 'GOL', andosEnda: 'ANE', sempos: 'SMP', magicalForest: 'MAG', kingson: 'KIN', hiloron: 'HIR', nurlaeth: 'UNS', alerhia: 'ALR', dun: 'DUN', fotan: 'FOT', mirolon: 'MIR', volgan: 'PUV' }, fireVar: (v, id) => [`fire ${v} ${id}`] });
  const run = render(R.effects.find(e => e.name === 'zin_einar_road_runner').body);
  assert.match(run, /has_global_flag = zin_afrit_king_of_east[\s\S]*eind_road_due = global\.zin_einar_road_at/, 'he leaves Alerhia on the eastern proclamation');
  assert.match(run, /NOT = \{ has_global_flag = zin_einar_fornia_fired \}[\s\S]*tag = MIR has_war_with = PUV[\s\S]*zin_einar\.220/);
  const ev = events(), by = id => ev.find(e => e.id === id);
  assert.ok(!JSON.stringify(by(87).options[0].effects).includes('zin_einar.88'), '.87 no longer asks the keepers');
  assert.equal(by(88).options[0].hist, undefined); assert.equal(by(88).options[1].hist, true);
  const w = effectsOf(by(221), 'Write it and keep the river companies home.');
  for (const s of ['zin_east_heard_testimony', 'zin_following_add_stair_companies = yes', 'zin_company_join_kersal = yes', 'zin_co_hadric_with']) assert.ok(w.includes(s), s);
  assert.ok(JSON.stringify(by(221).options[1].effects).includes('zin_watch_resolve_strike = yes'), 'sent east, the Deliverer\'s friends strike');
  assert.ok(effectsOf(by(220), 'Hold the pass one night.').includes('zin_einar_wound = yes'));
  const east = readFileSync(new URL('./modules/mech_east.mjs', import.meta.url), 'utf8');
  assert.ok(east.includes('has_country_flag = zin_east_heard_testimony') && east.includes('${N.bias_testimony}'), 'the testimony moves the kneel bias in the east\'s own computation');
});

test('C5 leftovers: Werorn and Panyo lead the Host\'s corps if they live; the envoys\' senders answer first', () => {
  const rc = body('zin_company_return_commanders');
  for (const c of DATA.returnCommanders) assert.ok(rc.includes(`has_global_flag = zin_co_${c.key}_with`) && rc.includes(`recruit_character = ${c.character}`) && rc.includes('add_corps_commander_role'), c.key);
  assert.match(body('zin_following_muster'), /zin_company_return_commanders = yes/);
  const J = read('./data/mech_journey_einar.json');
  assert.equal(J.locExtra.zin_einar_companion_1, 'Werorn'); assert.equal(J.locExtra.zin_einar_companion_2, 'Panyo');
  assert.equal(J.constants.palace_band_discount, 25);
});

test('C3: realms send court members: an unhired advisor walks with him, the court feels it, and he falls or comes home as a person', async () => {
  assert.match(body('zin_company_free_member'), /any_character[\s\S]*is_advisor = yes[\s\S]*NOT = \{ is_hired_as_advisor = yes \}[\s\S]*is_country_leader = no[\s\S]*is_unit_leader = no/);
  const send = body('zin_company_send');
  assert.match(send, /random_character[\s\S]*set_character_flag = zin_co_away/); assert.match(send, /add_ideas = zin_company_walks_with_him/); assert.match(send, /zin_company_recount = yes/);
  // vanilla's pattern (SOV_scripted_effects): the country retires the character it is iterating
  assert.match(body('zin_company_envoy_fell'), /has_character_flag = zin_co_away[\s\S]*PREV = \{\s*retire_character = PREV\s*\}[\s\S]*add_timed_idea = \{ idea = zin_company_remembered_dead/);
  assert.match(body('zin_company_envoy_home'), /every_character[\s\S]*clr_character_flag = zin_co_away[\s\S]*remove_ideas = zin_company_walks_with_him/);
  // every way an envoy leaves the road ends in one of the two
  assert.match(body('zin_company_envoys_fall'), /zin_company_envoy_fell = yes/);
  for (const n of ['zin_company_all_part', 'zin_company_envoys_home', 'zin_company_reward']) assert.match(body(n), /zin_company_envoys_go_home = yes/, n);
  assert.match(body('zin_company_reward'), /global\.zin_watch_envoys[\s\S]*constant:zin_company\.oath_envoy_lived/);
  const t3 = readFileSync(new URL('./modules/mech_einar_watch_t3.mjs', import.meta.url), 'utf8'), t4 = readFileSync(new URL('./modules/mech_einar_watch_t4.mjs', import.meta.url), 'utf8');
  assert.ok(t3.includes('zin_company_free_member = yes') && t3.includes('constant:zin_company.envoy_cap') && t3.includes("'zin_company_send = yes'"), 'the send decision picks a member, under the cap');
  assert.ok(t4.includes("'array = global.zin_watch_envoys', 'zin_company_envoy_fell = yes'"), 'a strike that takes an envoy kills him');
  const staged = new Staged();
  const r = await buildEinarCompany(staged, { companyData: DATA, watchData: WATCH });
  assert.ok(r.files.includes('common/ideas/zin_company.txt') && r.files.includes('common/decisions/zin_company_envoys.txt'));
  for (const id of Object.keys(DATA.envoys.ideas)) assert.ok(r.localisation[id] && r.localisation[`${id}_desc`], id);
  assert.ok(r.localisation.zin_company_recall_envoy && r.localisation.zin_company_tt_free_member);
});

test('K137: Gektor at his camp by Braghratz: a stop before Lumorniel, three task events with real choices, a deed, and what he learns shows at Varner', async () => {
  const ROAD = read('./data/mech_journey_road.json');
  const legs = ROAD.legs.map(l => l.stop), g = legs.indexOf('gektor_camp');
  assert.equal(legs[g - 1], 'umbethaleth'); assert.equal(legs[g + 1], 'magical_lands');
  assert.equal(ROAD.legs[g].host, 'magicalForest'); assert.equal(ROAD.legs[g].event, 222); assert.equal(ROAD.legs[g].place, 'var:global.zin_site_gektor_camp');
  // the Return keeps its date: the days the tasks and the road to Lumorniel add come off the last wait
  // the road begins 101 days earlier since stage 8 follows the novel (floor 1753.2.20, not 1753.6.1), and is that much longer, so it ends
  // where it did and the Return keeps its date
  assert.equal(ROAD.legs.reduce((n, l) => n + l.days, 0), 1129, 'the whole road ends where it did, so the Return keeps its date');
  const stop = WATCH.stops.find(s => s.key === 'gektor_camp');
  assert.ok(stop && WATCH.stops.filter(s => s.order === stop.order).length === 1, 'one stop per visit order');
  assert.ok(WATCH.deeds.list.some(d => d.key === 'gektor_rite' && d.stop === 'gektor_camp'));
  const ev = events(), by = id => ev.find(e => e.id === id);
  for (const id of [222, 223, 224]) {
    const e = by(id); assert.ok(e.options.length > 1 && e.options.filter(o => o.hist).length === 1, `${id}: real choices, one historical`);
    for (const o of e.options) assert.ok(o.effects.length > 0, `${id}: ${o.name} does something`);
  }
  assert.ok(effectsOf(by(222), 'Strike a bargain: tasks for lore.').includes('@fire zin_einar.223'));
  for (const o of by(223).options) assert.ok(JSON.stringify(o.effects).includes('@fire zin_einar.224'), o.name);
  assert.ok(effectsOf(by(224), 'Teach him the binding and the bleeding.').includes('zin_einar_spirit_lore'));
  assert.notEqual(by(222).picture, by(223).picture); assert.notEqual(by(223).picture, by(224).picture); assert.notEqual(by(222).picture, by(224).picture);
  // Varner, a Lesser Spirit, sees what he learned
  assert.deepEqual(by(87).desc.map(d => d.key).filter(Boolean), ['bled', 'freed', 'lore']);
  assert.ok(JSON.stringify(by(168).options[0].effects).includes('bonus = 0.5'));
  assert.ok(!JSON.stringify([by(222), by(223), by(224)]).includes('Gwilid'), 'no player text makes Gektor and Gwilid one');
});

test('K138: the hunters: after the naming only, four kinds by weight with a cooldown, the Company\'s parts weigh against each kind, never his death', async () => {
  const { huntScripts, buildEinarHunt } = await import('./modules/mech_einar_hunt.mjs');
  const HUNT = read('./data/mech_hunt.json');
  const S = huntScripts({ data: HUNT, company: DATA });
  const hb = name => render(S.effects.find(e => e.name === name).body);
  const leg = hb('zin_einar_hunt_on_leg');
  assert.match(leg, /has_global_flag = zin_einar_named[\s\S]*global\.zin_einar_stage < constant:zin_hunt\.last_stage[\s\S]*zin_einar_has_host = yes[\s\S]*NOT = \{ has_global_flag = zin_watch_captive \}[\s\S]*global\.zin_hunt_next/);
  for (const x of HUNT.kinds) assert.ok(leg.includes(`zin_einar.${x.first}`) && leg.includes(`global.zin_hunt_n_${x.key}`), x.key);
  const ans = hb('zin_einar_hunt_answer');
  assert.ok(!/zin_watch_slay|zin_watch_take_captive/.test(ans), 'the hunters never take or kill him');
  for (const f of ['zin_watch_wound_him = yes', 'zin_watch_lose_companion = yes', 'zin_co_varner_with', 'zin_einar_spirit_lore', 'zin_following_road_count = yes', 'global.zin_watch_envoys^num']) assert.ok(ans.includes(f), f);
  for (const e of DATA.roster.filter(r => r.part === 'blade')) assert.ok(ans.includes(`zin_co_${e.key}_with`), e.key);
  const watch = readFileSync(new URL('./modules/mech_einar_watch.mjs', import.meta.url), 'utf8');
  assert.ok(watch.includes("'zin_einar_hunt_on_leg = yes'"), 'every move may bring a hunt');
  const ev = events(), by = id => ev.find(e => e.id === id);
  for (const x of HUNT.kinds) {
    const first = by(x.first), out = by(x.outcome);
    assert.ok(first.options.length === 3 && first.options.filter(o => o.hist).length === 1, `${x.first}: three answers, one historical`);
    assert.ok(first.options.every(o => /zin_einar_hunt_[a-z_]+ = yes/.test(JSON.stringify(o.effects))), `${x.first}: every answer rolls`);
    assert.deepEqual(out.desc.map(d => d.key ?? 'fallen'), ['foiled', 'wounded', 'fallen']);
    assert.notEqual(first.picture, out.picture);
  }
  assert.ok(!JSON.stringify(ev.filter(e => e.id >= 230 && e.id <= 237)).match(/Aurevan|Afrit/), 'no text names who stands behind the hunters');
  const staged = new Staged();
  const r = await buildEinarHunt(staged, { huntData: HUNT, companyData: DATA });
  const res = checkEngineForms(new Map([...staged.files].filter(([rel]) => rel.endsWith('.txt'))));
  assert.deepEqual((Array.isArray(res) ? res : (res.findings ?? res.errors ?? [])), []);
  assert.ok(r.files.includes('common/scripted_effects/zin_hunt.txt'));
});

test('K142: Gektor sells what he bottled; what the stranger did decides the buyer, and the buyer comes back on the road', async () => {
  const ev = events(), by = id => ev.find(e => e.id === id);
  for (const o of by(224).options) assert.ok(JSON.stringify(o.effects).includes('@fire zin_einar.225'), o.name);
  const sale = by(225);
  const keep = sale.options.find(o => o.hist);
  assert.deepEqual(keep.if, ['has_global_flag = zin_einar_stone_delivered'], 'only a stranger who kept his word can ask for neither');
  for (const f of ['zin_gektor_sold_houses', 'zin_gektor_sold_volgan']) assert.ok(sale.options.some(o => JSON.stringify(o.effects).includes(f)), f);
  assert.ok(JSON.stringify(by(220).options[0].effects).includes('zin_gektor_sold_volgan'), 'Volgan\'s host carries it to the passes');
  const { huntScripts } = await import('./modules/mech_einar_hunt.mjs');
  const H = read('./data/mech_hunt.json');
  const ans = render(huntScripts({ data: H, company: DATA }).effects.find(e => e.name === 'zin_einar_hunt_answer').body);
  assert.match(ans, /has_global_flag = zin_gektor_sold_houses[\s\S]*subtract_from_temp_variable = \{ zin_hunt_foil = constant:zin_hunt\.bottled \}/);
  // K119, K141: men know no class of beings called spirits; the player text of the rite speaks of what lives in springs and groves
  const text = id => { const e = by(id); return JSON.stringify([Array.isArray(e.desc) ? e.desc.map(x => x.text) : e.desc, e.title, e.options.map(o => [o.name, o.tip])]); };
  for (const id of [87, 168, 222, 223, 224, 225]) assert.ok(!/spirit/i.test(text(id)), id);
  assert.ok(!/First Man/.test(text(215)), '.215 calls him the stranger');
});

test('K146 to K150: Luisa from Selen on; Varner to the gates; through the pass by Glo; Bastian beyond the Wall; the giants; the keepers of Aen\'s blood', () => {
  const ROAD = read('./data/mech_journey_road.json'), legs = ROAD.legs.map(l => l.stop);
  // the novel's order (docs/novel/journey_maps/README.md, Book Two): from Varner at Lumorniel to the gate, beyond the Wall, then Selen;
  // the dragon, Alerhia and the giants at the road's end
  const at = legs.indexOf('magical_lands');
  assert.deepEqual(legs.slice(at, at + 4), ['magical_lands', 'kingson_gate', 'beyond_wall', 'landfall'], 'from Varner to the gate, beyond the Wall, then Selen');
  assert.deepEqual(legs.slice(-4), ['dragon_mountain', 'dragon_mountain', 'porrenva', 'hirolon'], 'the dragon, Alerhia and the giants close the road');
  const R = Object.fromEntries(DATA.roster.map(e => [e.key, e]));
  assert.ok(!R.luisa.partsAt && !R.luisa.rejoinsAtStage, 'Luisa walks with him from Selen on');
  for (const k of ['varner', 'golbran']) assert.ok(R[k].partsAt === 'kingson_gate' && R[k].rejoinsAtStage === 9, `${k} turns back at the gates and comes to the Return`);
  assert.ok(R.bastian && R.bastian.part === 'wizard' && R.bastian.joins === 'zin_einar.240');
  const ev = events(), by = id => ev.find(e => e.id === id);
  assert.ok(JSON.stringify(by(239).immediate).includes('zin_einar_wound = yes') && JSON.stringify(by(239).options).includes('@fire zin_einar.240'));
  assert.ok(by(240).options.every(o => o.effects.includes('zin_company_join_bastian = yes')), 'whatever the answer, Bastian walks on with him');
  assert.ok(!/Necklace/.test(JSON.stringify(by(239))), 'he does not wear the Necklace in the pass');
  assert.ok(JSON.stringify(by(94).options.find(o => o.name === 'Stand together.').ai).includes('zin_hirolon_stood_with_einar'));
  assert.ok(/Aen's blood/.test(JSON.stringify(by(88).desc)) && /few of them bother to speak/i.test(JSON.stringify(by(169).desc)));
  assert.notEqual(by(239).picture, by(240).picture);
});

test('T5 (the Oak Oath): the moot 60 days after the Return, who is invited, what swearing does, the sword, the union, the Lamp War and the coronation', async () => {
  const { mootScripts } = await import('./modules/mech_einar_moot.mjs');
  const { countryTable } = await import('./lib/roster.mjs');
  const { makeRoster } = await import('./lib/mech_journey_lib.mjs');
  const OAK = read('./data/mech_oak_oath.json'), game = read('./data/cultures_game.json');
  const faiths = Object.entries(game.faiths).map(([key, f]) => ({ key, id: f.id, spirit: !!f.spirit_desc }));
  const S = mootScripts({ data: OAK, roster: makeRoster(countryTable()), faiths });
  const eb = n => render(S.effects.find(e => e.name === n).body), tb = n => render(S.triggers.find(e => e.name === n).body);
  const scripts = readFileSync(new URL('./modules/mech_einar_scripts.mjs', import.meta.url), 'utf8');
  assert.ok(scripts.includes("'set_global_flag = zin_einar_returned', 'zin_oak_schedule = yes'"), 'the Return schedules the moot');
  assert.match(eb('zin_oak_schedule'), /id = zin_einar\.242\s*days = 60/);
  const inv = tb('zin_oak_invited');
  assert.ok(inv.includes('zin_fall_realm_of_men') && inv.includes('has_war_with = var:global.zin_einar_host'));
  assert.match(inv, /NOT = \{\s*has_country_flag = zin_lamp_pledged\s*\}/, 'no realm pledged to the Lamp is invited');
  const sw = eb('zin_oak_swear');
  for (const s of ['zin_oak_oath_sworn', 'zin_einar_join_coalition = yes', 'zin_arg_side = 5', 'zin_fall_set_side = yes', 'zin_oak_reopen_temples = yes', 'zin_oak_recount = yes']) assert.ok(sw.includes(s), s);
  assert.match(eb('zin_oak_reopen_temples'), /zin_fall_old_faith[\s\S]*clr_country_flag = zin_faith_deliverer/);
  assert.match(eb('zin_oak_recount'), /constant:zin_oak\.crowns_cap[\s\S]*add_dynamic_modifier = \{ modifier = zin_oak_crowns_together \}/);
  assert.match(eb('zin_oak_sword_capitulated'), /white_peace = ROOT[\s\S]*puppet = ROOT[\s\S]*zin_autonomy_chartered_dominion/, 'beaten by the sword, it rejoins chartered, never annexed');
  assert.ok(!/annex/.test(eb('zin_oak_sword_capitulated')));
  assert.match(tb('zin_oak_lamp_war_due'), /global\.zin_fall_count_4 > 2[\s\S]*global\.zin_oak_sworn > 2/);
  const crown = readFileSync(new URL('./lib/mech_aenor_script.mjs', import.meta.url), 'utf8');
  assert.match(crown, /has_country_flag = zin_aenor_free_dominion\n\s*has_country_flag = zin_oak_oath_sworn/, 'the coronation seats the sworn crowns');
  const ev = events(), by = id => ev.find(e => e.id === id);
  for (const id of [242, 243, 244, 245, 246]) assert.ok(by(id), id);
  assert.ok(/Oak-Sworn/.test(JSON.stringify(by(243).desc)) && /Oath-Oak/.test(JSON.stringify(by(242).desc)));
  const text = id => JSON.stringify([by(id).desc, by(id).options.map(o => [o.name, o.tip])]);
  for (const id of [242, 243, 244, 245, 246]) assert.ok(!/spirit|Aurevan|Afrit/i.test(text(id)), id);
  assert.deepEqual(read('./data/mech_aenor.json').fall.sides.find(s => s.code === 5).mods, { stability_factor: 0.03, war_support_factor: 0.05 });
});

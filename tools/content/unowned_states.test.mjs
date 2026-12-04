// Tests of checks/unowned_states.mjs (the lead's ruling of 22 November 2026: no script reaches a state without an owner unguarded).
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkUnownedStates, unownedFromHistories, impassableFromHistories } from './checks/unowned_states.mjs';

const tree = entries => new Map(Object.entries(entries).map(([k, v]) => [k, Buffer.from(v)]));
const TRIGGERS = 'site_held = {\n\tstate = 10\n}\nsite_wild = {\n\tstate = 20\n}\nregion = {\n\tOR = {\n\t\tstate = 10\n\t\tstate = 20\n\t}\n}\nheld_by_root = {\n\tis_owned_by = ROOT\n}\n';
const run = effects => checkUnownedStates(tree({ 'common/scripted_triggers/t.txt': TRIGGERS, 'common/scripted_effects/e.txt': `fx = {\n${effects}\n}\n` }), new Set([20]));
// the iterator and state_id classes; owner_scope has its own tests below
const kinds = effects => run(effects).problems.filter(p => p.kind !== 'owner_scope').map(p => p.kind);

test('An iterator whose limit tests the owner passes, also through a scripted trigger; a test under NOT does not count', () => {
  assert.deepEqual(kinds('every_state = { limit = { is_owned_by = ROOT } add_claim_by = ROOT }'), []);
  assert.deepEqual(kinds('every_state = { limit = { owner = { tag = ROOT } } add_claim_by = ROOT }'), []);
  assert.deepEqual(kinds('every_state = { limit = { held_by_root = yes } add_claim_by = ROOT }'), []);
  assert.deepEqual(kinds('every_state = { limit = { owner = { exists = yes } } add_claim_by = ROOT }'), []);
  assert.deepEqual(kinds('every_state = { limit = { zin_state_has_owner = yes } add_claim_by = ROOT }'), []);
  assert.deepEqual(kinds('random_neighbor_state = { limit = { zin_state_has_controller = yes } add_claim_by = ROOT }'), []);
  // has_owner is no trigger of the installed game: it guards nothing
  assert.deepEqual(kinds('every_state = { limit = { has_owner = yes } add_claim_by = ROOT }'), ['iterator']);
  assert.deepEqual(kinds('every_state = { limit = { NOT = { is_owned_by = ROOT } } add_claim_by = ROOT }'), ['iterator']);
  assert.deepEqual(kinds('random_neighbor_state = { add_claim_by = ROOT }'), ['iterator']);
});

test('A limit made of fixed states passes when none of them is unowned on the map, and names the wild ones when one is', () => {
  assert.deepEqual(kinds('every_state = { limit = { site_held = yes } add_claim_by = ROOT }'), []);
  const r = run('every_state = { limit = { region = yes } add_claim_by = ROOT }');
  assert.deepEqual(r.problems.map(p => p.states), [[20]]);
  assert.deepEqual(kinds('every_state = { limit = { state = 20 } add_claim_by = ROOT }'), ['iterator']);
});

test('Book-keeping bodies and trigger-scope iterators pass', () => {
  assert.deepEqual(kinds('every_state = { limit = { site_wild = yes } add_to_variable = { global.n = 1 } set_state_flag = seen }'), []);
  assert.deepEqual(kinds('if = { limit = { any_state = { state = 20 } } add_stability = 0.1 }'), []);
});

test('State-id blocks and state targets on an unowned state fail unless they test the owner inside', () => {
  assert.deepEqual(kinds('20 = { add_dynamic_modifier = { modifier = heat } }'), ['state_id']);
  assert.deepEqual(kinds('20 = { if = { limit = { is_owned_by = ROOT } add_building_construction = { type = bunker level = 1 } } }'), []);
  assert.deepEqual(kinds('10 = { add_dynamic_modifier = { modifier = heat } }'), []);
  assert.deepEqual(kinds('transfer_state = 20'), ['state_id']);
});

test('The unowned set comes from the state histories without an owner', () => {
  const ids = unownedFromHistories(tree({ 'history/states/10.txt': 'state = {\n\tid = 10\n\thistory = {\n\t\towner = ROOT\n\t}\n}\n', 'history/states/20.txt': 'state = {\n\tid = 20\n\thistory = {\n\t}\n}\n' }));
  assert.deepEqual([...ids], [20]);
});

// owner_scope: state 30 is impassable (no owner or controller at run time), 20 has no owner
const scopeRun = effects => checkUnownedStates(tree({ 'common/scripted_triggers/t.txt': TRIGGERS + 'cold_region = {\n\tOR = {\n\t\tstate = 10\n\t\tstate = 30\n\t}\n}\n', 'common/scripted_effects/e.txt': `fx = {\n${effects}\n}\n` }), new Set([20]), new Set([30]));
const scopeKinds = effects => scopeRun(effects).problems.filter(p => p.kind === 'owner_scope').length;

test('owner_scope: an owner or controller scope that can open on an impassable or unowned state fails, owner = { exists = yes } included', () => {
  assert.equal(scopeKinds('every_state = { limit = { cold_region = yes owner = { exists = yes } } add_claim_by = ROOT }'), 1);
  assert.equal(scopeKinds('every_state = { limit = { cold_region = yes NOT = { is_owned_by = ROOT } controller = { tag = ROOT } } add_claim_by = ROOT }'), 1);
  // impassable = no first rules out the impassable state; the region holds no unowned one
  assert.equal(scopeKinds('every_state = { limit = { cold_region = yes impassable = no owner = { exists = yes } } add_claim_by = ROOT }'), 0);
  // a trigger iterator reads its body the same way; a test under OR guards nothing
  assert.equal(scopeKinds('if = { limit = { any_state = { cold_region = yes OR = { impassable = no } controller = { tag = ROOT } } } add_stability = 0.1 }'), 1);
  // the whole map holds the unowned state 20: impassable = no is not enough, a positive owner test is
  assert.equal(scopeKinds('every_state = { limit = { impassable = no owner = { tag = ROOT } } add_claim_by = ROOT }'), 1);
  assert.equal(scopeKinds('every_state = { limit = { is_owned_by = ROOT owner = { has_war_with = FROM } } add_claim_by = ROOT }'), 0);
  assert.equal(scopeKinds('every_state = { limit = { held_by_root = yes controller = { tag = ROOT } } add_claim_by = ROOT }'), 0);
  // fixed owned passable states reach nothing ownerless
  assert.equal(scopeKinds('every_state = { limit = { site_held = yes owner = { tag = ROOT } } add_claim_by = ROOT }'), 0);
});

test('owner_scope: the owner tests of modules/state_owner.mjs guard, and their trigger rules out impassable and wild states without a scope', async () => {
  const { stateOwnerTriggers } = await import('./modules/state_owner.mjs');
  const hist = tree({ 'history/states/10.txt': 'state = {\n\tid = 10\n\thistory = {\n\t\towner = ROOT\n\t}\n}\n', 'history/states/20.txt': 'state = {\n\tid = 20\n\thistory = {\n\t}\n}\n' });
  const text = stateOwnerTriggers(hist);
  assert.match(text, /zin_state_has_owner = \{\n\timpassable = no\n\tOR = \{\n\t\tNOT = \{\n\t\t\tstate = 20\n\t\t\}\n\t\tany_country = \{ owns_state = PREV \}/);
  assert.match(text, /zin_state_has_controller = \{[\s\S]*controls_state = PREV/);
  assert.doesNotMatch(text.replace(/#[^\n]*/g, ''), /\b(owner|controller) = \{/);
  assert.equal(scopeKinds('every_neighbor_state = { limit = { zin_state_has_owner = yes owner = { tag = ROOT } } add_claim_by = ROOT }'), 0);
  assert.equal(scopeKinds('random_state = { limit = { zin_state_has_controller = yes controller = { tag = ROOT } } add_claim_by = ROOT }'), 0);
  assert.equal(scopeKinds('random_state = { limit = { OR = { zin_state_has_controller = yes } controller = { tag = ROOT } } add_claim_by = ROOT }'), 1);
});

test('The impassable set comes from the state histories with impassable = yes', () => {
  const ids = impassableFromHistories(tree({ 'history/states/10.txt': 'state = {\n\tid = 10\n\timpassable = yes\n\tforce_link_ownership_to = 11\n}\n', 'history/states/11.txt': 'state = {\n\tid = 11\n}\n' }));
  assert.deepEqual([...ids], [10]);
});

test('owner_scope: a collection limit is a filter over every state, so it opens no controller or owner scope before the owner tests', () => {
  const coll = limit => checkUnownedStates(tree({ 'common/collections/c.txt': `held = {\n\tinput = collection:region\n\toperators = {\n\t\tlimit = {\n\t\t\t${limit}\n\t\t}\n\t}\n\tname = HELD\n}\n` }), new Set([20]), new Set([30])).problems.filter(p => p.kind === 'owner_scope');
  // the form the league collections had (diplomacy.mjs): 420 "controller: invalid event target" lines in the Linux run of 22 November 2026
  assert.equal(coll('controller = { OR = { tag = ROOT is_subject_of = ROOT is_in_faction_with = ROOT } }').length, 1);
  assert.equal(coll('NOT = { controller = { tag = GOL } }').length, 1);
  assert.equal(coll('NOT = { controller = { OR = { tag = ROOT is_in_faction_with = ROOT } } }').length, 1);
  // the forms the build writes now
  assert.equal(coll('zin_state_has_controller = yes\n\t\t\tcontroller = { OR = { tag = ROOT is_subject_of = ROOT is_in_faction_with = ROOT } }').length, 0);
  assert.equal(coll('NOT = { is_controlled_by = GOL }').length, 0);
  assert.equal(coll('NOT = { AND = { zin_state_has_controller = yes controller = { OR = { tag = ROOT is_in_faction_with = ROOT } } } }').length, 0);
  // a limit elsewhere in a collections file (not under operators) and a script outside common/collections are left to the other rules
  assert.equal(coll('is_coastal = yes').length, 0);
});

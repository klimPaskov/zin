// Tests of the canon prompt check (checks/canon_prompts.mjs, rules in data/canon_prompt_rules.json).
//   node --test tools/content/canon_prompts.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkPrompt, errorsOf, loadRules } from './checks/canon_prompts.mjs';

const rules = loadRules();
const errorRules = p => [...new Set(errorsOf(checkPrompt(p, rules)).map(h => h.rule))].sort();

test('every rule has a canon line, a severity and patterns that compile', () => {
  for (const r of rules) {
    assert.ok(r.canon && /K\d+|anatomy/.test(r.canon), `${r.id} names its canon`);
    assert.ok(['error', 'review'].includes(r.severity), `${r.id} severity`);
    assert.ok(r.res.length > 0, `${r.id} has patterns`);
  }
});

test('the prompts behind the audited pictures are caught', () => {
  assert.deepEqual(errorRules('A massive grey stone wall runs over rolling hills to the horizon. At a fortified gate-town, elven traders wait.'), ['built_great_wall']);
  assert.deepEqual(errorRules('Cell 19 of K82 pictogram sheet k82-21: a long stone wall with towers'), ['built_great_wall']);
  assert.deepEqual(errorRules('5. a loaded wooden mine cart in a tunnel (bronze, iron and ember orange); 6. cut stone blocks'), ['rails']);
  assert.deepEqual(errorRules('2. a swinging brass censer trailing pale smoke; 9. a closed gold reliquary casket'), ['church_object']);
  assert.deepEqual(errorRules('7. a blank shield with a simple interlaced knot (bronze and dark enamel).'), ['real_world_emblem']);
  assert.deepEqual(errorRules('Tall Sunhot elves with bronze skin walk among the men of the market.'), ['dark_skinned_elves']);
  assert.deepEqual(errorRules('Orc war-banners over a Dark Lands hold: Goldoroth rises.'), ['goldoroth_orcs']);
  assert.deepEqual(errorRules('A crown hangs on a post with a crossbar.'), ['cross']);
});

test('negated mentions are not hits', () => {
  for (const p of [
    'No text, no letters, no crosses, no halos, no frames.',
    'No cross, cross-shaped or four-armed ornament and no church vestment.',
    'The Great Wall of Aenor is a natural range of mountains, with no masonry wall running over the hills.',
    'Never a built wall; no rails, no railway, no mine cart, no bell tower and no chapel.',
    'Avoid these devices: an interlaced knot, a fleur-de-lis, a quatrefoil.',
    'Use a pentagram only; never a cross.',
  ]) assert.deepEqual(errorRules(p), [], p);
});

test('ordinary words are not hits', () => {
  for (const p of [
    'A great host crossing a wide river toward a lake city; the army crosses the ford.',
    'A bronze round drag knob on an iron rail piece; a writing board with bronze side rails.',
    'The city walls of Parim at dawn above the lake.',
    'An enormous natural snow range, the Great Wall of Aenor, its peaks above the clouds, one fortified pass.',
    'Giant men of the isle, ordinary-looking bearded men of giant size.',
  ]) assert.deepEqual(errorRules(p), [], p);
});

test('a subject rule only looks at its own item of an asset sheet', () => {
  assert.deepEqual(errorRules('1. a yeti with pale ash-white fur; 2. a demon with glowing red eyes.'), []);
  assert.deepEqual(errorRules('1. a yeti with black fur and glowing red eyes; 2. a snowfield.'), ['dark_yeti']);
});

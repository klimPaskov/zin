// The Ember Lands and demon-kind picture rules (owner answer 272; tools/content/assets_bulk/ember.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { isEmber, emberFaults, boarFault } from './assets_bulk/ember.mjs';

test('Ember Lands realms are found by key, tag, former name and the region words', () => {
  assert.ok(isEmber('zin_regional_nezer_1'));
  assert.ok(isEmber('zin_volgan_6'));
  assert.ok(isEmber('flavour--ember-lands--ember-lands-storm'));
  assert.ok(isEmber('zin_regional_demon_2'));
  assert.ok(!isEmber('zin_gala_9'));
  assert.ok(!isEmber('zin_deep_106'));
  assert.ok(!isEmber('zin_regional_nan_3'), 'Gialven (once Nan) is on the Mirolon side');
  assert.ok(!isEmber('zin_mirolon_12'));
});

test('ordinary folk and a green land fail; corrupted men pass', () => {
  assert.equal(emberFaults('a row of pale male and female treasurers').length, 1);
  assert.equal(emberFaults('a row of corrupted men, branded and half-changed').length, 0);
  assert.match(emberFaults('at a reed-lined river ford')[0], /reed/);
  assert.equal(emberFaults('black ash and blood-red sky, three demons').length, 0);
});

test('a crowd of boar-headed demons fails; one boar leading passes', () => {
  assert.ok(boarFault('boar-headed Netherborn courtiers watch'));
  assert.ok(boarFault('a boar-headed raider and a boar demon'));
  assert.equal(boarFault('one tusked boar-headed demon raider leads a bull-skulled raider'), null);
  assert.equal(boarFault('a goat-skulled and a beaked demon'), null);
});

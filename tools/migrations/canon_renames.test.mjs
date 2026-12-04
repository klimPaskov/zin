// Tests of the table of canonical renames (tools/migrations/canon_renames.mjs): K85, Zol's realm is Umbravel and the black north
// is the region of the Dead Lands; K31's Dead Lands rows are retired so a rerun cannot undo K85.
import test from 'node:test';
import assert from 'node:assert/strict';
import { renameText, renamePath, activeRenames } from './canon_renames.mjs';

const k85 = t => renameText(t, null, 'K85').text;

test('K85: the realm is Umbravel; a place in the land is the Dead Lands', () => {
  assert.equal(k85("Kusven leads Zol's Mistake from Šodolôro."), 'Kusven leads Umbravel from Šodolôro.');
  assert.equal(k85("The dead roam Zol's Mistake, and the court of Zol's Mistake is silent."), 'The dead roam the Dead Lands, and the court of Umbravel is silent.');
  assert.equal(k85("Šodolôro lies within Zol's Mistake."), 'Šodolôro lies within the Dead Lands.');
  assert.equal(k85("Zol's Mistake's hosts march; Zol’s Mistake waits."), "Umbravel's hosts march; Umbravel waits.");
  assert.equal(k85('Southeastern Zols Mistake VI and Western Zol\'s Mistake III'), 'Southeastern Dead Lands VI and Western Dead Lands III');
  assert.equal(k85("the region of Zol's Mistake, the Zol's Mistake region"), 'the region of the Dead Lands, the Dead Lands region');
  assert.equal(k85('"adjective": "Mistaken"'), '"adjective": "Umbraveli"');
  assert.equal(k85("the black mainland of Zol's Mistake; the isles that make up Zol's Mistake; the coasts of the Mistake"), 'the black mainland of the Dead Lands; the isles that make up the Dead Lands; the coasts of the Dead Lands');
  assert.equal(k85("\"Zol's Mistake\" is retired"), "\"Zol's Mistake\" is retired");
  assert.equal(k85("roster.tag('Zol\\'s Mistake'), 'Zol\\'s Mistake\\'s hosts'"), "roster.tag('Umbravel'), 'Umbravel\\'s hosts'");
});

test('K85: the short form and the vault links', () => {
  assert.equal(k85('Hosts spawn only inside the Mistake; the Mistake has no founder, and the Mistake\'s sea is still.'), "Hosts spawn only inside the Dead Lands; Umbravel has no founder, and Umbravel's sea is still.");
  assert.equal(k85("He dwells in Šodolôrō in [[Zols Mistake|Zol's Mistake]]."), 'He dwells in Šodolôrō in [[Dead Lands|the Dead Lands]].');
  assert.equal(k85("[[Zol]] · [[Zols Mistake]] · [[Zols Mistake|Zol's Mistake]] · [[Zols Mistake#Seat|the seat]]"), '[[Zol]] · [[Dead Lands]] · [[Dead Lands|Umbravel]] · [[Dead Lands#Seat|the seat]]');
  assert.equal(k85("[[Roots of Zol's Mistake]] and *Zols Mistake*"), '[[Roots of Umbravel]] and *Dead Lands*');
  assert.equal(renamePath("docs/lore/vault/05 - Geography/Zols Mistake.md", 'K85'), 'docs/lore/vault/05 - Geography/Dead Lands.md');
  assert.equal(renamePath("docs/lore/vault/07 - History/Roots of Zol's Mistake.md", 'K85'), 'docs/lore/vault/07 - History/Roots of Umbravel.md');
});

test('K85: records keep the old name; keys stay; the rows are idempotent', () => {
  assert.equal(k85("Edvoid's Mistake and Zol's Mistake are superseded names."), "Edvoid's Mistake and Zol's Mistake are superseded names.");
  assert.equal(k85('zols_mistake zin_mistake.20 site_furviatlon zin_is_region_zols_mistake'), 'zols_mistake zin_mistake.20 site_furviatlon zin_is_region_zols_mistake');
  const once = k85("Kusven leads Zol's Mistake; the dead roam Zol's Mistake and the Mistake.");
  assert.equal(k85(once), once);
});

test('K31 is retired: the Dead Lands of K85 are never turned back into the Ember Lands', () => {
  assert(!activeRenames().some(r => r.k === 'K31'));
  assert.equal(renameText('The dead roam the Dead Lands; zin_is_region_dead_lands', null).text, 'The dead roam the Dead Lands; zin_is_region_dead_lands');
  assert.equal(renamePath('docs/lore/vault/05 - Geography/Dead Lands.md'), 'docs/lore/vault/05 - Geography/Dead Lands.md');
});

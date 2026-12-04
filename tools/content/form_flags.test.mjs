// The per-form flags not drawn yet (modules/form_flags.mjs; owner answer 402): every reachable form stays reachable, a realm flies its
// start flag for a form whose flag is missing, and each such stand-in is listed as pending, Temple first, never silently.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Staged } from './lib/core.mjs';
import { reachOf } from './modules/ideologies.mjs';
import { formFlagStandIns, writeFormFlagsPending, PENDING_FILE, DRAW_ORDER } from './modules/form_flags.mjs';

const realm = (tag, people, ideology) => [{ tag, name: `Realm ${tag}` }, { people, ideology, reach: reachOf(people, ideology) }];
const setup = list => ({ countries: list.map(([c]) => c), table: new Map(list.map(([c, t]) => [c.tag, t])) });

test('a missing form flag is a pending stand-in on the start flag; drawn flags and the start form are not', () => {
  const { countries, table } = setup([realm('AAA', 'men', 'crown'), realm('BBB', 'orcs', 'wild')]);
  const drawn = new Set(['AAA.tga', 'AAA_council.tga', 'AAA_temple.tga', 'AAA_wild.tga', 'BBB_crown.tga']);
  const rows = formFlagStandIns(countries, table, n => drawn.has(n));
  const of = tag => rows.filter(r => r.tag === tag).map(r => r.form).sort();
  // AAA: crown is its start form (AAA.tga), council, temple and wild are drawn: only shadow is pending.
  assert.deepEqual(of('AAA'), ['shadow']);
  assert.equal(rows.find(r => r.tag === 'AAA').stand_in, 'AAA.tga');
  // BBB: an orc realm reaches warhost too; no start flag, so its stand-ins fly nothing and say so.
  assert.deepEqual(of('BBB'), ['council', 'shadow', 'temple', 'warhost']);
  assert(rows.filter(r => r.tag === 'BBB').every(r => r.stand_in === 'none'));
  // The lanes' drawing order: Temple first.
  assert.equal(DRAW_ORDER[0], 'temple');
  assert.equal(rows[0].form, 'temple');
  for (let i = 1; i < rows.length; i++) assert(DRAW_ORDER.indexOf(rows[i - 1].form) <= DRAW_ORDER.indexOf(rows[i].form));
});

test('the build writes the pending table with every stand-in marked pending', () => {
  const { countries, table } = setup([realm('CCC', 'elves', 'kinship')]);
  const staged = new Staged();
  staged.add('gfx/flags/CCC.tga', Buffer.from('x'));
  const r = writeFormFlagsPending(staged, countries, table, { root: 'Z:/no-such-mod' });
  const lines = staged.files.get(PENDING_FILE).toString().trim().split('\n');
  assert.equal(lines[0], 'tag,country,form,start_form,stand_in,status');
  // An elf realm starting in kinship reaches the five common forms beside it: five pending flags on CCC.tga.
  assert.equal(r.pending, 5);
  assert.equal(lines.length, 6);
  for (const l of lines.slice(1)) assert.match(l, /^CCC,Realm CCC,[a-z]+,kinship,CCC\.tga,pending$/);
  assert.equal(r.byForm.temple, 1);
  assert.equal(r.noStartFlag, 0);
});

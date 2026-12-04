// PORTRAIT_DRAWING_REACH (checks/portrait_drawings.mjs): a drawing informs the sheets of its owning country only, except a species card
// (`species: true` in data/world/owner_drawings.json), the design of a whole people, which informs every sheet of that people (K103).
import test from 'node:test';
import assert from 'node:assert/strict';
import { portraitDrawingFindings } from './checks/portrait_drawings.mjs';

const anatomy = { clause: 'not a human face with recoloured skin' };
const sheet = 'art/source/portraits/v5/orcs/orcs_a.png';
const plan = { pools: [{ people: 'orcs', members: [{ source: sheet }], characters: [{ id: 'a', tag: 'GOL' }, { id: 'b', tag: 'DAK' }] }] };
const provenanceLines = [{ out: sheet, references: ['owner-drawing:IMG_1'], prompt: 'An orc, not a human face with recoloured skin.' }];
const run = drawing => portraitDrawingFindings({ plan, provenanceLines, anatomy, ledger: { drawings: [drawing] } })
  .filter(f => f.code === 'PORTRAIT_DRAWING_REACH');

test('a realm-specific drawing that reaches a second country is a finding', () => {
  const f = run({ img: 'IMG_1', people: 'orcs', owner: 'GOL' });
  assert.equal(f.length, 1);
  assert.match(f[0].message, /DAK/);
});

test('a species card is exempt from the reach rule', () => {
  assert.equal(run({ img: 'IMG_1', people: 'orcs', owner: 'GOL', species: true }).length, 0);
});

test('a species flag other than true does not exempt', () => {
  assert.equal(run({ img: 'IMG_1', people: 'orcs', owner: 'GOL', species: 'yes' }).length, 1);
});

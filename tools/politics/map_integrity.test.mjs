// Integrity of the map in the mod against the map tool's world record (K128, Linux run of 14 November 2026: the game died at setup
// because 124 state files the map tool created were missing from .hoi4-agent-world.json, which the Linux sync reads, and the
// state ids had 21 gaps). Two checks that must hold before any run:
//   1. every file under the map-owned folders (history/states, map/strategicregions, map/supplyareas) is in the world record;
//   2. the state ids run from 1 to the highest present, with no gap and no id used twice (the engine wants every id);
//   3. the record keeps the map tool's rules (a broken one makes every map rewrite refuse with MANAGED_OUTPUT_MANIFEST_INVALID),
//      which matters while it carries entries the K128 stopgap (tools/migrations/k128_record_stopgap.mjs) wrote.
import { test } from 'node:test';
import { recordFaults, serialise } from '../migrations/k128_record_stopgap.mjs';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ZIN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OWNED = ['history/states', 'map/strategicregions', 'map/supplyareas'];
const RECORD = path.join(ZIN, '.hoi4-agent-world.json');

test('every file in the map-owned folders is in the world record', () => {
  assert.ok(existsSync(RECORD), '.hoi4-agent-world.json exists');
  const recorded = new Set(JSON.parse(readFileSync(RECORD, 'utf8')).files.map(f => f.relativePath));
  const missing = [];
  for (const dir of OWNED) {
    const abs = path.join(ZIN, dir);
    if (!existsSync(abs)) continue;
    for (const f of readdirSync(abs)) if (f.endsWith('.txt') && !recorded.has(`${dir}/${f}`)) missing.push(`${dir}/${f}`);
  }
  assert.deepEqual(missing.slice(0, 10), [], `${missing.length} map files are not in the world record, so the Linux sync would leave them out`);
});

test('the world record keeps the map tool\'s rules', () => {
  const text = readFileSync(RECORD, 'utf8'), record = JSON.parse(text);
  // the map tool (4.17.0) writes it compact and the build's apply step writes it 2-space: either form, nothing else
  assert.ok([serialise(record), `${JSON.stringify(record, null, 2)}\n`].includes(text), 'the record is compact or 2-space JSON with a final newline');
  assert.deepEqual(recordFaults(record, ZIN).slice(0, 10), [], 'version 1; relativePath and sha256 only; forward-slash paths in the case on disk; lowercase hex; no duplicate; sorted; within 5,000 entries and 2 MB');
});

test('every line of map/buildings.txt names a state that exists', () => {
  const ids = new Set(readdirSync(path.join(ZIN, 'history/states')).filter(f => /^\d+-.*\.txt$/.test(f)).map(f => Number(f.split('-')[0])));
  const lines = readFileSync(path.join(ZIN, 'map/buildings.txt'), 'utf8').split(/\r?\n/).filter(l => /^\d+;/.test(l));
  const bad = lines.filter(l => !ids.has(Number(l.split(';')[0])));
  assert.deepEqual(bad.slice(0, 10), [], `${bad.length} building lines name a state with no file`);
});

test('the state ids run from 1 to the highest with no gap and no duplicate', () => {
  const ids = readdirSync(path.join(ZIN, 'history/states')).filter(f => /^\d+-.*\.txt$/.test(f)).map(f => Number(f.split('-')[0])).sort((a, b) => a - b);
  const dup = ids.filter((v, i) => ids[i + 1] === v);
  assert.deepEqual(dup, [], 'no state id is used by two files');
  const max = ids[ids.length - 1], have = new Set(ids), gaps = [];
  for (let i = 1; i <= max; i++) if (!have.has(i)) gaps.push(i);
  assert.deepEqual(gaps, [], `state ids 1 to ${max} have ${gaps.length} gaps; the engine reports "Missing State ID" for each`);
});

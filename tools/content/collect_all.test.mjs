// Tests for lib/collect_all.mjs, the content build's collect-all mode (ZIN_COLLECT_ALL=1; the lead's ruling of 29 November 2026).
//   node --test tools/content/collect_all.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createCollector, nothing } from './lib/collect_all.mjs';

test('off (the default): a step returns its result and a failure stops the build as before', async () => {
  const C = createCollector({ on: false, log: () => {} });
  assert.equal(await C.step('a', () => 41 + 1), 42);
  assert.equal(await C.step('b', async () => 'x'), 'x');
  await assert.rejects(C.step('c', async () => { throw new Error('stop'); }), /stop/);
  await assert.rejects(C.step('d', () => { throw new Error('sync stop'); }), /sync stop/, 'build.mjs awaits every step, so a sync throw stops it too');
  assert.equal(C.failures.length, 0);
});

test('on: each failing step is recorded with its name, later ones marked possibly cascading, and the build goes on', async () => {
  const C = createCollector({ on: true, log: () => {} });
  const a = await C.step('news reach', () => { throw new Error('two events not classified'); });
  assert.equal(await C.step('fine', () => 7), 7);
  await C.step('story wiring', async () => { throw new Error('flag never set'); });
  assert.deepEqual(C.failures.map(f => [f.step, f.cascading]), [['news reach', false], ['story wiring', true]]);
  // the stand-in result can be read, printed, iterated and called by the code after the failed step
  assert.equal(`${a.counts.world} world`, '? world');
  assert.equal(a.errors.length, 0);
  assert.deepEqual([...a.list], []);
  assert.deepEqual(Object.values(a), []);
  assert.equal(String(a.map(x => x).join(', ')), '?');
  const r = C.report(['assets: 3 new errors']);
  assert.equal(r.count, 3);
  assert.match(r.text, /collect-all: 3 failures/);
  assert.match(r.text, /1\. news reach:\n {3}two events not classified/);
  assert.match(r.text, /2\. story wiring \(possibly cascading/);
  assert.match(r.text, /3\. late gate \(possibly cascading\):\n {3}assets: 3 new errors/);
  assert.match(r.text, /staged tree is not written/);
});

test('nothing() is not a thenable, so awaiting a failed step does not hang', async () => {
  assert.equal(typeof nothing().then, 'undefined');
  const v = await nothing();
  assert.equal(`${v}`, '?');
});

test('build.mjs: the collect-all exit comes before the last gates throw and before the staged tree is written', () => {
  const src = readFileSync(new URL('./build.mjs', import.meta.url), 'utf8');
  const exit = src.indexOf('if (C.on) { const r = C.report(lateGates);'), gate = src.indexOf('if (lateGates.length) throw'), write = src.indexOf('await staged.write(out);');
  assert.ok(exit > 0 && exit < gate && gate < write, 'collect-all exits before the gates throw and the stage is written');
  for (const name of ['focusTrees', 'focusKindsB', 'newsReach', 'duplicate definitions', 'story wiring', 'pending names', 'textScan']) assert.match(src, new RegExp(`C\\.step\\('${name}'`), `${name} runs through C.step`);
});
